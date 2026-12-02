import { hero } from '../content/home'

export function StageHero() {
  return (
    <section className="stage stage-scene" aria-labelledby="hero-title">
      <div className="wrap stage-scene__in">
        <p className="stage-label">{hero.label}</p>
        <h1 id="hero-title" className="stage-hero">
          {hero.title}
          <span className="nc-cursor nc-cursor--once" aria-hidden="true" />
        </h1>
        <p className="stage-sub">{hero.sub}</p>
        <div className="stage-actions">
          <a className="nc-btn nc-btn--primary" href={hero.primary.href} data-cta="hero">
            {hero.primary.label}
          </a>
          <a className="nc-btn nc-btn--stage" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
    </section>
  )
}
