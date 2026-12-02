import { hero } from '../content/home'

/** 첫 화면 — 애플 제품 페이지식: 무엇을 하는 곳인지(작은 줄) → 약속 한 줄(큰 제목) → 제품 사진(수강생이 만든 도구 화면) */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__text">
        <p className="hero__label">{hero.label}</p>
        <h1 id="hero-title" className="hero__title">
          {hero.title.map((line, i) => (
            <span key={line}>
              {i > 0 ? <br /> : null}
              {line}
            </span>
          ))}
          <span className="nc-cursor nc-cursor--once" aria-hidden="true" />
        </h1>
        <p className="hero__sub">{hero.sub}</p>
        <div className="hero__actions">
          <a className="nc-btn nc-btn--primary" href={hero.primary.href} data-cta="hero">
            {hero.primary.label}
          </a>
          <a className="link-more" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
      <figure className="hero__shots">
        {hero.shots.map((s, i) => (
          <img key={s.src} className={`hero__shot hero__shot--${i}`} src={s.src} alt={s.alt} width={1020} height={714} />
        ))}
        <figcaption className="caption muted">{hero.shotNote}</figcaption>
      </figure>
    </section>
  )
}
