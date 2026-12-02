import { made } from '../content/home'
import { CASE_CARDS } from '../content/cases'

/** 수강생이 만든 것 — 결과물 화면이 형용사보다 먼저 (브랜드 원칙 3) */
export function MadeGrid() {
  const cards = made.slugs.map((s) => CASE_CARDS.find((c) => c.slug === s)!).filter(Boolean)
  return (
    <section id="made" className="section section--soft" aria-labelledby="made-title">
      <div className="wrap">
        <div className="section-head section-head--center">
          <p className="eyebrow">{made.eyebrow}</p>
          <h2 id="made-title" className="title">
            {made.title}
          </h2>
          <p className="subtitle muted">{made.sub}</p>
        </div>
        <div className="made-grid">
          {cards.map((c) => (
            <a key={c.slug} className="made-card reveal" href={`/cases/${c.slug}`}>
              <img src={`/images/made/${c.slug}.webp`} alt={`${c.company} 사례 — 수강생이 만든 도구의 예시 화면`} width={1020} height={714} loading="lazy" />
              <span className="caption muted">
                {c.company} · {c.industry}
              </span>
              <span className="made-card__line">{c.line}</span>
              <span className="made-card__stat">
                <b>{c.stat.n}</b> {c.stat.label}
              </span>
            </a>
          ))}
        </div>
        <p className="made__foot">
          <span className="caption muted">{made.note}</span>
          <a className="link-more" href="/cases">
            {made.more}
          </a>
        </p>
      </div>
    </section>
  )
}
