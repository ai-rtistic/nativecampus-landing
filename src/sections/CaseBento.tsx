import { cases } from '../content/home'
import { CASE_CARDS } from '../content/cases'

export function CaseBento() {
  return (
    <section id="cases" className="section section--soft" aria-labelledby="cases-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{cases.eyebrow}</p>
          <h2 id="cases-title" className="title">
            {cases.title}
          </h2>
        </div>
        <div className="nc-bento case-bento">
          {CASE_CARDS.map((c) => (
            <a key={c.slug} href={`/cases/${c.slug}`} className="nc-tile nc-span-2 case-tile">
              <span className="nc-tile__tag">
                {c.company} · {c.industry}
              </span>
              <p className="case-tile__n">{c.stat.n}</p>
              <p className="caption muted">{c.stat.label}</p>
              <p className="nc-tile__note case-tile__line">{c.line}</p>
            </a>
          ))}
        </div>
        <p className="more">
          <a className="arrow" href="/cases">
            {cases.more}
          </a>
        </p>
      </div>
    </section>
  )
}
