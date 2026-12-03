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
  plans: { name: string; detail: string }[]
  /** 운영 사례 — 사례 페이지가 있으면 href. 대기업만 실명, 과정명 금지 */
  cases: { company: string; text: string; href?: string }[]
  faq: { q: string; a: string }[]
  /** 한눈에 — 기간·대상·인원·방식 (원본 과정표 줄) */
  facts?: { label: string; value: string }[]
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
