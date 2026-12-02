/**
 * 과정 페이지 — 검색어별 착지 페이지. 사실은 유쳐 원본(courses/audiences.ts·pages.ts, data/curriculum.ts·content.ts, cases)과
 * 카탈로그(catalog.gen.ts)에서만, 문장은 새로 쓴다.
 */
export type Course = {
  slug: string
  kind: 'audience' | 'topic'
  /** <title> — '{검색어} — {차별점 한 줄} | native campus' */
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
  /** 함께 볼 과정 페이지 주소 (2~3) */
  related: string[]
}
