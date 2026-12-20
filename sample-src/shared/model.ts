/** 화이트보드에 놓이는 것들 — 서버와 화면이 같이 쓴다 */
import type { El, Patch } from './sync'

/** 종이 크기. 화면에는 창에 맞춰 줄이거나 키워서 보인다 */
export const PAGE_W = 1600
export const PAGE_H = 900
export const META = 'meta'

/** page = 페이지 한 장, meta = 교육 정보 · 배경 · 멈춤. 나머지는 종이 위에 놓이는 것 */
const KINDS = new Set(['page', 'meta', 'text', 'note', 'pen', 'shape', 'sticker', 'image', 'link'])
const HOST_ONLY = new Set(['page', 'meta'])

export type Info = { name: string; co: string; day: string; no: string; who: string }
export type Bg = { seed: number; cols: [number, number, number][] }

/** 이 사람이 이 변경을 해도 되는가 — 서버가 판단한다 */
export function allowed(patch: Patch, cur: El | undefined, me: { host: boolean; paused: boolean }): boolean {
  const type = cur?.type ?? patch.type
  if (!type || !KINDS.has(type) || (patch.type !== undefined && patch.type !== type)) return false
  if ((type === 'meta') !== (patch.id === META)) return false
  return me.host || (!me.paused && !HOST_ONLY.has(type))
}
