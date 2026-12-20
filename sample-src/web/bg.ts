/** 종이 바깥 배경 — 숫자 하나(seed)와 색 몇 개로 그때그때 그린다. 저장할 그림 파일이 없다 */
import type { Bg } from '../shared/model'

type Lch = [number, number, number]
const RAD = Math.PI / 180
const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const gam = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * Math.max(0, v) : 1.055 * v ** (1 / 2.4) - 0.055)

/** 같은 숫자면 늘 같은 순서로 나오는 난수 — 모두의 화면에 같은 배경이 그려진다 */
const random = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
function toLab(r: number, g: number, b: number): Lch {
  const [R, G, B] = [lin(r), lin(g), lin(b)]
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}
function toRgb(L: number, a: number, b: number): Lch {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [gam(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), gam(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)]
}

/** 색 묶음은 [밝기, 진하기, 색상]. 위에 얹는 글이 읽히도록 밝기는 .82 위로만 */
const SETS: Lch[][] = [
  [[0.84, 0.09, 264], [0.88, 0.085, 52], [0.94, 0.03, 300], [0.95, 0.03, 195]],
  [[0.88, 0.09, 150], [0.95, 0.075, 105], [0.9, 0.06, 215], [0.97, 0.02, 130]],
  [[0.84, 0.1, 22], [0.9, 0.07, 62], [0.95, 0.03, 350], [0.93, 0.04, 300]],
  [[0.85, 0.08, 232], [0.9, 0.07, 175], [0.97, 0.015, 220], [0.94, 0.05, 110]],
  [[0.87, 0.085, 300], [0.9, 0.075, 55], [0.95, 0.03, 250], [0.93, 0.045, 350]],
  [[0.89, 0.1, 125], [0.88, 0.07, 200], [0.96, 0.05, 100], [0.95, 0.02, 180]],
  [[0.86, 0.085, 350], [0.86, 0.08, 255], [0.95, 0.025, 320], [0.94, 0.045, 60]],
  [[0.89, 0.07, 78], [0.88, 0.05, 160], [0.92, 0.04, 230], [0.97, 0.015, 90]],
  [[0.85, 0.085, 245], [0.95, 0.08, 100], [0.96, 0.015, 240], [0.9, 0.05, 200]],
  [[0.86, 0.095, 40], [0.87, 0.07, 285], [0.95, 0.04, 70], [0.95, 0.02, 300]],
]

const GW = 288, GH = 172
export function paint(cv: HTMLCanvasElement, bg: Bg, w: number, h: number) {
  cv.width = w
  cv.height = h
  const r = random(bg.seed)
  const field = new Float32Array(GW * GH * 3)
  const start = r() * 2 * Math.PI
  const spots = bg.cols.map(([l, c, hue], i) => {
    const a = start + (i * 2 * Math.PI) / bg.cols.length + (r() - 0.5) * 0.9
    const d = 0.5 + r() * 0.28
    const H = (hue + (r() - 0.5) * 12) * RAD
    return { x: 0.5 + Math.cos(a) * d * 1.05, y: 0.5 + Math.sin(a) * d, k: i < 2 ? 1.25 : 0.8, l: l + (r() - 0.5) * 0.02, a: c * Math.cos(H), b: c * Math.sin(H) }
  })
  const p1 = r() * 6.28, p2 = r() * 6.28, f1 = 3 + r() * 3, f2 = 3 + r() * 3
  for (let y = 0, o = 0; y < GH; y++)
    for (let x = 0; x < GW; x++) {
      const u = x / GW + 0.07 * Math.sin((y / GH) * f1 + p1)
      const v = y / GH + 0.09 * Math.sin((x / GW) * f2 + p2)
      let L = 0, A = 0, B = 0, W = 0
      for (const q of spots) {
        const t = q.k / (((u - q.x) ** 2 * 1.5 + (v - q.y) ** 2) ** 1.5 + 0.012)
        L += q.l * t
        A += q.a * t
        B += q.b * t
        W += t
      }
      for (const c of toRgb(L / W, A / W, B / W)) field[o++] = c
    }
  // 그레인: 점마다 조금씩 어긋난 자리의 색을 집어 와 색 경계가 모래처럼 흩어진다
  const ctx = cv.getContext('2d')!
  const im = ctx.createImageData(w, h)
  const g = random(bg.seed ^ 0x5bd1e995)
  const clamp = (v: number, max: number) => (v < 0 ? 0 : v >= max ? max - 1 : v | 0)
  for (let y = 0, o = 0; y < h; y++)
    for (let x = 0; x < w; x++, o += 4) {
      const a = g() * 2 - 1, b = g() * 2 - 1, t = (g() - 0.5) * 21
      const k = (clamp((y * GH) / h + b * b * b * 50, GH) * GW + clamp((x * GW) / w + a * a * a * 62, GW)) * 3
      im.data[o] = field[k] + t
      im.data[o + 1] = field[k + 1] + t
      im.data[o + 2] = field[k + 2] + t
      im.data[o + 3] = 255
    }
  ctx.putImageData(im, 0, 0)
}

/** 창 전체에 — 아주 큰 화면에서는 점의 수를 줄인다 */
export function paintWindow(cv: HTMLCanvasElement, bg: Bg) {
  const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4e6 / (innerWidth * innerHeight)))
  paint(cv, bg, Math.round(innerWidth * d), Math.round(innerHeight * d))
}

const seed = () => (Math.random() * 2 ** 31) | 0
export type LogoColor = { css: string; h: number; c: number }

/** 로고에서 많이 쓴 색 셋까지. 흰색 · 검정 · 회색은 뺀다 */
export async function readLogo(src: string): Promise<LogoColor[]> {
  const im = new Image()
  im.src = src
  await im.decode()
  const iw = im.naturalWidth || 200, ih = im.naturalHeight || 100, k = 110 / Math.max(iw, ih)
  const c = document.createElement('canvas')
  c.width = Math.max(1, iw * k)
  c.height = Math.max(1, ih * k)
  const ctx = c.getContext('2d')!
  ctx.drawImage(im, 0, 0, c.width, c.height)
  const d = ctx.getImageData(0, 0, c.width, c.height).data
  const bins = Array.from({ length: 36 }, () => [0, 0, 0, 0])
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 160) continue
    const [, a, b] = toLab(d[i], d[i + 1], d[i + 2])
    const C = Math.hypot(a, b)
    if (C < 0.045) continue
    const q = bins[Math.floor(((Math.atan2(b, a) / RAD + 360) % 360) / 10)]
    q[0] += C
    for (let n = 0; n < 3; n++) q[n + 1] += d[i + n] * C
  }
  const top: { i: number; w: number }[] = []
  bins
    .map((q, i) => ({ i, w: q[0] && q[0] + (bins[(i + 1) % 36][0] + bins[(i + 35) % 36][0]) / 2 }))
    .sort((a, b) => b.w - a.w)
    .forEach((o) => {
      const far = top.every((t) => Math.min(Math.abs(t.i - o.i), 36 - Math.abs(t.i - o.i)) >= 3)
      if (top.length < 3 && far && o.w > (top[0]?.w ?? 0) * 0.04) top.push(o)
    })
  return top.map(({ i }) => {
    const q = bins[i]
    const rgb = [1, 2, 3].map((n) => Math.round(q[n] / q[0])) as Lch
    const [, a, b] = toLab(...rgb)
    return { css: `rgb(${rgb})`, h: (Math.atan2(b, a) / RAD + 360) % 360, c: Math.hypot(a, b) }
  })
}

function fromLogo(t: LogoColor[], i: number): Lch[] {
  if (!t.length) return [[0.85, 0.008, 260], [0.93, 0.005, 260], [0.89, 0.01, 250], [0.97, 0.003, 260]]
  const k = [1, 0.7, 1, 0.85, 0.55, 1][i % 6]
  // 노랑은 어두우면 흙색이 된다
  const tint = (c: LogoColor, l: number, s: number, dh = 0): Lch => [Math.min(0.96, l + (c.h > 75 && c.h < 125 ? 0.06 : 0)), Math.min(0.115, c.c * 0.62) * s, c.h + dh]
  if (t.length === 1) return [tint(t[0], 0.84, k), tint(t[0], 0.9, 0.6 * k, i % 2 ? 28 : -28), tint(t[0], 0.95, 0.22), [0.97, 0.01, t[0].h]]
  const o = i % 2 ? [...t.slice(1), t[0]] : t
  return [...o.map((c, n) => tint(c, n ? 0.88 : 0.85, n ? 0.9 * k : k)), tint(o[0], 0.96, 0.2), ...(o.length < 3 ? [tint(o[1], 0.95, 0.35)] : [])]
}

/** 새 배경 n개. 로고 색을 주면 그 색으로 */
export function roll(n: number, logo?: LogoColor[] | null): Bg[] {
  const sets = SETS.map((s) => ({ s, k: Math.random() })).sort((a, b) => a.k - b.k)
  const from = (Math.random() * 6) | 0
  return Array.from({ length: n }, (_, i) => ({ seed: seed(), cols: logo ? fromLogo(logo, n > 1 ? i : from) : sets[i % sets.length].s }))
}

/** 받은 값이 배경으로 쓸 수 있는 모양인지 */
export function asBg(v: unknown): Bg | null {
  const b = v as Bg | null
  return b && Number.isFinite(b.seed) && Array.isArray(b.cols) && b.cols.length > 0 && b.cols.length <= 6 && b.cols.every((c) => Array.isArray(c) && c.length === 3 && c.every(Number.isFinite)) ? b : null
}
