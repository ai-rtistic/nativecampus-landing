import { preview } from './preview'
import { lesson } from './lesson'
/** 화이트보드 화면 — 종이, 도구, 페이지, 강사 단추 */
import { META, PAGE_H, PAGE_W, type Info } from '../shared/model'
import type { El, Pt } from '../shared/sync'
import { asBg, paint, paintWindow, roll } from './bg'
import { icon, type IconName } from './icons'
import { neat, type Shape } from './neat'
import { PICTURES, sticker, WORDS } from './stickers'
import { Store } from './store'
import { tidy, type Item } from './tidy'
import { $, copy, h, hold, say, svg } from './ui'
import { boxOf, safeUrl, View } from './view'

type Tool = 'move' | 'pen' | 'text' | 'note' | 'shape' | 'sticker' | 'link' | 'erase'
const INK = '#0b0b0c'
const COLORS = [INK, '#2b5bff', '#e8590c', '#0f8f5f', '#d93036']
const PAPERS = ['#fff3bf', '#e9eeff', '#ffe3d6', '#dcf5e8', '#f4f5f7']
const SIZES = [22, 30, 48]
export const TOOLS: ([Tool | 'photo' | 'undo', string, IconName] | null)[] = [['move', '고르기', 'pointer'], ['pen', '펜', 'pen'], ['text', '글상자', 'text'], ['note', '포스트잇', 'note'], ['shape', '도형', 'square'], ['sticker', '스티커', 'smile'], ['photo', '이미지', 'photo'], ['link', '링크', 'link'], null, ['erase', '지우개', 'erase'], ['undo', '되돌리기', 'back']]
const SHAPES: [Shape, string, IconName][] = [['rect', '네모', 'square'], ['oval', '동그라미', 'oval'], ['tri', '세모', 'tri'], ['line', '직선', 'line'], ['arrow', '화살표', 'arrow']]
const PAUSED = '강사가 잠깐 멈췄습니다. 지금은 볼 수만 있습니다.'
const hue = (id: string) => [...id].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 360, 7)
const newId = () => crypto.randomUUID().slice(0, 13)

export function openBoard(code: string) {
  // ── 화면 뼈대 ──
  const b = (id: string, name: string, i: IconName) => h('button', { id, type: 'button' }, icon(i), h('span', {}, name))
  const mark = h('img', { src: '/lesson/whiteboard.svg', width: 40, height: 40, alt: '네이티브캠퍼스 화이트보드' })
  const world = h('div', { id: 'world' })
  const paper = h('div', { id: 'paper' }, world, h('p', { id: 'hint', class: 'off' }, '도구를 고르거나, 두 번 눌러 바로 쓰세요', h('br'), '캡처는 붙여 넣으면 됩니다'), h('div', { id: 'marquee', hidden: true }), h('button', { id: 'grip', type: 'button', hidden: true, 'aria-label': '크기 바꾸기' }))
  const field = (name: keyof Info, label: string, type = 'text') => h('label', {}, label, h('input', { name, type, maxlength: 80 }))
  const more = h('button', { id: 'more', type: 'button', popovertarget: 'loginPanel', 'aria-label': '더보기', title: '더보기' })
  let placement = new URLSearchParams(location.search).get('dock') || 'right'
  if (!['auto','right','bottom'].includes(placement)) placement = 'auto'
  const loc = h('div',{class:'location',role:'group','aria-label':'도구 위치'})
  for (const [key,name] of [['auto','자동'],['right','오른쪽'],['bottom','아래쪽']]) {
    const choose = h('button',{type:'button','aria-pressed':String(placement===key),onclick:()=>{
      placement=key
      for (const button of loc.children) button.setAttribute('aria-pressed',String(button===choose))
      login.hidePopover()
      fit()
    }}, name)
    loc.append(choose)
  }
  const login = h('div', { id: 'loginPanel', popover: 'auto' },
    h('strong', {}, '샘플 화이트보드'),
    h('p', {}, '실제 패들렛 수업의 답변과 질문을 익명으로 정리했습니다. 실습 화면은 수강생이 만든 결과물을 바탕으로 재구성했고, 기업명과 수치는 예시입니다.'),
    h('p', {}, '고르기로 글이나 결과물을 누르면 크게 볼 수 있습니다. 펜으로 그린 내용은 내 화면에만 보이고 새로고침하면 사라집니다.'),
    h('div',{class:'layoutChoice'}, '도구 위치', loc),
    h('button',{type:'button',onclick:()=>{login.hidePopover();resetInk()}},'이 페이지의 내 그림 지우기'))
  const mode = h('button', { id: 'hostMode', type: 'button', popovertarget: 'hostPanel' }, '강사 모드')
  const out = h('button', { id: 'out', type: 'button', 'aria-describedby': 'hostScope' }, '강사 모드 끝내기')
  const exit = h('dialog')
  const panel = h('div', { id: 'hostPanel', popover: 'auto' },
    h('strong', {}, '강사 모드'), h('small', {}, '새벽 4시 자동 종료'),
    h('p', { id: 'hostScope' }, '이 화이트보드에서만 강사 권한이 끝납니다.', h('br'), '네이티브오피스 로그인은 유지됩니다.'),
    out, h('button', { id: 'logoutAll', type: 'button', onclick: () => { panel.hidePopover(); exit.showModal() } }, '모든 수업에서 강사 로그아웃'),
  )
  document.body.replaceChildren(
    exit, h('canvas', { id: 'sky', 'aria-hidden': 'true' }),
    h('div', { id: 'stage' }, paper),
    h('header', { id: 'classroom', class: 'fade' }, mark, h('button', { id: 'info', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'sheet' }, h('strong'), h('small')), h('span', { class: 'sp' }), h('button', { id: 'zoom', type: 'button', hidden: true }, '원래 크기'), h('span', { id: 'people' }, '내 그림은 새로고침하면 사라집니다'), h('button', { id:'clearInk',type:'button',onclick:()=>resetInk() },'내 그림 지우기'),
      mode, panel, h('button', { id: 'copy', type: 'button' }, '링크 복사'), more, login),
    h('form', { id: 'sheet', class: 'isle', hidden: true }, field('name', '과정 이름'), field('co', '고객사'), h('div', {}, field('day', '날짜', 'date'), field('no', '회차')), field('who', '강사'), h('div', { class: 'rb' }, h('canvas', { width: 216, height: 132 }), h('button', { id: 'rebg', type: 'button' }, '배경 다시 뽑기'))),
    h('nav', { id: 'pages', class: 'fade', 'aria-label': '페이지' }),
    h('div', { id: 'opt', class: 'isle fade', hidden: true }),
    h('div', { id: 'pop', class: 'isle', hidden: true }),
    h('div', { id: 'dock', class: 'isle fade', role: 'toolbar', 'aria-label': '도구' }, ...TOOLS.map((t) => (t ? h('button', { type: 'button', 'data-t': t[0], title: t[1], ...(t[0] === 'undo' || t[0] === 'photo' ? {} : { 'aria-pressed': 'false' }) }, icon(t[2]), h('span', {}, t[1])) : h('hr')))),
    h('div', { id: 'host', class: 'fade' }, b('assets', '에셋', 'library'), b('tidy', '정리', 'tidy'), b('pause', '멈춤', 'pause')),
    h('input', { id: 'file', type: 'file', accept: 'image/*', multiple: true, hidden: true }),
    h('div', { id: 'toast', role: 'status' }),
    h('p', { id: 'status', role: 'alert', hidden: true }),
    h('div', { id: 'big' }),
  )
  const stage = $('#stage'), opt = $('#opt'), pop = $('#pop'), dock = $('#dock'), grip = $('#grip'), hostBar = $('#host'), nav = $('#pages')
  const sheet = $<HTMLFormElement>('#sheet'), file = $<HTMLInputElement>('#file')

  // ── 상태 ──
  const store = new Store()
  const view = new View(world)
  let page = '', tool: Tool = 'move', color = INK, width = 3, size = 30, paperColor = PAPERS[0], shape: Shape = 'rect', kind = 'heart'
  let host = false, assets = false, ready = false, gathered = 0, tidyMark = -1, bgSeed = NaN
  const sel = new Set<string>()
  const meta = () => store.get(META)
  const locked = () => !ready || (!host && !!meta()?.paused)

  // 샘플에서는 서버를 열지 않고 이 탭의 메모리에만 그린다.
  function resetInk(){
    const lines = store.on(page).filter(e => !e.byHost)
    if (!lines.length) return say('이 페이지에 그린 그림이 없습니다')
    store.begin()
    for (const e of lines) store.remove(e.id)
    store.commit()
    say('이 페이지의 내 그림을 지웠습니다',undo)
  }
  // ── 바뀐 것 그리기 ──
  store.onChange = (ids, mine) => {
    let list = false
    let shifted = 0
    const here: El[] = []
    for (const id of ids) {
      const e = store.all.get(id)
      if (id === META) metaChanged()
      else if (!e) {
        view.drop(id)
        for (const t of thumbs.values()) t.view.drop(id)
      } else if (e.type === 'page') list = true
      else {
        later(e)
        if (e.page !== page) continue
        if (e.isDeleted) {
          if (view.editing === id) finish()
          view.drop(id)
          sel.delete(id)
        } else {
          const old = view.nodes.get(id)
          if (old && old.style.left !== `${boxOf(e).x}px`) shifted++
          here.push(e)
        }
      }
    }
    // 한꺼번에 여럿이 움직이면(정리) 미끄러지듯, 남이 끄는 것은 0.1초 사이를 이어서
    if (shifted > 3) glide()
    for (const e of here) {
      view.draw(e)
      view.nodes.get(e.id)?.classList.toggle('far', !mine)
    }
    if (list) pagesChanged()

    $('#hint').classList.toggle('off', !page || view.nodes.size > 0)
    tidyLabel()
    chrome()
  }
  let glideTimer = 0
  function glide() {
    world.classList.add('glide')
    clearTimeout(glideTimer)
    glideTimer = window.setTimeout(() => world.classList.remove('glide'), 600)
  }

  function metaChanged() {
    const m = meta()
    if (!m) return
    const v = (k: keyof Info) => String(m[k] ?? '').trim()
    $('#info strong').textContent = v('name') || '화이트보드'
    $('#info small').textContent = [v('co'), v('day').replace(/-/g, '.'), v('no'), v('who') && `${v('who')} 강사`].filter(Boolean).join(' · ')
    document.title = `${[v('name'), v('co')].filter(Boolean).join(' · ') || '네이티브캠퍼스'} | 화이트보드`
    for (const k of ['name', 'co', 'day', 'no', 'who'] as const) {
      const i = sheet.elements.namedItem(k) as HTMLInputElement
      if (document.activeElement !== i) i.value = v(k)
    }
    const bg = asBg(m.bg)
    if (bg && bg.seed !== bgSeed) {
      bgSeed = bg.seed
      sky()
    }
    const p = $('#pause')
    p.setAttribute('aria-pressed', String(!!m.paused))
    p.replaceChildren(icon(m.paused ? 'play' : 'pause'), h('span', {}, m.paused ? '다시 시작' : '멈춤'))
    lock()
    const n = Number(m.atN ?? 0)
    if (ready && n > gathered) {
      gathered = n
      if (String(m.at) !== page && store.get(String(m.at))) {
        go(String(m.at))
        say('강사가 이 페이지로 모았습니다')
      }
    }
  }
  function lock() {
    const was = document.body.classList.contains('locked')
    const now = locked()
    document.body.classList.toggle('locked', now)
    if (now && ready) {
      finish()
      drag = null
      document.body.classList.remove('quiet')
      use('move')
    }
    if (was !== now || now) hold(now && ready ? PAUSED : '')
  }
  function sky() {
    const bg = asBg(meta()?.bg)
    if (!bg) return
    paintWindow($<HTMLCanvasElement>('#sky'), bg)
    paint($<HTMLCanvasElement>('#sheet canvas'), bg, 216, 132)
  }

  // ── 종이 크기와 확대 ──
  const phone = matchMedia('(max-width: 740px) and (min-height: 560px)')
  let k = 1, zoom = 1, ox = 0, oy = 0
  function fit() {
    const left=nav.offsetLeft + nav.offsetWidth + 12
    const scale=(right:number,bottom:number)=>Math.min((innerWidth-left-right)/PAGE_W,(innerHeight-78-bottom)/PAGE_H)
    const side=innerWidth>740 && innerHeight>=560 && (placement==='right' || (placement==='auto' && scale(98,18)>scale(24,88)))
    dock.classList.toggle('side',side)
    dock.setAttribute('aria-orientation',side?'vertical':'horizontal')
    const [L, R, T, B] = phone.matches ? [12,12,158,136] : [left,side?98:24,78,side?18:88]
    const w = innerWidth - L - R, hh = innerHeight - T - B
    k = Math.max(0.1, Math.min(w / PAGE_W, hh / PAGE_H))
    const x = L + (w - PAGE_W * k) / 2
    Object.assign(paper.style, { left: `${x}px`, top: `${T + (hh - PAGE_H * k) / 2}px`, width: `${PAGE_W * k}px`, height: `${PAGE_H * k}px` })
    const free = innerWidth - (host ? hostBar.offsetWidth + 40 : 20) - dock.offsetWidth
    dock.style.left = phone.matches || side ? '' : `${Math.max(20, Math.min(x + (PAGE_W * k) / 2 - dock.offsetWidth / 2, free))}px`
    place()
    look()
  }
  function look() {
    const W = PAGE_W * k, H = PAGE_H * k
    ox = Math.min(0, Math.max(W - W * zoom, ox))
    oy = Math.min(0, Math.max(H - H * zoom, oy))
    world.style.transform = `translate(${ox}px,${oy}px) scale(${k * zoom})`
    world.style.setProperty('--inv', String(1 / (k * zoom)))
    $('#zoom').hidden = zoom === 1
    chrome()
  }
  const at = (e: { clientX: number; clientY: number }): Pt => {
    const r = paper.getBoundingClientRect()
    return [(e.clientX - r.left - ox) / (k * zoom), (e.clientY - r.top - oy) / (k * zoom)]
  }
  $('#zoom').onclick = () => {
    zoom = 1
    look()
  }
  stage.addEventListener('wheel', (e) => {
    e.preventDefault()
    if (e.ctrlKey || e.metaKey) {
      const r = paper.getBoundingClientRect()
      const px = e.clientX - r.left, py = e.clientY - r.top
      const next = Math.min(5, Math.max(1, zoom * Math.exp(-e.deltaY * 0.01)))
      ox = px - ((px - ox) * next) / zoom
      oy = py - ((py - oy) * next) / zoom
      zoom = next < 1.02 ? 1 : next
    } else {
      ox -= e.deltaX
      oy -= e.deltaY
    }
    look()
  }, { passive: false })

  // ── 페이지 ──
  type Thumb = { view: View; el: HTMLButtonElement; name: HTMLElement }
  const thumbs = new Map<string, Thumb>()
  const waiting = new Set<string>()
  let thumbTimer = 0
  /** 작은 화면은 0.7초에 한 번만 — 50명이 쓰는 동안 큰 화면이 느려지지 않게 */
  function later(e: El) {
    waiting.add(e.id)
    thumbTimer ||= window.setTimeout(() => {
      thumbTimer = 0
      const names = new Set<string>()
      for (const id of waiting) {
        const e = store.all.get(id)
        const t = thumbs.get(String(e?.page))
        if (!e || !t) continue
        if (e.isDeleted) t.view.drop(id)
        else t.view.draw(e)
        if (e.type === 'text') names.add(String(e.page))
      }
      waiting.clear()
      for (const p of names) thumbs.get(p)!.name.textContent = titleOf(p)
    }, 700)
  }
  /** 페이지 제목 = 맨 위에 쓴 글 */
  const topText = (p: string) => store.on(p).filter((e) => e.type === 'text' && String(e.text).trim()).sort((a, b) => Number(a.y) - Number(b.y))[0] as El | undefined
  const titleOf = (p: string) => String(store.get(p)?.label ?? '새 페이지')
  const add = h('button', { id: 'add', type: 'button' }, icon('plus'), '새 페이지')
  function pagesChanged() {
    const list = store.pages()
    for (const [id, t] of thumbs)
      if (!list.some((p) => p.id === id)) {
        t.el.remove()
        thumbs.delete(id)
      }
    list.forEach((p, i) => {
      let t = thumbs.get(p.id)
      if (!t) {
        const inner = h('div'), name = h('em', {}, titleOf(p.id))
        const el = h('button', { class: 'pg', type: 'button', 'aria-label':titleOf(p.id), 'data-p': p.id, draggable: 'true' }, h('span', { class: 'th', inert: true }, inner), name, h('span', { class: 'del', role: 'button', title: '페이지 지우기' }, icon('x')))
        t = { view: new View(inner), el, name }
        t.view.reset(store.on(p.id))
        thumbs.set(p.id, t)
      }
      t.el.dataset.n = String(i + 1)
      if (nav.children[i] !== t.el) nav.insertBefore(t.el, nav.children[i] ?? null)
    })
    nav.append(add)
    if (page && !store.get(page) && list.length) go(list[Math.min(list.length - 1, 0)].id)
    current()
  }
  function current() {
    for (const [id, t] of thumbs) t.el.setAttribute('aria-current', String(id === page))
  }
  function go(id: string) {
    if (!id || id === page) return
    big.classList.remove('on')
    finish()
    const list = store.pages().map((p) => p.id)
    const first = !page
    const down = list.indexOf(id) >= list.indexOf(page)
    page = id
    if (window.self===window.top && !first) history.replaceState(null,'','#'+id)
    zoom = 1
    sel.clear()
    view.reset(store.on(id))
    $('#hint').classList.toggle('off', view.nodes.size > 0)
    current()
    if (window.self === window.top) thumbs.get(id)?.el.scrollIntoView({ block: 'nearest' })
    tidyLabel()
    look()

    if (!first && !matchMedia('(prefers-reduced-motion:reduce)').matches) paper.animate([{ transform: `translateY(${down ? 40 : -40}px)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }
  const step = (d: number) => {
    const l = store.pages().map((p) => p.id)
    go(l[l.indexOf(page) + d] ?? '')
  }
  nav.onclick = (e) => {
    const t = e.target as HTMLElement
    const p = t.closest<HTMLElement>('.pg')?.dataset.p
    if (p && t.closest('.del')) {
      if (!host) return
      if (store.pages().length < 2) return say('마지막 한 장은 지울 수 없습니다')
      if (p === page) {
        const l = store.pages().map((x) => x.id), i = l.indexOf(p)
        go(l[i + 1] ?? l[i - 1])
      }
      store.remove(p)
      return say('페이지를 지웠습니다. 되돌리기를 누르면 살아납니다')
    }
    if (p) go(p)
  }
  add.onclick = (e) => {
    e.stopPropagation()
    const id = newId()
    store.put(id, { type: 'page', order: Math.max(0, ...store.pages().map((p) => Number(p.order))) + 1 })
    go(id)
    add.scrollIntoView({ block: 'nearest' })
  }
  let carried = ''
  const clearMarks = () => nav.querySelectorAll('.up,.dn').forEach((x) => x.classList.remove('up', 'dn'))
  nav.ondragstart = (e) => {
    const p = (e.target as HTMLElement).closest<HTMLElement>('.pg')
    if (!p || !host) return e.preventDefault()
    carried = p.dataset.p!
    e.dataTransfer!.effectAllowed = 'move'
  }
  nav.ondragover = (e) => {
    const p = (e.target as HTMLElement).closest<HTMLElement>('.pg')
    if (!carried || !p) return
    e.preventDefault()
    clearMarks()
    const r = p.getBoundingClientRect()
    p.classList.add(e.clientY < r.top + r.height / 2 ? 'up' : 'dn')
  }
  nav.ondrop = (e) => {
    const p = (e.target as HTMLElement).closest<HTMLElement>('.pg')
    if (!carried || !p) return
    e.preventDefault()
    e.stopPropagation()
    const l = store.pages().filter((x) => x.id !== carried)
    const i = l.findIndex((x) => x.id === p.dataset.p) + (p.classList.contains('dn') ? 1 : 0)
    if (p.dataset.p !== carried) {
      const a = Number(l[i - 1]?.order ?? Number(l[0].order) - 2), z = Number(l[i]?.order ?? a + 2)
      store.put(carried, { order: (a + z) / 2 })
    }
  }
  nav.ondragend = () => {
    carried = ''
    clearMarks()
  }

  // ── 도구 ──
  function use(t: Tool) {
    tool = t
    world.dataset.tool = t
    if (t !== 'move') sel.clear()
    for (const x of dock.querySelectorAll<HTMLElement>('[aria-pressed]')) x.setAttribute('aria-pressed', String(x.dataset.t === t))
    options()
    chrome()
  }
  const swatch = (list: string[], now: string, set: (c: string) => void, sq = false) => list.map((c, i) => h('button', { type: 'button', 'aria-label': `색 ${i + 1}`, 'aria-pressed': String(c === now), onclick: () => set(c) }, h('i', { class: sq ? 'sq' : '', style: { backgroundColor: c } })))
  function options() {
    const pick = (f: () => void) => () => {
      f()
      options()
    }
    const colors = () => swatch(COLORS, color, (c) => pick(() => (color = c))())
    opt.className = `isle fade${tool === 'sticker' ? ' stk' : ''}`
    let kids: Node[] = []
    if (tool === 'pen') kids = [...colors(), h('hr'), ...([[3, '얇게'], [8, '굵게']] as const).map(([w, n]) => h('button', { type: 'button', title: n, 'aria-label': n, 'aria-pressed': String(w === width), onclick: pick(() => (width = w)) }, h('span', { class: 'penWidth', style: { height: `${w / 1.3}px` } })))]
    if (tool === 'text') kids = [...colors(), h('hr'), ...SIZES.map((s, i) => h('button', { type: 'button', 'aria-label': ['작은 글자', '보통 글자', '큰 글자'][i], 'aria-pressed': String(s === size), onclick: pick(() => (size = s)), style: { fontSize: `${13 + i * 4}px`, fontWeight: '600' } }, '가'))]
    if (tool === 'note') kids = swatch(PAPERS, paperColor, (c) => pick(() => (paperColor = c))(), true)
    if (tool === 'shape') kids = [...SHAPES.map(([s, n, i]) => h('button', { type: 'button', title: n, 'aria-label': n, 'aria-pressed': String(s === shape), onclick: pick(() => (shape = s)) }, icon(i))), h('hr'), ...colors()]
    if (tool === 'sticker') kids = [...Object.keys(PICTURES), ...Object.keys(WORDS)].map((s) => h('button', { type: 'button', class: WORDS[s] ? 'w' : '', 'aria-label': (PICTURES[s] ?? WORDS[s])[0], 'aria-pressed': String(s === kind), onclick: pick(() => (kind = s)) }, sticker(s, WORDS[s] ? 64 : 38) as Node))
    if (tool === 'link') {
      const input = h('input', { name: 'url', placeholder: '주소를 붙여 넣으세요', autocomplete: 'off', 'aria-label': '붙일 주소' })
      const title = h('input', { name: 'title', placeholder: '링크 제목 (선택)', maxlength: 100, autocomplete: 'off', 'aria-label': '링크 제목 (선택)' })
      kids = [h('form', { onsubmit: (e: Event) => {
        e.preventDefault()
        const v = input.value.trim()
        if (addLink(/^https?:\/\//i.test(v) ? v : `https://${v}`, title.value.trim())) use('move')
        else say('주소를 확인해 주세요')
      } }, input, title, h('button', { class: 'go', type: 'submit' }, '붙이기'))]
      setTimeout(() => input.focus())
    }
    opt.replaceChildren(...kids)
    opt.hidden = !kids.length
    place()
  }
  function place() {
    const btn = dock.querySelector(`[data-t="${tool}"]`)
    if (opt.hidden || !btn) return
    const side = dock.classList.contains('side')
    opt.classList.toggle('side',side)
    if (side) {
      const r = btn.getBoundingClientRect()
      opt.style.left = (dock.getBoundingClientRect().left - 10)+'px'
      opt.style.bottom = Math.max(12,Math.min(innerHeight-opt.offsetHeight-76,innerHeight-r.top-r.height/2-opt.offsetHeight/2))+'px'
      return
    }
    const r = btn.getBoundingClientRect(), w = opt.offsetWidth / 2 + 12
    const left = phone.matches ? 0 : nav.offsetLeft + nav.offsetWidth
    opt.style.left = `${Math.min(Math.max(r.left + r.width / 2, left + w), innerWidth - w)}px`
    const bar = phone.matches && host ? hostBar : dock
    opt.style.bottom = `${innerHeight - bar.getBoundingClientRect().top + 10}px`
  }
  dock.onclick = (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('button')?.dataset.t
    if (t && !['move','pen','erase','undo'].includes(t)) return say('샘플에서는 원본을 보호합니다. 펜으로 표시해 보세요.')
    if (t === 'pen' && tool==='pen') {
      opt.hidden=!opt.hidden
      place()
      return
    }
    if (t === 'undo') undo()

    else if (t) use(t as Tool)
  }
  function undo() {
    finish()
    const ids = store.undo()
    if (ids) follow(ids)
    else say('되돌릴 것이 없습니다')
  }
  /** 다른 페이지의 것이 바뀌었으면 그 페이지를 보여 준다 */
  function follow(ids: string[]) {
    const at = ids.map((i) => store.all.get(i)).map((e) => (e?.type === 'page' ? (e.isDeleted ? page : e.id) : String(e?.page)))
    if (!at.includes(page) && store.get(at[0])) go(at[0])
  }
  const redo = () => follow(store.redo() ?? [page])

  // ── 올려놓기 ──
  const topZ = () => Math.max(0, ...store.on(page).map((e) => Number(e.z) || 0)) + 1
  function put(props: { [k: string]: unknown }): string {
    const id = newId()
    store.put(id, { page, z: topZ(), ...props })
    const n = view.nodes.get(id)
    n?.classList.add('pop')
    return id
  }
  const middle = (): Pt => {
    const r = paper.getBoundingClientRect()
    return at({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })
  }
  // 링크와 에셋을 연달아 넣어도 앞의 자료를 가리지 않게 한다
  function roomFor(w: number, hh: number): Pt {
    const [x, y] = middle()
    const nodes = [...view.nodes.values()]
    for (const dx of [0, 1, -1]) for (const dy of [0, 1, -1, 2, -2, 3, -3]) {
      const cx = x + dx * (w + 24), cy = y + dy * (hh + 16)
      if (Math.abs(cx - x) + w / 2 > PAGE_W / zoom / 2 || Math.abs(cy - y) + hh / 2 > PAGE_H / zoom / 2) continue
      if (nodes.every((n) => n.offsetLeft >= cx + w / 2 || n.offsetLeft + n.offsetWidth <= cx - w / 2 || n.offsetTop >= cy + hh / 2 || n.offsetTop + n.offsetHeight <= cy - hh / 2)) return [cx, cy]
    }
    return [x, y]
  }
  function addLink(v: string, title = ''): boolean {
    const u = safeUrl(v)
    if (!u || !u.hostname.includes('.') || locked()) return false
    const [x, y] = roomFor(520, 110)
    put({ type: 'link', url: u.href, title, x: x - 200, y: y - 40 })
    return true
  }
  stage.ondragover = stage.ondrop = e => e.preventDefault()
  // ── 글쓰기 ──
  /** 부르기 전에 store.begin()을 해 둔다. 쓰기를 마치면 여기서 닫는다 */
  function edit(id: string) {
    const t = view.nodes.get(id)?.querySelector<HTMLElement>('.in,.tx')
    if (!t) return store.commit()
    sel.clear()
    view.editing = id
    t.contentEditable = 'plaintext-only'
    t.classList.add('ed')
    t.oninput = () => store.put(id, { text: t.innerText.replace(/\n$/, '').slice(0, 4000) })
    t.onblur = finish
    t.onkeydown = (e) => {
      e.stopPropagation()
      if (e.key === 'Escape') t.blur()
    }
    t.focus()
    getSelection()?.selectAllChildren(t)
    getSelection()?.collapseToEnd()
    chrome()
  }
  function finish() {
    const id = view.editing
    if (!id) return
    view.editing = ''
    const e = store.get(id)
    if (e?.type === 'text' && !String(e.text ?? '').trim()) store.remove(id)
    store.commit()
    view.drop(id)
    const now = store.get(id)
    if (now && now.page === page) view.draw(now)
    $('#hint').classList.toggle('off', view.nodes.size > 0)
    chrome()
  }
  function write(x: number, y: number) {
    store.begin()
    const left = Math.min(x, PAGE_W - 330)
    edit(put({ type: 'text', text: '', size, color, x: left, y: y - size * 0.7, w: Math.round(PAGE_W - left - 24) }))
    use('move')
  }

  // ── 누르고 끌기 ──
  type Drag =
    | { t: 'move'; id: string; from: Pt; start: Map<string, Pt>; on: boolean; sx: number; sy: number; add: boolean }
    | { t: 'box'; from: Pt; base: Set<string> }
    | { t: 'size'; id: string; e: El }
    | { t: 'pen'; id: string; hold: number; done: boolean }
    | { t: 'shape'; id: string; from: Pt }
    | { t: 'erase' }
  let drag: Drag | null = null
  const hit = (t: EventTarget | null) => (t as Element | null)?.closest?.<HTMLElement>('#world .it')?.dataset.id
  const rub = (e: PointerEvent) => {
    const id = hit(document.elementFromPoint(e.clientX, e.clientY))
    if (id) store.remove(id)
  }
  stage.onpointerdown = (e) => {
    const t = e.target as HTMLElement
    if (e.button || t.closest('.ed,a') || t === grip) return
    if (view.editing) return finish()
    const [x, y] = at(e)
    const r = paper.getBoundingClientRect()
    if (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom) {
      sel.clear()
      return chrome()
    }
    if (locked()) return
    e.preventDefault()
    ;(document.activeElement as HTMLElement | null)?.blur?.()
    const id = hit(t)
    if (tool === 'move') {
      const el = id && store.get(id)
      if (el && el.type === 'image') enlarge(el)
      else if (el && el.text) {
        big.replaceChildren(h('div',{class:'reading',style:{background:el.bg||'white',color:el.color||INK}},String(el.text)))
        big.classList.add('on')
      }
      return
    } else if (tool === 'erase') {
      store.begin()
      drag = { t: 'erase' }
      rub(e)
    } else if (tool === 'text') {
      const type = id && store.get(id)?.type
      if (type === 'text' || type === 'note') {
        store.begin()
        edit(id!)
        use('move')
      } else write(x, y)
    } else if (tool === 'note') {
      store.begin()
      edit(put({ type: 'note', text: '', bg: paperColor, x: x - 118, y: y - 60, w: 236, h: 170 }))
      use('move')
    } else if (tool === 'sticker') put({ type: 'sticker', kind, size: 104, x: x - (WORDS[kind] ? 85 : 52), y: y - (WORDS[kind] ? 31 : 52) })
    else if (tool === 'pen') {
      store.begin()
      if (dock.classList.contains('side')) opt.hidden=true
      drag = { t: 'pen', id: newId(), hold: 0, done: false }
      store.put(drag.id, { type: 'pen', page, z: topZ(), x: 0, y: 0, color, stroke: width, points: [[x, y]] })
      document.body.classList.add('quiet')
    } else if (tool === 'shape') {
      store.begin()
      drag = { t: 'shape', id: newId(), from: [x, y] }
      document.body.classList.add('quiet')
    }
  }
  addEventListener('pointermove', (e) => {
    const [x, y] = at(e)

    const d = drag
    if (!d) return
    if (d.t === 'erase') rub(e)
    else if (d.t === 'move') {
      if (!d.on) {
        if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) return
        d.on = true
        store.begin()
        sel.clear()
        for (const i of d.start.keys()) sel.add(i)
      }
      for (const [i, p] of d.start) if (store.get(i)) store.put(i, { x: Math.round(p[0] + x - d.from[0]), y: Math.round(p[1] + y - d.from[1]) })
    } else if (d.t === 'box') {
      const l = Math.min(x, d.from[0]), t = Math.min(y, d.from[1]), w = Math.abs(x - d.from[0]), hh = Math.abs(y - d.from[1])
      const s = k * zoom
      const m = $('#marquee')
      m.hidden = w + hh < 8
      Object.assign(m.style, { left: `${l * s + ox}px`, top: `${t * s + oy}px`, width: `${w * s}px`, height: `${hh * s}px` })
      sel.clear()
      for (const i of d.base) sel.add(i)
      if (w + hh >= 8) for (const [i, n] of view.nodes) if (n.offsetLeft < l + w && n.offsetLeft + n.offsetWidth > l && n.offsetTop < t + hh && n.offsetTop + n.offsetHeight > t) sel.add(i)
      chrome()
    } else if (d.t === 'size') resize(d.e, x, y)
    else if (d.t === 'pen') {
      if (d.done) return
      const el = store.get(d.id)
      const pts = el?.points ?? []
      const z = pts[pts.length - 1]
      if (!z || Math.hypot(x - z[0], y - z[1]) < 2.5) return
      store.put(d.id, { points: [...pts, [Math.round(x * 10) / 10, Math.round(y * 10) / 10]] })
      clearTimeout(d.hold)
      d.hold = window.setTimeout(() => straighten(d), 500)
    } else if (d.t === 'shape') {
      const line = shape === 'line' || shape === 'arrow'
      let w = x - d.from[0], hh = y - d.from[1]
      // Shift = 정사각형 · 정원 · 반듯한 선
      if (e.shiftKey && line) Math.abs(w) > Math.abs(hh) ? (hh = 0) : (w = 0)
      else if (e.shiftKey) {
        const m = Math.max(Math.abs(w), Math.abs(hh))
        w = Math.sign(w) * m
        hh = Math.sign(hh) * m
      }
      const [w1, h1] = [Math.round(w), Math.round(hh)]
      store.put(d.id, { type: 'shape', page, shape, color, stroke: 4, z: store.get(d.id)?.z ?? topZ(), x: Math.round(line || w1 > 0 ? d.from[0] : d.from[0] + w1), y: Math.round(line || h1 > 0 ? d.from[1] : d.from[1] + h1), w: line ? w1 : Math.abs(w1), h: line ? h1 : Math.abs(h1) })
    }
  })
  /** 그리다 잠깐 멈추면 반듯하게 */
  function straighten(d: Extract<Drag, { t: 'pen' }>) {
    const el = store.get(d.id)
    if (drag !== d || !el?.points || el.points.length < 8) return
    d.done = true
    const s = neat(el.points)
    store.remove(d.id)
    store.put(newId(), { type: 'shape', page, z: topZ(), color, stroke: width, ...s, x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.w), h: Math.round(s.h) })
  }
  function up() {
    const d = drag
    if (!d) return
    drag = null
    document.body.classList.remove('quiet')
    $('#marquee').hidden = true
    if (d.t === 'pen') clearTimeout(d.hold)
    if (d.t === 'move' && !d.on) {
      if (!d.add) sel.clear()
      d.add && sel.has(d.id) ? sel.delete(d.id) : sel.add(d.id)
      return chrome()
    }
    if (d.t === 'shape') {
      const s = store.get(d.id)
      if (s && Math.hypot(Number(s.w), Number(s.h)) < 8) store.remove(d.id)
    }
    if (d.t !== 'box') store.commit()
    chrome()
  }
  addEventListener('pointerup', up)
  addEventListener('pointercancel', up)

  grip.onpointerdown = (e) => {
    const e0 = sel.size === 1 ? store.get([...sel][0]) : undefined
    if (!e0 || locked()) return
    e.preventDefault()
    e.stopPropagation()
    store.begin()
    drag = { t: 'size', id: e0.id, e: e0 }
  }
  function resize(e: El, x: number, y: number) {
    const w = x - Number(e.x), hh = y - Number(e.y)
    const n = Math.round
    if (e.type === 'shape') {
      const line = e.shape === 'line' || e.shape === 'arrow'
      store.put(e.id, line ? { w: n(w), h: n(hh) } : { w: n(Math.max(16, w)), h: n(Math.max(16, hh)) })
    } else if (e.type === 'note') store.put(e.id, { w: n(Math.max(120, w)), h: n(Math.max(70, hh)) })
    else if (e.type === 'image') {
      const nw = Math.max(60, w, (hh * Number(e.w)) / Number(e.h))
      store.put(e.id, { w: n(nw), h: n((nw * Number(e.h)) / Number(e.w)) })
    } else if (e.type === 'sticker') store.put(e.id, { size: n(Math.min(500, Math.max(40, WORDS[String(e.kind)] ? w / 1.6 : Math.max(w, hh)))) })
    else if (e.type === 'text') store.put(e.id, { w: n(Math.max(80, w)) })
  }
  const big = $('#big')
  function enlarge(el: El) {
    const src = view.nodes.get(el.id)?.querySelector('img')?.src
    if (!src) return
    big.replaceChildren(h('img', { src, alt: '크게 본 이미지' }))
    big.classList.add('on')
  }
  big.onclick = () => big.classList.remove('on')

  function chrome() {
    pop.hidden = true
    grip.hidden = true
  }
  function tidyLabel() {}
  $('#copy').onclick = () => copy(location.origin+location.pathname+'#'+page)
  $('#info').onclick = () => login.togglePopover()
  for (const b of dock.querySelectorAll<HTMLButtonElement>('button[data-t]')) {
    if (!['move','pen','undo','erase'].includes(b.dataset.t || '')) {
      b.setAttribute('aria-disabled','true')
      b.title = '실제 수업에서 사용할 수 있습니다'
    }
  }
  const openSheet = (_visible:boolean) => {}
  // ── 단축키 ──
  addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement
    if (exit.open || panel.matches(':popover-open') || login.matches(':popover-open')) return
    if (e.key === 'Escape') {
      big.classList.remove('on')
      openSheet(false)
      sel.clear()
      if (!locked()) use('move')
      return
    }
    if (t.closest('input,.ed')) return
    const cmd = e.metaKey || e.ctrlKey
    if (cmd && e.code === 'KeyZ' && !locked()) {
      e.preventDefault()
      return e.shiftKey ? redo() : undo()
    }
    if (cmd && e.code === 'KeyY' && !locked()) {
      e.preventDefault()
      return redo()
    }
    if (cmd) return
    const d = ({ ArrowDown: [0, 1], ArrowRight: [1, 0], PageDown: [0, 1], ArrowUp: [0, -1], ArrowLeft: [-1, 0], PageUp: [0, -1] } as { [k: string]: Pt })[e.key]
    if (!d || t.closest('#opt,#pop') || big.classList.contains('on')) return
    e.preventDefault()
    if (!sel.size) return step(d[0] + d[1])
    store.begin()
    for (const i of sel) store.put(i, { x: Number(store.get(i)?.x) + d[0] * 8, y: Number(store.get(i)?.y) + d[1] * 8 })
    store.commit()
  })

  let skyTimer = 0
  addEventListener('resize', () => {
    fit()
    clearTimeout(skyTimer)
    skyTimer = window.setTimeout(sky, 200)
  })
  store.remote(lesson())
  ready = true
  const start = () => go(store.pages().find(p => p.id === location.hash.slice(1))?.id || 'work')
  start()
  addEventListener('hashchange', start)
  lock()
  use('move')
  fit()
  void document.fonts.ready.then(() => {
    fit()
    if (window.parent !== window && new URLSearchParams(location.search).has('preview')) preview(world)
  })
}
openBoard('sample')
