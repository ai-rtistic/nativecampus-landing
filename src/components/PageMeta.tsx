import { pageDates, koreanDate } from '../lib/pageDates'
import { INSTRUCTOR_HOURLY, TUTOR_HOURLY } from '../data/pricing'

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

/** 과정 페이지의 비용 한 줄 — 가격이 보이는 페이지가 담당자 문의와 AI 답변 인용에 유리했다 (2026-12-04 조사) */
export function PriceLine() {
  return (
    <p className="price-line">
      <span className="eyebrow">비용</span>
      <span>
        강사 시간당 {INSTRUCTOR_HOURLY / 10_000}만 원, 기술 튜터 1명당 시간당 {TUTOR_HOURLY / 10_000}만 원(VAT 별도). 인원과 시간을 넣으면 바로 계산됩니다.
      </span>
      <a className="arrow" href="/pricing">
        비용 자세히
      </a>
    </p>
  )
}
