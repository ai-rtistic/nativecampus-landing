import { field } from '../content/home'
import { CountUp } from '../components/CountUp'

/** 교육 현장 — 실제 사진(얼굴 가림), 설문 숫자, 원문 후기 */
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
        <ul className="field-photos">
          {field.photos.map((p) => (
            <li key={p.src}>
              <img src={p.src} alt={p.alt} width={1600} height={1000} loading="lazy" />
              <span className="caption">{p.tag}</span>
            </li>
          ))}
        </ul>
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
