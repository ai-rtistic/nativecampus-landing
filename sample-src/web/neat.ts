/** 손으로 그린 선 → 반듯한 도형 */
import type { Pt } from '../shared/sync'

export type Shape = 'rect' | 'oval' | 'tri' | 'line' | 'arrow'
export type ShapeBox = { shape: Shape; x: number; y: number; w: number; h: number }

export function neat(p: readonly Pt[]): ShapeBox {
  const xs = p.map((q) => q[0])
  const ys = p.map((q) => q[1])
  const l = Math.min(...xs), r = Math.max(...xs), t = Math.min(...ys), b = Math.max(...ys)
  const a = p[0], z = p[p.length - 1]
  // 끝이 처음으로 돌아오지 않았으면 직선
  if (Math.hypot(a[0] - z[0], a[1] - z[1]) > Math.hypot(r - l, b - t) * 0.3) return { shape: 'line', x: a[0], y: a[1], w: z[0] - a[0], h: z[1] - a[1] }
  let area = 0
  p.forEach((c, i) => {
    const n = p[(i + 1) % p.length]
    area += c[0] * n[1] - n[0] * c[1]
  })
  // 감싼 상자를 얼마나 채웠나: 네모는 1, 동그라미는 0.785
  return { shape: Math.abs(area / 2) / ((r - l) * (b - t) || 1) > 0.88 ? 'rect' : 'oval', x: l, y: t, w: r - l, h: b - t }
}
