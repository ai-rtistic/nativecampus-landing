import { hero } from '../content/home'

/**
 * 첫 화면 — 애플 제품 페이지식: 이름(범주) + 짧은 주장 → 사양 줄 → 제품 사진(수강생이 만든 도구 화면).
 * 글자는 차례로 떠오르고, 스크롤하면 화면 세 장이 벌어지며 커진다(--p, data-fx="exit").
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" data-fx="exit">
      <div className="wrap hero__text">
        <p className="hero__label rise rise--1">{hero.label}</p>
        <h1 id="hero-title" className="hero__title rise rise--2">
          {hero.title.map((line, i) => (
            <span key={line}>
              {i > 0 ? <br /> : null}
              {line}
            </span>
          ))}
          <span className="nc-cursor nc-cursor--once" aria-hidden="true" />
        </h1>
        <p className="hero__sub rise rise--3">{hero.sub}</p>
        <div className="hero__actions rise rise--4">
          <a className="nc-btn nc-btn--primary" href={hero.primary.href} data-cta="hero">
            {hero.primary.label}
          </a>
          <a className="link-more" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
      <figure className="hero__shots rise rise--5">
        {hero.shots.map((s, i) => (
          <img key={s.src} className={`hero__shot hero__shot--${i}`} src={s.src} alt={s.alt} width={1020} height={714} />
        ))}
        <figcaption className="caption muted">{hero.shotNote}</figcaption>
      </figure>
    </section>
  )
}
