import { finale } from '../content/home'

/** 그리고 하나 더 — 업계에서 드문 것을 마지막에: 견적을 바로 보여 준다 */
export function Finale() {
  return (
    <section className="stage stage-scene stage-scene--short finale" aria-labelledby="finale-title">
      <div className="wrap stage-scene__in reveal">
        <h2 id="finale-title" className="stage-title">
          {finale.title}
        </h2>
        <p className="stage-sub finale__sub">{finale.sub}</p>
      </div>
    </section>
  )
}
