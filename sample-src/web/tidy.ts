/** 정리 — 흩어지고 겹친 것을 종이 안에 줄 세운다. 펜과 도형은 건드리지 않는다 */
import { PAGE_H, PAGE_W } from '../shared/model'

/** box = 포스트잇 · 링크처럼 크기가 정해진 것. answer = 색 글자로 쓴 답 */
export type Item = { id: string; kind: 'text' | 'box' | 'image' | 'sticker'; x: number; y: number; w: number; h: number; size?: number; len?: number; title?: boolean; answer?: boolean }
export type Place = { x: number; y: number; w?: number; size?: number }
type Measure = (it: Item, size: number, w: number) => number

const PAD = 56
const SIZES = [28, 25, 22, 20, 18, 16, 14, 12]

export function tidy(items: Item[], measure: Measure): Map<string, Place> {
  const out = new Map<string, Place>()
  const title = items.find((i) => i.title)
  if (title) out.set(title.id, { x: PAD, y: 44 })
  let top = title ? 44 + title.h + 24 : PAD

  // 스티커는 오른쪽 위부터 한 줄씩
  let x = PAGE_W - PAD, y = 48, row = 0
  let edge = title ? PAD + title.w + 40 : PAD
  for (const s of items.filter((i) => i.kind === 'sticker')) {
    if (x - s.w < edge) {
      y = Math.max(y + row + 12, title ? 44 + title.h + 12 : 0)
      x = PAGE_W - PAD
      row = 0
      edge = PAD
    }
    x -= s.w
    out.set(s.id, { x, y })
    x -= 12
    row = Math.max(row, s.h)
    top = Math.max(top, y + row + 20)
  }

  const pics = items.filter((i) => i.kind === 'image')
  const rest = items.filter((i) => (i.kind === 'text' && !i.title) || i.kind === 'box').sort((a, b) => a.y - b.y)
  const H = PAGE_H - top - 40
  const all = PAGE_W - PAD * 2
  const picW = rest.length ? Math.round(all * 0.62) : all
  if (pics.length) grid(pics, PAD, top, picW, H, out)
  if (rest.length) {
    // 답은 바로 위 질문과 한 묶음
    const groups: Item[][] = []
    for (const i of rest) i.answer && groups.length ? groups[groups.length - 1].push(i) : groups.push([i])
    const left = pics.length ? PAD + picW + 32 : PAD
    columns(groups, left, top, PAGE_W - PAD - left, H, measure, out)
  }
  return out
}

function grid(pics: Item[], x0: number, y0: number, W: number, H: number, out: Map<string, Place>) {
  const gap = 20
  let best = { c: 1, area: -1 }
  const cell = (c: number) => {
    const rows = Math.ceil(pics.length / c)
    return [(W - gap * (c - 1)) / c, (H - gap * (rows - 1)) / rows]
  }
  const width = (p: Item, cw: number, ch: number) => Math.floor(Math.min(cw, ch / (p.h / p.w)))
  for (let c = 1; c <= pics.length; c++) {
    const [cw, ch] = cell(c)
    const area = pics.reduce((s, p) => s + width(p, cw, ch) ** 2 * (p.h / p.w), 0)
    if (ch > 0 && area > best.area) best = { c, area }
  }
  const [cw, ch] = cell(best.c)
  pics.forEach((p, i) => out.set(p.id, { x: x0 + (i % best.c) * (cw + gap), y: y0 + Math.floor(i / best.c) * (ch + gap), w: width(p, cw, ch) }))
}

/** 큰 글자 · 적은 칸부터 맞춰 보고 처음으로 다 들어가는 것을 쓴다 */
function columns(groups: Item[][], x0: number, y0: number, W: number, H: number, measure: Measure, out: Map<string, Place>) {
  const gap = 40
  const widest = Math.max(0, ...groups.flat().filter((i) => i.kind === 'box').map((i) => i.w))
  let last: Map<string, Place> | undefined
  for (const size of SIZES)
    for (let c = W < 800 ? 1 : 2; c <= 5; c++) {
      const cw = Math.floor((W - gap * (c - 1)) / c)
      if (cw < Math.max(widest, 180)) break
      const ends = Array.from({ length: c }, () => y0)
      const got = new Map<string, Place>()
      for (const g of groups) {
        const k = ends.indexOf(Math.min(...ends))
        g.forEach((it, n) => {
          const dx = n ? 24 : 0
          const s = n ? Math.round(size * 0.86) : size
          const h = it.kind === 'text' ? measure(it, s, cw - dx) : it.h
          got.set(it.id, { x: x0 + k * (cw + gap) + dx, y: Math.round(ends[k]), ...(it.kind === 'text' ? { w: cw - dx, size: s } : {}) })
          ends[k] += h + (n < g.length - 1 ? 6 : size * 0.75)
        })
      }
      last = got
      if (Math.max(...ends) - size * 0.75 <= y0 + H) {
        got.forEach((p, id) => out.set(id, p))
        return
      }
    }
  last?.forEach((p, id) => out.set(id, p))
}
