/**
 * 비용 페이지 (2026-12-04 SEO·GEO) — '기업 AI 교육 비용' '기업 AI 교육 견적' 검색어용.
 * 근거: 조사(2026-12-04)에서 경쟁사 대부분이 가격을 숨기고, 가격 정보가 있는 페이지가 AI 답변에 더 잘 인용됐다.
 * 숫자는 손으로 적지 않는다 — 단가·규칙은 data/pricing.ts, 금액은 lib/quote.ts(견적 계산기와 같은 코드)가 계산한다.
 */
import { CAPACITY, INSTRUCTOR_HOURLY, MIN_BILLABLE_HOURS_PER_DAY, TRAINEES_PER_EXTRA_TUTOR, TRAINEES_PER_TUTOR, BASE_CLASS_SIZE, TUTOR_HOURLY } from '../data/pricing'
import type { QuoteInput } from '../lib/quote'

const man = (n: number) => `${n / 10_000}만 원`

export const pricingCopy = {
  title: '기업 AI 교육 비용 — 시간당 단가와 인원별 견적 예시 | 네이티브캠퍼스',
  description: `기업 AI 교육 비용을 공개합니다. 강사 시간당 ${man(INSTRUCTOR_HOURLY)}, 기술 튜터 1명당 시간당 ${man(TUTOR_HOURLY)}(VAT 별도). 15명 반나절부터 80명 2일까지 인원·시간별 견적 예시와 계산 규칙을 정리했습니다.`,
  h1: '기업 AI 교육 비용, 계산식까지 공개합니다',
  eyebrow: '교육 비용',
  /** 첫 요약 — 맨 끝 예시 금액은 페이지가 계산해 붙인다 */
  answer: `네이티브캠퍼스의 기업 AI 교육 비용은 강사 시간당 ${man(INSTRUCTOR_HOURLY)}에, 인원에 따라 붙는 기술 튜터 1명당 시간당 ${man(TUTOR_HOURLY)}을 더해 정합니다(VAT 별도). 출강은 하루 최소 ${MIN_BILLABLE_HOURS_PER_DAY}시간으로 계산하고, 한 차수는 ${CAPACITY.lecture}명까지입니다.`,
  rulesTitle: '비용은 이렇게 정해집니다',
  rules: [
    { k: '강사', v: `시간당 ${man(INSTRUCTOR_HOURLY)}. 교육 시간만큼 곱합니다.` },
    {
      k: '기술 튜터',
      v: `1명당 시간당 ${man(TUTOR_HOURLY)}. 차수 인원이 ${TRAINEES_PER_TUTOR}명까지 1명, ${BASE_CLASS_SIZE}명까지 2명, 그 위로 ${TRAINEES_PER_EXTRA_TUTOR}명마다 1명씩 붙습니다. 강사가 앞에서 가르치는 동안 자리를 돌며 막힌 실습을 풉니다.`,
    },
    { k: '최소 시간', v: `출강은 하루 ${MIN_BILLABLE_HOURS_PER_DAY}시간보다 짧아도 ${MIN_BILLABLE_HOURS_PER_DAY}시간으로 셉니다. 비대면은 최소 시간이 없습니다.` },
    { k: '차수', v: `한 차수는 ${CAPACITY.lecture}명까지입니다. 그보다 많으면 같은 내용을 차수로 나눠 반복하고, 차수마다 다시 계산합니다.` },
    { k: '비대면', v: '강사만 들어가므로 강사 단가만 받습니다.' },
    { k: 'VAT', v: '모든 금액은 VAT 별도입니다.' },
  ],
  examplesTitle: '인원·시간별 견적 예시',
  examplesSub: '사이트의 견적 계산기와 같은 규칙으로 계산한 값입니다. 지방 출장비 등은 들어 있지 않습니다.',
  examples: [
    { label: '15명 · 반나절', q: { headcount: 15, days: 1, hoursPerDay: 4, mode: 'onsite', cohorts: null } },
    { label: '30명 · 2시간 특강', q: { headcount: 30, days: 1, hoursPerDay: 2, mode: 'onsite', cohorts: null } },
    { label: '30명 · 하루', q: { headcount: 30, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null } },
    { label: '50명 · 하루', q: { headcount: 50, days: 1, hoursPerDay: 8, mode: 'onsite', cohorts: null } },
    { label: '80명 · 이틀', q: { headcount: 80, days: 2, hoursPerDay: 7, mode: 'onsite', cohorts: null } },
    { label: '15명 · 비대면 반나절', q: { headcount: 15, days: 1, hoursPerDay: 4, mode: 'remote', cohorts: null } },
  ] satisfies { label: string; q: QuoteInput }[],
  /** 요약 문단 끝에 붙일 예시 — examples 중 하나 */
  answerExample: 2,
  extrasTitle: '해당할 때만 따로 붙는 것',
  extras: [
    { k: '지방 출장비', v: '수도권 밖 사업장으로 갈 때 견적서에 따로 적습니다.' },
    { k: '직무별 트랙 제작', v: '부서마다 실습 예제를 따로 만들어야 할 때 붙습니다.' },
    { k: 'AI 도구 구독', v: '귀사가 수강생 계정을 준비하지 못할 때만 실비로 받습니다.' },
  ],
  docsTitle: '품의에 필요한 것',
  docs: [
    { k: '서류', v: '견적서, 제안서, 사업자등록증, 강사 이력을 드립니다.' },
    { k: '일정', v: '문의 후 교육까지 보통 2~3주입니다.' },
    { k: '고용보험 환급', v: '환급 과정은 아닙니다.' },
  ],
  faq: [
    { q: '최소 인원이 있나요?', a: '없습니다. 비용이 인원이 아니라 시간으로 정해지기 때문입니다. 인원은 튜터 수에만 영향을 줍니다.' },
    {
      q: '인원이 적으면 1인당 비용이 비싸지나요?',
      a: '그렇습니다. 시간으로 계산하므로 인원이 적을수록 1인당 비용은 올라갑니다. 위 예시에서 같은 하루라도 인원에 따라 1인당 금액이 달라지는 것을 볼 수 있습니다.',
    },
    {
      q: '2시간 특강도 되나요?',
      a: `됩니다. 다만 출강은 하루 ${MIN_BILLABLE_HOURS_PER_DAY}시간으로 셉니다. 같은 날 리더 특강과 실무 교육을 이어 붙이면 그 시간을 함께 쓸 수 있습니다.`,
    },
    { q: '견적서 금액이 이 페이지와 달라질 수 있나요?', a: '계산 규칙은 같습니다. 일정 · 장소 · 보안 요건에 따라 조정이 필요하면 견적서에 그 이유를 적어 드립니다.' },
    { q: '고용보험 환급을 받을 수 있나요?', a: '환급 과정은 아닙니다. 대신 계산 규칙을 미리 공개해, 품의 단계에서 금액을 바로 확정할 수 있게 했습니다.' },
    { q: '지방 사업장도 같은 단가인가요?', a: '단가는 같습니다. 수도권 밖으로 갈 때만 지방 출장비를 견적서에 따로 적습니다.' },
  ],
  ctaTitle: '조건을 넣으면 바로 계산됩니다.',
  ctaSub: '인원 · 일수 · 하루 시간만 넣으면 견적이 나오고, 그 조건 그대로 문의할 수 있습니다.',
}
