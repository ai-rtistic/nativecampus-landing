/** 하위 페이지 끝의 문의 띠 — 무대 한 장면, 파란 버튼 하나 */
export function CtaBand({ title, sub, cta = 'subpage' }: { title: string; sub: string; cta?: string }) {
  return (
    <section className="stage stage-scene stage-scene--short">
      <div className="wrap stage-scene__in">
        <h2 className="stage-title">{title}</h2>
        <p className="stage-sub">{sub}</p>
        <p className="stage-actions">
          <a className="nc-btn nc-btn--primary" href="/#contact" data-cta={cta}>
            커리큘럼 상담하기
          </a>
        </p>
      </div>
    </section>
  )
}
