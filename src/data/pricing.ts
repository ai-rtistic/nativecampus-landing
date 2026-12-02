/**
 * 견적 단가·규칙 — 설계 문서 §6 + 오너 확정 2026-09-22 (얼라인 질문 Q3·Q6).
 *
 * 숫자는 전부 여기 모아둔다. 단가 조정은 이 파일 한 줄 수정으로 끝나야 하고,
 * 계산 로직(src/lib/estimate.ts)은 값을 알지 못한 채 규칙만 실행한다.
 */

/**
 * 시간당 단가 (오너 결정 2026-11-06) — 강사비 + 기술 튜터 1명당 튜터비. 담당자가 손으로 검산할 수 있게 고정하고, 시수 구간·차수 할인은 없앴다.
 * 비대면 코칭은 강사 혼자라 강사비만 받는다.
 */
export const INSTRUCTOR_HOURLY = 300_000
export const TUTOR_HOURLY = 100_000

/** 출강 1일 최소 과금 시수. 하루 2시간만 해도 강사의 그날은 묶인다. 비대면은 적용하지 않는다. */
export const MIN_BILLABLE_HOURS_PER_DAY = 4

/**
 * 튜터 수 (오너 결정 2026-11-01, 11-06) — 차수당 인원 기준으로 출강 내내 붙는다.
 * TRAINEES_PER_TUTOR명까지 1명, BASE_CLASS_SIZE명까지 2명, 그 위로 TRAINEES_PER_EXTRA_TUTOR명마다 1명.
 */
export const TRAINEES_PER_TUTOR = 15
export const BASE_CLASS_SIZE = 35
export const TRAINEES_PER_EXTRA_TUTOR = 15

/** 한 차수 최대 인원 (오너 결정 2026-11-06). 넘으면 차수가 갈라진다. 최소 인원은 없다(시간 기준 과금). */
export const CAPACITY = {
  lecture: 80,
  coaching: 80,
  /** 비대면 사후 코칭 한 회차 — 강사 혼자 원격 1:1이라 사람 수에 비례한다 */
  remote: 15,
} as const

/** 이 인원을 넘으면 한 번에 진행할지 차수를 나눌지 고객이 고른다 (오너 결정 2026-11-06) */
export const COHORT_CHOICE_ABOVE = 60

/** 제작비 (일회성). 직무별 트랙 분리만 남김 — 실습자료 제작·신규 모듈 항목은 오너 지시로 제거. */
export const BUILD_FEES = {
  jobTrack: 1_500_000,
} as const

/** 실비. AI 도구 구독은 기업이 계정을 준비하지 못할 때만 실비로 별도 청구(금액은 인원·기간에 따라 산정). */
export const EXPENSES = {
  travelPerDay: 300_000,
} as const
