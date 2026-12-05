/** 하위 페이지 끝의 문의 띠 — 무대 한 장면, 파란 버튼 하나 */
/** href·label을 주면 버튼 목적지를 바꾼다 — 비용 페이지는 홈의 견적 구역으로 */
export function CtaBand({ title, sub, cta = 'subpage', href = '/#contact', label = '커리큘럼 상담하기' }: { title: string; sub: string; cta?: string; href?: string; label?: string }) {
  return (
    <section className="stage stage-scene stage-scene--short">
      <div className="wrap stage-scene__in">
        <h2 className="stage-title">{title}</h2>
        <p className="stage-sub">{sub}</p>
        <p className="stage-actions">
          <a className="nc-btn nc-btn--primary" href={href} data-cta={cta}>
            {label}
          </a>
        </p>
      </div>
    </section>
  )
}
