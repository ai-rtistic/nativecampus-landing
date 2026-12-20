/**
 * 비용 페이지 (2026-12-04 SEO·GEO) — '기업 AI 교육 비용' '기업 AI 교육 견적' 검색어용.
 * 2026-12-05 오너: 견적 금액과 단가는 사이트에 공개하지 않는다("견적은 홈페이지에 비공개로"). 이 페이지는 비용이 무엇으로 정해지는지만 설명하고
 * 금액은 문의 뒤 견적서로 낸다. 숫자는 손으로 적지 않는다 — 운영 규칙은 data/pricing.ts, 튜터 수·계산 시간은 lib/quote.ts가 낸다.
 */
import { CAPACITY, MIN_BILLABLE_HOURS_PER_DAY, TRAINEES_PER_TUTOR, BASE_CLASS_SIZE } from '../data/pricing'
import { tutorsFor } from '../lib/cohorts'
import type { QuoteInput } from '../lib/quote'

export const dayExample = { headcount: 30, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null } satisfies QuoteInput

export const pricingCopy = {
  title: '기업 AI 교육 비용 — 30명 하루 출강 견적 예시와 요청서 | 네이티브캠퍼스',
  description: '기업 AI 교육 비용은 교육 시간, 인원에 따라 붙는 기술 튜터 수, 출강 여부로 정해집니다. 30명 하루 출강 예시와 추가 비용 항목을 보고 견적 요청문을 복사해 쓰세요. 금액은 문의 후 견적서로 드립니다.',
  h1: '기업 AI 교육 비용은 이렇게 정해집니다',
  eyebrow: '교육 비용',
  answer: `네이티브캠퍼스의 기업 AI 교육 비용은 교육 시간, 인원에 따라 붙는 기술 튜터 수, 출강인지 비대면인지로 정해집니다. 출강은 하루 최소 ${MIN_BILLABLE_HOURS_PER_DAY}시간으로 계산하고 한 차수는 ${CAPACITY.lecture}명을 기준으로 합니다. 금액은 조건을 알려 주시면 견적서로 드립니다.`,
  rulesTitle: '비용을 정하는 것',
  rules: [
    { k: '교육 시간', v: '강사가 가르치는 시간이 기준입니다. 교육 시간이 길수록 비용이 늘어납니다.' },
    {
      k: '기술 튜터',
      v: `차수 인원이 ${TRAINEES_PER_TUTOR}명까지 1명, ${BASE_CLASS_SIZE}명까지 2명, ${CAPACITY.lecture}명까지 ${tutorsFor(CAPACITY.lecture)}명이 붙습니다. 강사가 앞에서 가르치는 동안 자리를 돌며 막힌 실습을 풉니다.`,
    },
    { k: '최소 시간', v: `출강은 하루 ${MIN_BILLABLE_HOURS_PER_DAY}시간보다 짧아도 ${MIN_BILLABLE_HOURS_PER_DAY}시간으로 셉니다. 비대면은 최소 시간이 없습니다.` },
    { k: '차수', v: `한 차수는 ${CAPACITY.lecture}명이 기준입니다. 조금 넘으면 한 차수로 맞출 수 있고 많이 넘으면 차수를 나눕니다. 인원을 적어 문의해 주세요.` },
    { k: '비대면', v: '강사만 들어가므로 기술 튜터가 붙지 않습니다.' },
  ],
  examplesTitle: '인원·시간별 구성 예시',
  examplesSub: '조건마다 붙는 기술 튜터 수와 계산에 쓰는 시간입니다. 금액은 이 조건으로 견적서에 적어 드립니다.',
  examples: [
    { label: '15명 · 반나절', q: { headcount: 15, days: 1, hoursPerDay: 4, mode: 'onsite', cohorts: null } },
    { label: '30명 · 2시간 특강', q: { headcount: 30, days: 1, hoursPerDay: 2, mode: 'onsite', cohorts: null } },
    { label: '30명 · 하루', q: dayExample },
    { label: '40명 · 하루', q: { headcount: 40, days: 1, hoursPerDay: 8, mode: 'onsite', cohorts: null } },
    { label: '40명 · 이틀', q: { headcount: 40, days: 2, hoursPerDay: 7, mode: 'onsite', cohorts: null } },
    { label: '15명 · 비대면 반나절', q: { headcount: 15, days: 1, hoursPerDay: 4, mode: 'remote', cohorts: null } },
  ] satisfies { label: string; q: QuoteInput }[],
  extrasTitle: '해당할 때만 따로 붙는 것',
  extras: [
    { k: '지방 출장비', v: '수도권 밖 사업장으로 갈 때 견적서에 따로 적습니다.' },
    { k: '직무별 트랙 제작', v: '부서마다 실습 예제를 따로 만들어야 할 때 붙습니다.' },
    { k: '교육용 AI 계정', v: 'AI 도구 계정은 귀사가 준비하는 것이 기본입니다. 준비가 어려워 저희 교육용 계정을 교육 기간 동안 쓰실 때만 비용이 추가됩니다.' },
  ],
  docsTitle: '품의에 필요한 것',
  docs: [
    { k: '서류', v: '품의 때는 견적서, 제안서, 사업자등록증, 강사 이력을 드립니다. 교육이 끝나면 결과 보고서와 세금계산서를 드립니다.' },
    { k: '일정', v: '문의 후 교육까지 보통 2~3주입니다.' },
    { k: '고용보험 환급', v: '환급 과정은 아닙니다.' },
  ],
  faq: [
    { q: '최소 인원이 있나요?', a: '없습니다. 비용이 인원이 아니라 시간으로 정해지기 때문입니다. 인원에 따라 달라지는 건 튜터 수뿐입니다.' },
    {
      q: '인원이 적으면 1인당 비용이 비싸지나요?',
      a: '그렇습니다. 시간으로 계산하므로 인원이 적을수록 1인당 비용은 올라갑니다.',
    },
    {
      q: '2시간 특강도 되나요?',
      a: `됩니다. 다만 출강은 하루 ${MIN_BILLABLE_HOURS_PER_DAY}시간으로 셉니다. 같은 날 리더 특강과 실무 교육을 이어 붙이면 그 시간을 함께 쓸 수 있습니다.`,
    },
    {
      q: '금액은 어떻게 받나요?',
      a: '문의 양식에 인원 · 일수 · 하루 시간과 희망 날짜를 적어 주시면 그 조건으로 견적서를 보내 드립니다. 일정 · 장소 · 보안 요건에 따라 조정이 필요하면 견적서에 그 이유를 적습니다.',
    },
    { q: '고용보험 환급을 받을 수 있나요?', a: '환급 과정은 아닙니다.' },
    { q: '지방 사업장도 같은 단가인가요?', a: '단가는 같습니다. 수도권 밖으로 갈 때만 지방 출장비를 견적서에 따로 적습니다.' },
  ],
  ctaTitle: '조건을 알려 주시면 견적서를 드립니다.',
  ctaSub: '인원 · 일수 · 하루 시간과 희망 날짜를 고르고 그 조건 그대로 문의하세요.',
}
