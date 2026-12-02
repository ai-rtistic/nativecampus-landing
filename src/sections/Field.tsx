import { field } from '../content/home'
import { CountUp } from '../components/CountUp'

/** 수강생이 한 말 — 설문 숫자와 원문 후기 (현장 사진은 '왜 검증됐는가' 장면에 있다) */
export function Field() {
  const [feature, ...rest] = field.quotes
  return (
    <section id="field" className="section section--soft" aria-labelledby="field-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{field.eyebrow}</p>
          <h2 id="field-title" className="title">
            {field.title}
          </h2>
        </div>
        <ul className="field-stats">
          {field.stats.map((s) => (
            <li key={s.label + s.note}>
              <CountUp className="field-stats__n" text={s.n} />
              <span className="body-sm">{s.label}</span>
              <span className="caption muted">{s.note}</span>
            </li>
          ))}
        </ul>
        <div className="field-quotes">
          <blockquote className="field-quote field-quote--feature">
            <p>{feature.text}</p>
            <cite className="caption">{feature.who}</cite>
          </blockquote>
          {rest.map((q) => (
            <blockquote key={q.text} className="field-quote">
              <p>{q.text}</p>
              <cite className="caption muted">{q.who}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
