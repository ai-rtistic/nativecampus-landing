/**
 * 교육 조건 — 기본 4칸(인원·일수·하루 시간·출강/비대면)만 받는다 (2026-12-02 오너).
 * 2026-12-05 오너: 금액은 사이트에 내지 않는다. 조건으로 정해지는 구성(차수·튜터 수·계산에 쓰는 시간)만 돌려주고,
 * 문의에 그 조건을 그대로 실어 보낸다. 금액은 견적서로 낸다.
 */
import { MIN_BILLABLE_HOURS_PER_DAY } from '../data/pricing'
import { cohortOptions, cohortPlan, cohortsFor } from './cohorts'

export type QuoteInput = { headcount: number; days: number; hoursPerDay: number; mode: 'onsite' | 'remote'; cohorts: number | null }

export type Quote =
  | {
      ok: true
      tutors: number
      cohorts: number
      /** 한 차수에서 계산에 쓰는 시간 — 출강은 하루 최소 시간을 채운다 */
      billableHours: number
      minCharged: boolean
      cohortChoices: { cohorts: number; size: number }[]
    }
  | { ok: false; reason: 'empty' | 'range' }

export const LIMITS = { headcount: 1000, days: 20, hoursPerDay: 8 } as const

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

  const onsite = q.mode === 'onsite'
  const plan = cohortPlan(q.headcount, q.cohorts)
  const perDay = onsite ? Math.max(q.hoursPerDay, MIN_BILLABLE_HOURS_PER_DAY) : q.hoursPerDay
  return {
    ok: true,
    tutors: onsite ? plan.tutors : 0,
    cohorts: onsite ? plan.cohorts : cohortsFor('remote', q.headcount),
    billableHours: perDay * q.days,
    minCharged: perDay > q.hoursPerDay,
    cohortChoices: onsite ? cohortOptions(q.headcount).map((p) => ({ cohorts: p.cohorts, size: p.size })) : [],
  }
}
