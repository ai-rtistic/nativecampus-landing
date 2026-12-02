/**
 * 랜딩 견적 — 기본 4칸(인원·일수·하루 시간·출강/비대면)만 받는다 (2026-12-02 오너).
 * 출장비·직무 트랙 제작비·AI 구독 실비는 화면에 '해당 시 별도'로만 적고 여기서는 0으로 둔다.
 * 계산 규칙은 유쳐에서 옮긴 estimate.ts(pricing.ts) 그대로.
 */
import { cohortOptions, cohortsFor, estimate, type EstimateInput } from './estimate'

export type QuoteInput = { headcount: number; days: number; hoursPerDay: number; mode: 'onsite' | 'remote'; cohorts: number | null }

export type Quote =
  | {
      ok: true
      /** VAT 별도 */
      total: number
      withVat: number
      /** VAT 별도 합계 ÷ 인원, 원 단위 반올림 — 품의서의 1인당 교육비 */
      perPerson: number
      tutors: number
      cohorts: number
      billableHours: number
      minCharged: boolean
      cohortChoices: { cohorts: number; size: number; total: number }[]
    }
  | { ok: false; reason: 'empty' | 'range' }

export const LIMITS = { headcount: 1000, days: 20, hoursPerDay: 8 } as const

const inputFor = (q: QuoteInput, cohorts: number | null): EstimateInput => ({
  sessions: [{ id: 'quote', label: '교육', kind: q.mode === 'onsite' ? 'lecture' : 'remote', hoursPerDay: q.hoursPerDay, dayCount: q.days }],
  headcount: q.headcount,
  extraTutors: null,
  cohorts,
  build: { jobTracks: 0 },
  expenses: { travelDays: 0, aiSubscription: false },
})

export function quoteFor(q: QuoteInput): Quote {
  const values = [q.headcount, q.days, q.hoursPerDay]
  if (values.some((v) => !Number.isFinite(v) || v <= 0)) return { ok: false, reason: 'empty' }
  if (
    !values.every(Number.isInteger) ||
    q.headcount > LIMITS.headcount ||
    q.days > LIMITS.days ||
    q.hoursPerDay > LIMITS.hoursPerDay
  )
    return { ok: false, reason: 'range' }

  const r = estimate(inputFor(q, q.cohorts))
  const onsite = q.mode === 'onsite'
  const cohortChoices = onsite
    ? cohortOptions(q.headcount).map((p) => ({ cohorts: p.cohorts, size: p.size, total: estimate(inputFor(q, p.cohorts)).total }))
    : []
  return {
    ok: true,
    total: r.total,
    withVat: Math.round(r.total * 1.1),
    perPerson: Math.round(r.total / q.headcount),
    tutors: onsite ? r.tutors : 0,
    cohorts: onsite ? r.cohorts : cohortsFor('remote', q.headcount),
    billableHours: r.billableHours,
    minCharged: r.billableHours > r.actualHours,
    cohortChoices,
  }
}
