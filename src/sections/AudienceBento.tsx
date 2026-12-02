import { audiences } from '../content/home'
import { COURSES } from '../content/courses'

type Pick = (typeof audiences.courses)[number]

/** 과정 카드 — 이름이 제일 크고, 그 아래 한 줄, 시간·인원·운영한 곳. 카드 전체가 과정 페이지로 간다 */
function Card({ c, featured = false }: { c: Pick; featured?: boolean }) {
  const { labels } = audiences
  return (
    <a href={`/courses/${c.slug}`} className={`pick${featured ? ' pick--featured' : ''}`}>
      <div className="pick__main">
        <h3 className="pick__name">{c.name}</h3>
        <p className="pick__line">{c.line}</p>
      </div>
      <dl className="pick__spec">
        <div>
          <dt>{labels.time}</dt>
          <dd>{c.time}</dd>
        </div>
        <div>
          <dt>{labels.size}</dt>
          <dd>{c.size}</dd>
        </div>
        <div>
          <dt>{labels.clients}</dt>
          <dd>{c.clients}</dd>
        </div>
      </dl>
      <span className="pick__more" aria-hidden="true">
        {labels.more} →
      </span>
    </a>
  )
}

export function AudienceBento() {
  const [featured, ...rest] = audiences.courses
  const topics = COURSES.filter((c) => c.kind === 'topic')
  return (
    <section id="audience" className="section section--soft" aria-labelledby="audience-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{audiences.eyebrow}</p>
          <h2 id="audience-title" className="title">
            {audiences.title}
          </h2>
          <p className="subtitle muted">{audiences.sub}</p>
        </div>
        <div className="picks">
          <Card c={featured} featured />
          {rest.map((c) => (
            <Card key={c.slug} c={c} />
          ))}
        </div>
        <nav className="picks__topics" aria-label={audiences.topics}>
          <span className="picks__label">{audiences.topics}</span>
          <ul>
            {topics.map((t) => (
              <li key={t.slug}>
                <a href={`/courses/${t.slug}`}>{t.h1}</a>
              </li>
            ))}
          </ul>
          <a className="picks__all" href="/courses">
            {audiences.all} →
          </a>
        </nav>
      </div>
    </section>
  )
}
