/**
 * 차수·기술 튜터 규칙 — 순수 함수. UI 의존 없음.
 * 2026-12-05 오너: 견적 금액과 단가는 사이트에 공개하지 않는다. 여기에는 인원으로 정해지는 구성(차수·튜터 수)만 남겼다.
 */
import { BASE_CLASS_SIZE, CAPACITY, COHORT_CHOICE_ABOVE, TRAINEES_PER_EXTRA_TUTOR, TRAINEES_PER_TUTOR } from '../data/pricing'

export type SessionKind = 'lecture' | 'coaching' | 'remote'

const capacityOf = (kind: SessionKind) => (kind === 'lecture' ? CAPACITY.lecture : kind === 'coaching' ? CAPACITY.coaching : CAPACITY.remote)

export function cohortsFor(kind: SessionKind, headcount: number): number {
  // 비대면 사후 코칭은 강사와 1:1 — 사람이 늘면 회차가 는다
  return Math.max(1, Math.ceil(headcount / capacityOf(kind)))
}

/** 출강 차수 구성 — 차수 수, 차수당 인원(고르게 나눔), 인원 기준 튜터 수 */
export type CohortPlan = { cohorts: number; size: number; tutors: number }

/** 차수 인원에 붙는 기술 튜터 수 — TRAINEES_PER_TUTOR명까지 1명, BASE_CLASS_SIZE명까지 2명, 그 위로 TRAINEES_PER_EXTRA_TUTOR명마다 1명 */
export const tutorsFor = (size: number) =>
  (size > TRAINEES_PER_TUTOR ? 2 : 1) + Math.ceil(Math.max(0, size - BASE_CLASS_SIZE) / TRAINEES_PER_EXTRA_TUTOR)

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

export function planWith(headcount: number, cohorts: number): CohortPlan {
  const size = Math.ceil(headcount / cohorts)
  return { cohorts, size, tutors: tutorsFor(size) }
}

/** 고객이 고른 차수, 없으면 가장 적은 차수 */
export function cohortPlan(headcount: number, cohorts: number | null): CohortPlan {
  const min = cohortsFor('lecture', headcount)
  return planWith(headcount, cohorts == null ? min : clamp(cohorts, min, headcount))
}

/** 고를 수 있는 차수 구성. COHORT_CHOICE_ABOVE명까지는 선택지가 없고, 그 위로는 가장 적은 차수부터 최대 셋 */
export function cohortOptions(headcount: number): CohortPlan[] {
  if (headcount <= COHORT_CHOICE_ABOVE) return []
  const min = cohortsFor('lecture', headcount)
  const max = Math.min(min + 2, Math.ceil(headcount / BASE_CLASS_SIZE))
  return Array.from({ length: max - min + 1 }, (_, i) => planWith(headcount, min + i))
}
