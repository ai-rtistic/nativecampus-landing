/** 화면 조각 만들기 — 글자는 늘 textContent로 넣어 남이 쓴 글이 코드로 실행되지 않는다 */
/** 화이트보드가 열리는 주소. 이 컴퓨터의 관리 페이지로 올려 둔 서버를 다룰 때는 그쪽 주소가 된다 */
export const ORIGIN: string = (import.meta.env.VITE_ORIGIN as string | undefined) || location.origin

type Attrs = { [k: string]: unknown }
export const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector(s) as T

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...kids: (Node | string | null | undefined | false)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener)
    else if (k === 'style') Object.assign(e.style, v)
    else e.setAttribute(k, v === true ? '' : String(v))
  }
  e.append(...kids.filter((x): x is Node | string => !!x))
  return e
}

/** 우리 코드에 적힌 그림만 넣는다(사용자 입력 금지) */
export function svg(markup: string): SVGSVGElement {
  const t = document.createElement('template')
  t.innerHTML = markup.trim()
  return t.content.firstElementChild as SVGSVGElement
}

let timer = 0
let held = ''
/** 잠깐 뜨는 알림. hold로 건 말은 풀 때까지 남는다. undo를 주면 되돌리기 단추가 붙는다 */
export function say(text: string, undo?: () => void) {
  const e = $('#toast')
  e.replaceChildren(text, ...(undo ? [h('button', { type: 'button', onclick: () => (hold(''), undo()) }, '되돌리기')] : []))
  e.classList.add('on')
  clearTimeout(timer)
  timer = window.setTimeout(() => hold(held), undo ? 6000 : 2600)
}
export function hold(text: string) {
  held = text
  const e = $('#toast')
  if (text) e.textContent = text
  e.classList.toggle('on', !!text)
}

/** 복사했으면 true. 브라우저가 막으면 손으로 복사할 수 있게 주소를 보여 준다 */
export async function copy(text: string, done = '링크를 복사했습니다'): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    say(done)
    return true
  } catch {
    say(`복사가 막혔습니다. 직접 복사해 주세요: ${text}`)
    return false
  }
}
