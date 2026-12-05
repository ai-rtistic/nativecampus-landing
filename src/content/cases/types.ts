/**
 * 고객 사례 — 사실·숫자는 유쳐 src/cases/cases.ts + stories/<slug>.ts 원본에서만 가져오고, 문장은 새로 쓴다.
 * 고객사 표기: 대기업만 실명 · 과정명·수강생 이름 금지 · partner(파트너 경유)와 restricted(제한 고객)는 만든 것을 과제 유형만,
 * restricted는 교육 장소를 쓰지 않는다.
 */
/**
 * 본문 사이에 끼우는 도표 — 숫자는 원본(유쳐 stories/<slug>.ts)에 적힌 것만. 사진은 AI로 재구성한 이미지라고 캡션에 밝힌다.
 * gantt: 실제 날짜 흐름 · schedule: 하루 시간 배분 · process: 전후 작업 순서 · bars: 전후 시간 · groups: 결과물 지도
 */
export type Figure =
  | { fig: 'gantt'; title: string; from: string; to: string; rows: { label: string; marks: { from: string; to?: string; at: string; kind?: 'online' | 'offline' | 'prep' }[] }[]; caption: string }
  | { fig: 'schedule'; title: string; days: { day: string; blocks: { label: string; min?: number; kind: 'learn' | 'build' | 'show' }[] }[]; caption: string }
  /** 머리표 기본은 '전 · 손으로' / '후 · {by}'. 아직 목표인 흐름은 after.label을 '목표'로 */
  | {
      fig: 'process'
      title: string
      before: { steps: string[]; time?: string; label?: string; by?: string }
      after: { by: string; input?: string; steps: string[]; output?: string; time?: string; label?: string }
      caption: string
    }
  | { fig: 'bars'; title: string; rows: { label: string; before: number; after: number; beforeText: string; afterText: string }[]; caption: string }
  /** 항목 끝의 '(2건)'은 2건으로 센다. 대표 유형만 추린 지도처럼 합계가 제목의 건수와 다르면 noTotal */
  | { fig: 'groups'; title: string; groups: { name: string; items: string[] }[]; caption: string; noTotal?: boolean }
  | { fig: 'photo'; src: string; alt: string; caption: string; w: number; h: number }
  /** 크게 띄우는 인용 — 참가자 보고서 원문, 이름 없이 역할만 */
  | { fig: 'pull'; text: string; who: string }

export type CaseSection = {
  h: string
  /** 문단과 도표를 읽는 순서대로 */
  p: (string | Figure)[]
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
  /** <title> — '{회사} AI 교육 사례 — {결과 한 줄} | 네이티브캠퍼스' */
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
  /** 제목 아래 큰 사진 — AI로 재구성한 이미지면 캡션에 밝힌다 */
  hero?: { src: string; alt: string; caption: string; w: number; h: number }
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
