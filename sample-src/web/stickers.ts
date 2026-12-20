import { icon, type IconName } from './icons'
import { h, svg } from './ui'

const EYES = '<circle cx="23" cy="27" r="3.6" fill="#0b0b0c"/><circle cx="41" cy="27" r="3.6" fill="#0b0b0c"/>'
const LINE = 'fill="none" stroke="#0b0b0c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"'
const HEART = 'M32 54S8 40 8 23.5A12.8 12.8 0 0 1 32 17a12.8 12.8 0 0 1 24 6.5C56 40 32 54 32 54z'
const face = (inner: string) => `<circle cx="32" cy="32" r="27" fill="#ffd84d"/>${inner}`
const eye = (x: number) => `<g transform="translate(${x} 17) scale(.3)"><path d="${HEART}" fill="#ff5a5f"/></g>`

/** 그림 스티커 */
export const PICTURES: { [k: string]: [string, string] } = {
  heart: ['하트', `<path d="${HEART}" fill="#ff5a5f"/>`],
  star: ['별', '<path d="M32 6l8 17.5 19 2.2-14 13 3.8 18.8L32 48.2 15.2 57.5 19 38.7 5 25.7l19-2.2z" fill="#ffc933"/>'],
  smile: ['웃음', face(`${EYES}<path d="M20 37c4 9 20 9 24 0" ${LINE}/>`)],
  love: ['반함', face(`${eye(13)}${eye(32)}<path d="M20 39c4 8 20 8 24 0" ${LINE}/>`)],
  wow: ['놀람', face(`${EYES}<ellipse cx="32" cy="43" rx="5.5" ry="7" fill="#0b0b0c"/>`)],
  think: ['고민', face(`${EYES}<path d="M23 43c5-4 11-4 17-1M18 19l8-2" ${LINE}/>`)],
  ok: ['확인', '<circle cx="32" cy="32" r="27" fill="#22b573"/><path d="M19 33l9 9 17-19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],
  bang: ['중요', '<circle cx="32" cy="32" r="27" fill="#e8590c"/><path d="M32 17v18M32 46v.1" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'],
}
/** 글 스티커: 글, 바탕, 글자색, 아이콘 */
export const WORDS: { [k: string]: [string, string, string, IconName] } = {
  done: ['다 했어요', '#dcf5e8', '#0a6b46', 'check'],
  help: ['도와주세요', '#ffe3d6', '#a53c05', 'hand'],
  ask: ['질문 있어요', '#e9eeff', '#1f43c7', 'help'],
  got: ['이해했어요', '#fff3bf', '#6b5200', 'bulb'],
}

/** size = 그림 스티커의 한 변. 글 스티커는 높이가 그 0.6배 */
export function sticker(kind: string, size: number): Element | null {
  const p = PICTURES[kind]
  if (p) return svg(`<svg class="st" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 64 64" role="img" aria-label="${p[0]}">${p[1]}</svg>`)
  const w = WORDS[kind]
  return w ? h('span', { class: 'say', style: { background: w[1], color: w[2], fontSize: `${size * 0.235}px` } }, icon(w[3]), w[0]) : null
}
