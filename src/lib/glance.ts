import { quoteFor } from './quote'
import { won } from './estimate'

export type GlanceRow = { k: string; v: string; open?: boolean }
export type GlanceExample = { k: string; headcount: number; days: number; hoursPerDay: number }

/** 한눈에 보기 → 복사할 글. 품의서·메일에 그대로 붙여 넣을 수 있게 평문 줄로 */
export function glanceText(title: string, rows: { k: string; v: string }[], source: string): string {
  return [title, '', ...rows.map((r) => `- ${r.k}: ${r.v}`), '', `출처: ${source}`].join('\n')
}

/** 견적 기준 바로 다음 줄에 계산기(quoteFor)로 낸 출강 예시를 끼운다 — 숫자를 손으로 적지 않는다 */
export function withExample(rows: GlanceRow[], ex: GlanceExample): GlanceRow[] {
  const q = quoteFor({ headcount: ex.headcount, days: ex.days, hoursPerDay: ex.hoursPerDay, mode: 'onsite', cohorts: null })
  if (!q.ok) return rows
  const line = `${ex.headcount}명, 하루 ${ex.hoursPerDay}시간 출강 ${ex.days}일이면 ${won(q.total)}. 1인당 ${won(q.perPerson)}. VAT 별도.`
  return [rows[0], { k: ex.k, v: line }, ...rows.slice(1)]
}
