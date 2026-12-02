/** 줄어든 시간 장면 — 스크롤 진행률에 맞춰 분이 줄어든다 */

/** 150 → '2시간 30분', 20 → '20분', 60 → '1시간' */
export function formatMinutes(min: number): string {
  const m = Math.max(0, Math.round(min))
  const h = Math.floor(m / 60)
  const r = m % 60
  if (h === 0) return `${r}분`
  return r === 0 ? `${h}시간` : `${h}시간 ${r}분`
}

/** 진행률 p가 [start, end]를 지나는 동안 from → to 분으로 (ease-out cubic). 정수 분 */
export function minutesAt(p: number, from: number, to: number, start: number, end: number): number {
  const t = Math.max(0, Math.min(1, (p - start) / (end - start)))
  const eased = 1 - (1 - t) ** 3
  return Math.round(from + (to - from) * eased)
}
