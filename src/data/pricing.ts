/**
 * 운영 규칙 — 차수 인원, 기술 튜터 수, 출강 최소 시간.
 * 2026-12-05 오너: 견적 금액과 단가는 사이트에 공개하지 않는다("견적은 홈페이지에 비공개로"). 단가·제작비·실비 숫자는 이 저장소에서 뺐다.
 * 금액은 문의를 받은 뒤 견적서로 낸다.
 */

/** 출강 1일 최소 과금 시수. 하루 2시간만 해도 강사의 그날은 묶인다. 비대면은 적용하지 않는다. */
export const MIN_BILLABLE_HOURS_PER_DAY = 4

/**
 * 튜터 수 (오너 결정 2026-11-01, 11-06) — 차수당 인원 기준으로 출강 내내 붙는다.
 * TRAINEES_PER_TUTOR명까지 1명, BASE_CLASS_SIZE명까지 2명, 그 위로 TRAINEES_PER_EXTRA_TUTOR명마다 1명.
 */
export const TRAINEES_PER_TUTOR = 15
export const BASE_CLASS_SIZE = 35
export const TRAINEES_PER_EXTRA_TUTOR = 15

/** 한 차수 기준 인원 (2026-12-06 오너: 80명은 너무 많다, 최대 40명). 2026-12-17 오너: 40명이 기준이고 조금 넘는 것은 유동적으로 받는다 → 화면에는 '40명까지'가 아니라 '40명 기준'으로 쓴다. 최소 인원은 없다(시간 기준 과금). */
export const CAPACITY = {
  lecture: 40,
  coaching: 40,
  /** 비대면 사후 코칭 한 회차 — 강사 혼자 원격 1:1이라 사람 수에 비례한다 */
  remote: 15,
} as const

