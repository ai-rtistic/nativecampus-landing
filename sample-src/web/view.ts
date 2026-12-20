/** 화이트보드에 놓인 것 하나하나를 화면에 그린다. 큰 화면과 왼쪽 작은 화면이 같은 것을 쓴다 */
import type { El, Pt } from '../shared/sync'
import { icon } from './icons'
import { sticker } from './stickers'
import { h } from './ui'

const NS = 'http://www.w3.org/2000/svg'
const n = (v: unknown, d = 0) => (Number.isFinite(v) ? (v as number) : d)
const r1 = (v: number) => Math.round(v * 10) / 10

/** 놓인 자리와 크기. 글처럼 그려 봐야 아는 것은 w·h가 0 */
export function boxOf(e: El): { x: number; y: number; w: number; h: number } {
  const x = n(e.x), y = n(e.y)
  if (e.type === 'pen') {
    const p = e.points ?? []
    if (!p.length) return { x, y, w: 1, h: 1 }
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity
    for (const [a, c] of p) {
      if (a < l) l = a
      if (a > r) r = a
      if (c < t) t = c
      if (c > b) b = c
    }
    return { x: x + l, y: y + t, w: Math.max(1, r - l), h: Math.max(1, b - t) }
  }
  const w = n(e.w), hh = n(e.h)
  return { x: Math.min(x, x + w), y: Math.min(y, y + hh), w: Math.abs(w), h: Math.abs(hh) }
}

/** 점 사이를 부드럽게 잇는다 */
function penPath(p: Pt[], ox: number, oy: number): string {
  const at = (q: Pt) => `${r1(q[0] - ox)} ${r1(q[1] - oy)}`
  if (p.length < 3) return `M${at(p[0])}L${at(p[p.length - 1])}`
  let d = `M${at(p[0])}`
  for (let i = 1; i < p.length - 1; i++) d += `Q${at(p[i])} ${at([(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2])}`
  return d + `L${at(p[p.length - 1])}`
}

function shapePath(e: El): string {
  const W = n(e.w), H = n(e.h), w = Math.abs(W), hh = Math.abs(H)
  if (e.shape === 'oval') return `M0 ${hh / 2}A${w / 2} ${hh / 2} 0 1 1 ${w} ${hh / 2}A${w / 2} ${hh / 2} 0 1 1 0 ${hh / 2}`
  if (e.shape === 'tri') return `M${w / 2} 0L${w} ${hh}H0z`
  if (e.shape === 'line' || e.shape === 'arrow') {
    const ax = W < 0 ? w : 0, ay = H < 0 ? hh : 0, bx = ax + W, by = ay + H
    if (e.shape === 'line') return `M${ax} ${ay}L${bx} ${by}`
    const k = Math.atan2(H, W), q = Math.min(24, Math.hypot(W, H) / 2)
    const tip = (t: number) => `${r1(bx - q * Math.cos(k + t))} ${r1(by - q * Math.sin(k + t))}`
    return `M${ax} ${ay}L${bx} ${by}M${tip(0.5)}L${bx} ${by}L${tip(-0.5)}`
  }
  return `M0 0H${w}V${hh}H0z`
}

function stroke(d: string, color: unknown, width: unknown, w: number, hh: number): SVGElement {
  const s = document.createElementNS(NS, 'svg')
  s.setAttribute('class', 'dr')
  s.setAttribute('width', String(w))
  s.setAttribute('height', String(hh))
  // 얇은 선도 잡기 쉽게 투명한 굵은 선을 깐다
  for (const [c, sw] of [['transparent', '24'], [String(color), String(n(width, 4))]]) {
    const p = document.createElementNS(NS, 'path')
    p.setAttribute('d', d)
    p.setAttribute('stroke', c)
    p.setAttribute('stroke-width', sw)
    s.append(p)
  }
  return s
}

/** http(s) 주소만. javascript: 같은 주소는 링크로 만들지 않는다 */
export function safeUrl(v: unknown): URL | null {
  try {
    const u = new URL(String(v))
    return u.protocol === 'https:' || u.protocol === 'http:' ? u : null
  } catch {
    return null
  }
}

function inner(e: El): Node | null {
  const s = (v: unknown) => String(v ?? '')
  switch (e.type) {
    case 'text':
      return h('div', { class: 'tx', style: { fontSize: `${n(e.size, 28)}px`, color: s(e.color), maxWidth: `${n(e.w, 900)}px`, fontWeight: n(e.size) > 38 ? '650' : '500' } }, s(e.text))
    case 'note':
      return h('div', { class: 'nt', style: { backgroundColor: s(e.bg), width: `${n(e.w, 236)}px`, minHeight: `${n(e.h, 170)}px` } }, h('div', { class: 'in' }, s(e.text)))
    case 'sticker':
      return sticker(s(e.kind), n(e.size, 104))
    case 'image': {
      const src = s(e.src)
      const ok = /^\/lesson\/work-\d+\.svg$/.test(src)
      return h('div', { class: 'im', style: { width: `${n(e.w, 480)}px`, height: `${n(e.h, 300)}px` } }, ok ? h('img', { src, alt: '붙여 넣은 이미지', draggable: 'false' }) : h('span', {}, '이미지 올리는 중'))
    }
    case 'link': {
      const u = safeUrl(e.url)
      if (!u) return null
      const title = s(e.title).trim()
      const site = u.hostname.replace(/^www\./, '')
      let path = (u.pathname + u.search).replace(/\/$/, '')
      try {
        path = decodeURI(path)
      } catch {
        /* 읽을 수 없는 주소는 그대로 */
      }
      return h('div', { class: 'lk' }, icon('link'), h('span', {}, h('b', {}, title || site), title || path ? h('small', {}, title ? u.host : path) : null), h('a', { href: u.href, target: '_blank', rel: 'noopener noreferrer', draggable: 'false' }, '열기'))
    }
    case 'pen': {
      if (!e.points?.length) return null
      const b = boxOf(e)
      return stroke(penPath(e.points, b.x - n(e.x), b.y - n(e.y)), e.color, e.stroke, b.w, b.h)
    }
    case 'shape':
      return stroke(shapePath(e), e.color, e.stroke, Math.abs(n(e.w)), Math.abs(n(e.h)))
  }
  return null
}

/** 자리만 바뀌었으면 안쪽은 다시 만들지 않는다 */
const SAME = new Set(['x', 'y', 'z', 'version', 'versionNonce', 'isDeleted', 'page'])
const moved = (a: El, b: El) => [...new Set([...Object.keys(a), ...Object.keys(b)])].every((k) => a[k] === b[k] || SAME.has(k))

export class View {
  nodes = new Map<string, HTMLElement>()
  private drawn = new Map<string, El>()
  /** 글을 쓰는 중인 것은 남이 고쳐도 글자를 덮어쓰지 않는다 */
  editing = ''

  constructor(public root: HTMLElement) {}

  /** 이 페이지의 전부를 새로 그린다 */
  reset(els: El[]) {
    for (const x of this.nodes.values()) x.remove()
    this.nodes.clear()
    this.drawn.clear()
    for (const e of els) this.draw(e)
  }
  drop(id: string) {
    this.nodes.get(id)?.remove()
    this.nodes.delete(id)
    this.drawn.delete(id)
  }
  draw(e: El) {
    const was = this.drawn.get(e.id)
    let node = this.nodes.get(e.id)
    if (!node) {
      node = h('div', { class: `it ${e.type === 'pen' || e.type === 'shape' ? 'ln' : ''}`, 'data-id': e.id })
      this.nodes.set(e.id, node)
      this.root.append(node)
    }
    if (this.editing !== e.id && (!was || !moved(was, e))) {
      try {
        node.replaceChildren(...[inner(e)].filter((x) => x !== null))
      } catch (err) {
        console.error('그리지 못한 것', e.id, err)
      }
    }
    const b = boxOf(e)
    node.style.left = `${b.x}px`
    node.style.top = `${b.y}px`
    node.style.zIndex = String(Math.max(0, Math.round(n(e.z))))
    this.drawn.set(e.id, e)
  }
}
