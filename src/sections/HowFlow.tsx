import { how } from '../content/home'

/** 설계 방식 — '중간 단계가 없다'를 설명하지 않고 그림으로: 보통의 흐름은 지우고, 담당자와 가르칠 강사를 바로 잇는다 */
export function HowFlow() {
  return (
    <section className="stage section how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="stage-scene__in reveal">
          <p className="stage-label">{how.eyebrow}</p>
          <h2 id="how-title" className="stage-title">
            {how.title}
          </h2>
          <p className="stage-sub">{how.sub}</p>
        </div>
        <div className="flow reveal" aria-label="흐름">
          <div className="flow__row flow__row--usual">
            <span className="flow__who">보통은</span>
            <span className="flow__node">교육 담당자</span>
            {how.usual.map((u) => (
              <span key={u} className="flow__step">
                <span className="flow__arrow" aria-hidden="true">
                  →
                </span>
                <span className="flow__node flow__node--gone">{u}</span>
              </span>
            ))}
          </div>
          <div className="flow__row">
            <span className="flow__who">native campus</span>
            <span className="flow__node">교육 담당자</span>
            <span className="flow__step">
              <span className="flow__arrow" aria-hidden="true">
                →
              </span>
              <span className="flow__node flow__node--us">가르칠 강사</span>
            </span>
          </div>
        </div>
        <ol className="statements reveal">
          {how.steps.map((s) => (
            <li key={s.line} className="nc-statement">
              <p className="nc-statement__line">{s.line}</p>
              <p className="nc-statement__note">{s.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
