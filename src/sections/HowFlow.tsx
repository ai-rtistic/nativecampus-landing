import { how } from '../content/home'
import { TypeOnScroll } from '../components/TypeOnScroll'

/**
 * 수업 방식 — 화면이 고정된 채 스크롤하면 가운데 단계(교재 예제, 혼자 옮기기)가 지워지며 접히고,
 * 수업이 바로 내 업무로 이어진다 (data-fx="pin"). 설명하지 않고 보여 준다.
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
          <div className="flow" role="img" aria-label={how.aria}>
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
