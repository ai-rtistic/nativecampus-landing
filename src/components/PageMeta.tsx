import { pageDates, koreanDate } from '../lib/pageDates'

/** 최종 업데이트 날짜 — 프리렌더가 날짜를 넣은 페이지에서만 보인다 */
export function Updated({ className = '' }: { className?: string }) {
  const { modified } = pageDates()
  if (!modified) return null
  return (
    <p className={`caption muted updated ${className}`}>
      최종 업데이트 <time dateTime={modified.slice(0, 10)}>{koreanDate(modified)}</time>
    </p>
  )
}

/** 과정 페이지의 비용 한 줄 — 금액은 내지 않고 정해지는 방식만 (2026-12-05 오너: 견적은 사이트에 비공개) */
export function PriceLine() {
  return (
    <p className="price-line">
      <span className="eyebrow">비용</span>
      <span>
        교육 시간과 인원(기술 튜터 수), 출강 여부로 정합니다. 금액은 문의 주시면 견적서로 드립니다.
      </span>
      <a className="arrow" href="/pricing">
        비용이 정해지는 방식
      </a>
    </p>
  )
}
