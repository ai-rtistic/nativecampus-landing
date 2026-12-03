/**
 * 견적 계산 — 순수 함수. UI 의존 없음.
 * 설계 문서 §6-2의 산식을 그대로 옮겼고, §6-5 검산 표가 테스트 케이스다.
 * 2026-09-22 변경: 비대면 코칭은 회당 정액이 아니라 시간 단가(최소 과금 없음), 제작비는 직무 트랙만, 교재 인쇄 삭제.
 * 2026-11-01 변경: 35명까지 기본 구성, 60명까지 한 차수(15명마다 진행 인력 +1), 넘으면 차수를 나누고 반복 차수는 누진 할인.
 * 2026-11-06 변경: 시수 구간·차수 할인을 없애고 고정 단가로. 출강은 차수와 상관없이 시간당 강사비 + 튜터 수 × 튜터비.
 *   한 차수는 80명까지, 60명을 넘으면 한 번에 진행할지 차수를 나눌지 고객이 고른다.
 */
import {
  BASE_CLASS_SIZE,
  BUILD_FEES,
  CAPACITY,
  COHORT_CHOICE_ABOVE,
  EXPENSES,
  INSTRUCTOR_HOURLY,
  MIN_BILLABLE_HOURS_PER_DAY,
  TRAINEES_PER_EXTRA_TUTOR,
  TRAINEES_PER_TUTOR,
  TUTOR_HOURLY,
} from '../data/pricing'

export type SessionKind = 'lecture' | 'coaching' | 'remote'

/** 한 덩어리의 일정. 차수 분리 전 기준이며, 인원에 따라 cohorts가 곱해진다. */
export type SessionPlan = {
  id: string
  label: string
  kind: SessionKind
  hoursPerDay: number
  /** 회차 (차수 분리 전) */
  dayCount: number
  /** 마지막 날만 짧을 때 그날 시간 (모듈 합계가 하루 시간으로 나누어떨어지지 않을 때, spec 2026-10-30 §3). 없으면 hoursPerDay */
  lastDayHours?: number
}

export type BuildOptions = { jobTracks: number }
export type ExpenseOptions = { travelDays: number; aiSubscription: boolean }

export type EstimateInput = {
  sessions: SessionPlan[]
  headcount: number
  /** 인원 기준 튜터 위로 더 붙이는 인원. null이면 0 */
  extraTutors: number | null
  /** 고객이 고른 출강 차수. 없으면 가장 적은 차수 */
  cohorts?: number | null
  build: BuildOptions
  expenses: ExpenseOptions
}

export type SessionBreakdown = SessionPlan & {
  cohorts: number
  /** 차수 반영 실제 출강일 (비대면은 0) */
  days: number
  actualHours: number
  billableHours: number
  minCharged: boolean
}

/**
 * 교육 진행비의 시간 단가 한 줄 — 출강, 비대면 코칭.
 * hours는 한 번 치의 시수, runs는 차수 수, tutors는 한 번에 붙는 튜터 수.
 */
export type RateLine = { key: 'onsite' | 'remote'; hours: number; runs: number; tutors: number; rate: number; amount: number }

/** amount가 null이면 금액 대신 detail을 보여준다("실비 별도"). */
export type EstimateLine = { key: string; label: string; detail: string; amount: number | null }

export type EstimateResult = {
  sessions: SessionBreakdown[]
  /** 교육 진행비의 단가 내역 */
  rates: RateLine[]
  /** 출강 차수 (출강 세션이 없으면 0) */
  cohorts: number
  /** 차수 구성 — 차수당 인원·인원 기준 튜터 수 */
  plan: CohortPlan
  /** 출강에 실제로 붙는 튜터 수 (인원 기준 + 직접 더한 인원) */
  tutors: number
  onsiteDays: number
  actualHours: number
  billableHours: number
  averageHourlyRate: number
  lines: EstimateLine[]
  operationTotal: number
  buildTotal: number
  expenseTotal: number
  total: number
  compactionHint: { suggestedHoursPerDay: number; saving: number } | null
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

const capacityOf = (kind: SessionKind) => (kind === 'lecture' ? CAPACITY.lecture : kind === 'coaching' ? CAPACITY.coaching : CAPACITY.remote)

export function cohortsFor(kind: SessionKind, headcount: number): number {
  // 비대면 사후 코칭은 강사와 1:1 — 사람이 늘면 회차가 는다 (2026-10-13 QA: 15명이든 60명이든 같은 값이던 것)
  return Math.max(1, Math.ceil(headcount / capacityOf(kind)))
}

/** 출강 차수 구성 — 차수 수, 차수당 인원(고르게 나눔), 인원 기준 튜터 수 */
export type CohortPlan = { cohorts: number; size: number; tutors: number }

/** 차수 인원에 붙는 기술 튜터 수 — TRAINEES_PER_TUTOR명까지 1명, BASE_CLASS_SIZE명까지 2명, 그 위로 TRAINEES_PER_EXTRA_TUTOR명마다 1명 */
export const tutorsFor = (size: number) =>
  (size > TRAINEES_PER_TUTOR ? 2 : 1) + Math.ceil(Math.max(0, size - BASE_CLASS_SIZE) / TRAINEES_PER_EXTRA_TUTOR)

function planWith(headcount: number, cohorts: number): CohortPlan {
  const size = Math.ceil(headcount / cohorts)
  return { cohorts, size, tutors: tutorsFor(size) }
}

/** 고객이 고른 차수, 없으면 가장 적은 차수 — 1~300명에서 차수가 적을수록 싸다 */
export function cohortPlan(input: Pick<EstimateInput, 'sessions' | 'headcount' | 'cohorts'>): CohortPlan {
  const min = cohortsFor('lecture', input.headcount)
  if (input.cohorts == null || !input.sessions.some((s) => s.kind !== 'remote')) return planWith(input.headcount, min)
  return planWith(input.headcount, clamp(input.cohorts, min, input.headcount))
}

/** 고를 수 있는 차수 구성. COHORT_CHOICE_ABOVE명까지는 선택지가 없고, 그 위로는 가장 적은 차수부터 최대 셋 */
export function cohortOptions(headcount: number): CohortPlan[] {
  if (headcount <= COHORT_CHOICE_ABOVE) return []
  const min = cohortsFor('lecture', headcount)
  const max = Math.min(min + 2, Math.ceil(headcount / BASE_CLASS_SIZE))
  return Array.from({ length: max - min + 1 }, (_, i) => planWith(headcount, min + i))
}

/** 출강 한 차수의 시간당 단가 */
export const cohortHourlyRate = (plan: CohortPlan) => INSTRUCTOR_HOURLY + plan.tutors * TUTOR_HOURLY

function breakdownFor(session: SessionPlan, headcount: number, plan: CohortPlan): SessionBreakdown {
  const cohorts = session.kind === 'remote' ? cohortsFor('remote', headcount) : plan.cohorts
  if (session.kind === 'remote') {
    // 비대면: 이동·대기가 없으니 출강일도 최소 과금도 없다. 시간만 센다 (15명마다 회차가 는다).
    const hours = session.dayCount * cohorts * session.hoursPerDay
    return { ...session, cohorts, days: 0, actualHours: hours, billableHours: hours, minCharged: false }
  }
  const days = session.dayCount * cohorts
  // 마지막 날이 짧아도 출강 1일 최소 과금은 그날에도 걸린다
  const last = session.dayCount > 0 ? (session.lastDayHours ?? session.hoursPerDay) : 0
  const full = Math.max(0, session.dayCount - 1)
  const actualHours = cohorts * (full * session.hoursPerDay + last)
  const billableHours = cohorts * (full * Math.max(session.hoursPerDay, MIN_BILLABLE_HOURS_PER_DAY) + (last > 0 ? Math.max(last, MIN_BILLABLE_HOURS_PER_DAY) : 0))
  return { ...session, cohorts, days, actualHours, billableHours, minCharged: billableHours > actualHours }
}

function totals(input: EstimateInput, plan: CohortPlan) {
  const breakdowns = input.sessions.map((s) => breakdownFor(s, input.headcount, plan))
  const onsiteDays = breakdowns.reduce((n, s) => n + s.days, 0)
  const actualHours = breakdowns.reduce((n, s) => n + s.actualHours, 0)
  const billableHours = breakdowns.reduce((n, s) => n + s.billableHours, 0)
  const onsite = breakdowns.filter((s) => s.kind !== 'remote')
  const remoteHours = billableHours - onsite.reduce((n, s) => n + s.billableHours, 0)
  const cohorts = onsite.length > 0 ? Math.max(...onsite.map((s) => s.cohorts)) : 0
  const cohortHours = onsite.reduce((n, s) => n + s.billableHours / s.cohorts, 0)
  const tutors = plan.tutors + (input.extraTutors ?? 0)
  const rateLine = (key: RateLine['key'], hours: number, runs: number, lineTutors: number): RateLine => {
    const rate = cohortHourlyRate({ cohorts: runs, size: 0, tutors: lineTutors })
    return { key, hours, runs, tutors: lineTutors, rate, amount: hours * runs * rate }
  }
  const rates = [
    ...(cohorts > 0 ? [rateLine('onsite', cohortHours, cohorts, tutors)] : []),
    ...(remoteHours > 0 ? [rateLine('remote', remoteHours, 1, 0)] : []),
  ]
  const operationTotal = rates.reduce((n, r) => n + r.amount, 0)
  const buildTotal = input.build.jobTracks * BUILD_FEES.jobTrack
  const expenseTotal = input.expenses.travelDays * EXPENSES.travelPerDay
  return { breakdowns, onsiteDays, actualHours, billableHours, remoteHours, cohorts, rates, tutors, buildTotal, expenseTotal, operationTotal, total: operationTotal + buildTotal + expenseTotal }
}

export function estimate(input: EstimateInput): EstimateResult {
  const plan = cohortPlan(input)
  const t = totals(input, plan)
  const remoteHours = t.remoteHours
  const onsiteBillable = t.billableHours - remoteHours

  const lines: EstimateLine[] = []
  if (t.operationTotal > 0) {
    const parts = [
      onsiteBillable > 0
        ? onsiteBillable > t.actualHours - remoteHours
          ? `출강 ${onsiteBillable}H 과금 (실 ${t.actualHours - remoteHours}H · ${t.onsiteDays}일 × 최소 ${MIN_BILLABLE_HOURS_PER_DAY}H)`
          : `출강 ${onsiteBillable}H · ${t.onsiteDays}일${t.cohorts > 1 ? ` · ${t.cohorts}차수` : ''}`
        : null,
      remoteHours > 0 ? `비대면 ${remoteHours}H` : null,
    ].filter(Boolean)
    lines.push({ key: 'hours', label: '교육 진행비', detail: parts.join(' + '), amount: t.operationTotal })
  }
  if (input.build.jobTracks > 0) {
    lines.push({ key: 'jobTrack', label: '직무별 트랙 분리', detail: `${input.build.jobTracks}개 트랙`, amount: t.buildTotal })
  }
  if (input.expenses.travelDays > 0) {
    lines.push({ key: 'travel', label: '지방 출장', detail: `${input.expenses.travelDays}일`, amount: t.expenseTotal })
  }
  if (input.expenses.aiSubscription) {
    lines.push({
      key: 'ai',
      label: 'AI 도구 구독',
      detail: '기업 계정 미준비 시 · 인원·기간 기준 실비',
      amount: null,
    })
  }

  const { operationTotal, total } = t

  return {
    sessions: t.breakdowns,
    rates: t.rates,
    cohorts: t.cohorts,
    plan,
    tutors: t.tutors,
    onsiteDays: t.onsiteDays,
    actualHours: t.actualHours,
    billableHours: t.billableHours,
    averageHourlyRate: t.actualHours > 0 ? total / t.actualHours : 0,
    lines,
    operationTotal,
    buildTotal: t.buildTotal,
    expenseTotal: t.expenseTotal,
    total,
    compactionHint: compactionHint(input, total),
  }
}

/** 최소 과금이 걸린 구성에서, 같은 총 시수를 하루 6시간으로 묶으면 얼마를 아끼는지. */
function compactionHint(input: EstimateInput, currentTotal: number) {
  const hasMinCharge = input.sessions.some((s) => s.kind !== 'remote' && s.hoursPerDay < MIN_BILLABLE_HOURS_PER_DAY)
  if (!hasMinCharge) return null
  const suggestedHoursPerDay = 6
  const compacted: SessionPlan[] = input.sessions.map((s) => {
    if (s.kind === 'remote' || s.hoursPerDay >= MIN_BILLABLE_HOURS_PER_DAY) return s
    const totalHours = s.hoursPerDay * s.dayCount
    return { ...s, hoursPerDay: suggestedHoursPerDay, dayCount: Math.max(1, Math.ceil(totalHours / suggestedHoursPerDay)) }
  })
  const next = { ...input, sessions: compacted }
  const saving = currentTotal - totals(next, cohortPlan(next)).total
  return saving > 0 ? { suggestedHoursPerDay, saving } : null
}

export const won = (n: number) => `${Math.round(n).toLocaleString('ko-KR')}원`
export const manwon = (n: number) => `${Math.round(n / 10_000).toLocaleString('ko-KR')}만원`
export { clamp }
