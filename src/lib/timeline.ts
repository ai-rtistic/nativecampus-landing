/** 교육 기록 시간축 — 'YYYY-MM' 달 단위로 위치(%)를 계산한다. 순수 함수 */
export type Axis = { from: string; to: string }
/** at: 그 달에 한 교육(점) · from~to: 이어진 기간(막대) · from만: '…부터'(끝이 원본에 없다) */
export type Mark = { at: string } | { from: string; to?: string }

const index = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

export const monthCount = (axis: Axis) => index(axis.to) - index(axis.from) + 1

export function markBox(mark: Mark, axis: Axis): { left: number; width: number } {
  const n = monthCount(axis)
  const clamp = (i: number) => Math.max(0, Math.min(n - 1, i))
  const start = clamp(index('at' in mark ? mark.at : mark.from) - index(axis.from))
  const end = clamp(index('at' in mark ? mark.at : (mark.to ?? mark.from)) - index(axis.from))
  return { left: (start / n) * 100, width: ((end - start + 1) / n) * 100 }
}

export function yearTicks(axis: Axis): { year: number; left: number }[] {
  const n = monthCount(axis)
  const first = Number(axis.from.slice(0, 4))
  const last = Number(axis.to.slice(0, 4))
  const ticks: { year: number; left: number }[] = []
  for (let y = first; y <= last; y++) {
    const i = Math.max(0, index(`${y}-01`) - index(axis.from))
    ticks.push({ year: y, left: (i / n) * 100 })
  }
  return ticks
}

/** 4·7·10월 눈금 — 1월 자리는 해 눈금(yearTicks)이 맡는다 */
export function quarterTicks(axis: Axis): { label: string; left: number }[] {
  const n = monthCount(axis)
  const out: { label: string; left: number }[] = []
  for (let i = 0; i < n; i++) {
    const m = ((index(axis.from) + i) % 12) + 1
    if (m === 4 || m === 7 || m === 10) out.push({ label: `${m}월`, left: (i / n) * 100 })
  }
  return out
}
