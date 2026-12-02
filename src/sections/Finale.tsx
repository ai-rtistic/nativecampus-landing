import { finale } from '../content/home'

/** 그리고 하나 더 — 업계에서 드문 것을 마지막에. 스크롤하면 파란 문장이 커지며 또렷해진다 (data-fx="through") */
export function Finale() {
  return (
    <section className="stage stage-scene stage-scene--short finale" data-fx="through" aria-labelledby="finale-title">
      <div className="wrap stage-scene__in">
        <h2 id="finale-title" className="stage-title">
          {finale.title}
        </h2>
        <p className="stage-sub finale__sub">{finale.sub}</p>
      </div>
    </section>
  )
}
