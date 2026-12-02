import { oneperson } from '../content/home'

export function OnePerson() {
  return (
    <section className="stage stage-scene stage-scene--short" aria-labelledby="one-title">
      <div className="wrap">
        <div className="reveal stage-scene__in">
          <h2 id="one-title" className="stage-title">
            {oneperson.title}
          </h2>
          <p className="stage-sub">{oneperson.sub}</p>
        </div>
        <ol className="statements reveal">
          {oneperson.steps.map((s) => (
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
