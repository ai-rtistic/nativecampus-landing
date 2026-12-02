import { how } from '../content/home'
import { TypeOnScroll } from '../components/TypeOnScroll'

/**
 * 설계 방식 — 화면이 고정된 채 스크롤하면 가운데 단계(교육 업체, 영업 담당)가 지워지며 접히고,
 * 담당자와 가르칠 강사가 바로 만난다 (data-fx="pin"). 설명하지 않고 보여 준다.
 */
export function HowFlow() {
  return (
    <section className="pin how" data-fx="pin" data-fx-target=".flow" aria-labelledby="how-title">
      <div className="pin__in">
        <div className="wrap how__in">
          <p className="stage-label">{how.eyebrow}</p>
          <h2 id="how-title" className="stage-title">
            {how.title}
          </h2>
          <div className="flow" role="img" aria-label={`보통은 ${how.from}와 ${how.to} 사이에 ${how.gone.join('·')}가 있습니다. 여기서는 ${how.to}가 직접 듣고 설계합니다`}>
            <span className="flow__node">{how.from}</span>
            {how.gone.map((g, i) => (
              <span key={g} className={`flow__mid flow__mid--${i}`}>
                <span className="flow__arrow" aria-hidden="true" />
                <span className="flow__node flow__node--gone">{g}</span>
              </span>
            ))}
            <span className="flow__arrow" aria-hidden="true" />
            <span className="flow__node flow__node--us">{how.to}</span>
          </div>
          <p className="flow__cap">
            <span className="flow__cap--before">{how.capBefore}</span>
            <TypeOnScroll className="flow__cap--after" text={how.capAfter} at={0.6} />
          </p>
          <ol className="statements">
            {how.steps.map((s) => (
              <li key={s.line} className="nc-statement">
                <p className="nc-statement__line">{s.line}</p>
                <p className="nc-statement__note">{s.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
