/**
 * 과정 페이지 — 검색어별 착지 페이지. 사실은 유쳐 원본(courses/audiences.ts·pages.ts, data/curriculum.ts·content.ts, cases)과
 * 카탈로그(catalog.gen.ts)에서만, 문장은 새로 쓴다.
 */
export type Course = {
  slug: string
  /** industry·region: 2026-12-04 업종·지역 착지 페이지. 지역은 실제 출강 기록이 있는 권역만 (도시 이름만 바꾼 페이지 금지) */
  kind: 'audience' | 'topic' | 'industry' | 'region'
  /** <title> — '{검색어} — {차별점 한 줄} | 네이티브캠퍼스' */
  title: string
  /** meta description 80~160자 */
  description: string
  h1: string
  /** 제목 위 작은 줄 — 어떤 검색어로 온 사람에게 맞는 페이지인지 */
  kicker: string
  /** 첫 문단 2~3문장 — 검색 스니펫·AI 답변이 인용 */
  answer: string
  /** 이런 고민에 맞습니다 (3~4) */
  fits: string[]
  /** 카탈로그 모듈 id — 주로 넣는 순서대로 (4~8) */
  moduleIds: string[]
  /** 구성 예시 (2~3) */
  /** 하루 시간표 위에서 기간별 구성을 비교할 때 사용 */
  plansTitle?: string
  plans: { name: string; detail: string }[]
  /** 운영 사례 — 사례 페이지가 있으면 href. 대기업만 실명, 과정명 금지 */
  cases: { company: string; text: string; href?: string }[]
  faq: { q: string; a: string }[]
  /** 한눈에 — 기간·대상·인원·방식 (원본 과정표 줄) */
  facts?: { label: string; value: string }[]
  /** 직무별 실습 예시 — 전부 구성 예시다(운영 실적 아님). 카탈로그 모듈에 있는 실습만, 가상 데이터·공개 자료로 (2026-12-19 금융권 보강) */
  /** head — 첫 두 칸의 이름을 바꿀 때 (신입사원은 '직무' 대신 '첫 달 업무') */
  roles?: { title: string; note: string; head?: [string, string]; rows: { role: string; now: string; practice: string; output: string }[] }
  /** 실제로 만든 결과물의 전후 — 링크한 사례 페이지에 있는 값만, 기준을 note에 적는다 (2026-12-19 제조업 보강) */
  results?: { title: string; note: string; rows: { company: string; task: string; before: string; after: string; href: string }[] }
  /** 회사가 쓰는 AI 도구별 실습 — 운영 기록은 사례 페이지에 있는 것만 (2026-12-31 바이브코딩) */
  tools?: { title: string; note: string; rows: { ask: string; why: string; href?: string }[] }
  /** 교육 전에 확인하는 것 · 먼저 정하는 것 */
  prep?: { title: string; note: string; rows: { ask: string; why: string }[] }
  /** 과제를 데이터 사정으로 나눈 실제 기록 — 사례 페이지에 있는 숫자만 */
  dataCheck?: { title: string; note: string; rows: { label: string; n: number; todo: string }[]; source: string; href: string }
  /** 문의 전에 혼자 해 볼 수 있는 공개 실습 글 (2026-12-22 바이브코딩) */
  tryout?: { title: string; text: string; links: { label: string; href: string }[] }
  /** 업종 규정과 실습 — 공식 문서로 확인한 것만, 확인한 날과 원문 링크를 같이 적는다 */
  rules?: { title: string; note: string; rows: { rule: string; practice: string }[]; source: string; href: string }
  /** 하루 시간표 예시 — learn 칸은 과정표 모듈(시간이 과정표와 같다), team은 팀 과제 */
  day?: { title: string; note: string; blocks: { module?: string; label?: string; hours: number; kind: 'learn' | 'team'; text?: string }[] }
  /** 며칠 더 하면 붙는 모듈과 그 예 */
  /** end: 마지막 칸 — 원본 구성에 발표가 있을 때만 */
  extend?: { title: string; note: string; moduleIds: string[]; end?: { tag: string; title: string; text: string }; example?: { text: string; href?: string } }
  /** 기본 구성 한 번의 시간 — 시간표(day)가 없는 과정만. 구조화 데이터 courseWorkload에 쓴다 (2026-12-04) */
  hours?: number
  /** 함께 볼 과정 페이지 주소 (2~3) */
  related: string[]
}
