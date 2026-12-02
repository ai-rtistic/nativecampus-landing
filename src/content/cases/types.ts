/**
 * 고객 사례 — 사실·숫자는 유쳐 src/cases/cases.ts + stories/<slug>.ts 원본에서만 가져오고, 문장은 새로 쓴다.
 * 고객사 표기: 대기업만 실명 · 과정명·수강생 이름 금지 · partner(파트너 경유)와 restricted(제한 고객)는 만든 것을 과제 유형만,
 * restricted는 교육 장소를 쓰지 않는다.
 */
export type CaseSection = {
  h: string
  p: string[]
  list?: string[]
  /** 참가자 보고서 원문 인용 — 이름 없이 역할만 */
  quote?: { text: string; who: string }
}

export type Case = {
  slug: string
  company: string
  industry: string
  partner: boolean
  restricted: boolean
  /** <title> — '{회사} AI 교육 사례 — {결과 한 줄} | native campus' */
  title: string
  /** meta description, 80~160자 */
  description: string
  /** 화면 제목 — 회사 + 결과 */
  h1: string
  /** 첫 문단 2~3문장 — 검색 스니펫·AI 답변이 인용한다 */
  lede: string
  tags: string[]
  facts: { who: string; when: string; size: string; format: string }
  /** 원본에 적힌 숫자만, 0~3개 */
  numbers: { n: string; label: string }[]
  sections: CaseSection[]
  /** 만든 것 — partner·restricted면 text 없이 유형 이름만 */
  made: { name: string; text?: string }[]
  next?: string
  faq: { q: string; a: string }[]
  /** 이 사이트의 과정 페이지 주소 */
  courses: string[]
  /** 관련 사례 slug 3개 */
  related: string[]
  /** 랜딩·목록 카드 */
  card: { line: string; stat: { n: string; label: string } }
}
