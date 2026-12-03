/**
 * 페이지 수정일 — 프리렌더가 git 기록에서 읽어(scripts/prerender.mjs) 서버 렌더 전에 넣고, 머리에
 * <meta property="article:modified_time">로도 적는다. 브라우저는 그 meta를 읽어 같은 값으로 hydrate한다(서버·브라우저 글자가 같게).
 * 화면에 보이는 '최종 업데이트' 날짜 — 조사(2026-12-04)에서 날짜가 보이는 최신 페이지가 AI 답변에 더 잘 인용됐다.
 */
import type { PageDates } from './ld'

let current: PageDates = {}

export const setPageDates = (d: PageDates | undefined) => {
  current = d ?? {}
}
export const pageDates = () => current

/** 브라우저에서 — 프리렌더가 적은 meta에서 읽는다 */
export function readPageDatesFromHead() {
  if (typeof document === 'undefined') return
  const modified = document.querySelector('meta[property="article:modified_time"]')?.getAttribute('content') ?? undefined
  setPageDates(modified ? { modified } : {})
}

/** '2026-12-04T00:30:00+09:00' → '2026년 12월 4일' — 시간대·로캘에 따라 바뀌지 않게 글자에서 바로 자른다 */
export function koreanDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return `${y}년 ${m}월 ${d}일`
}
