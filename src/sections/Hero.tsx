import { hero } from '../content/home'
import { TypedWord } from '../components/TypedWord'

/**
 * 첫 화면 — 커서가 문구를 썼다 지웠다 하고(로고의 커서), '기업 AI 교육.'은 고정 → 사양 줄 → 제품 사진(수강생이 만든 도구 화면).
 * 글자는 차례로 떠오르고, 스크롤하면 화면 세 장이 벌어지며 커진다(--p, data-fx="exit").
 */
const LONGEST = hero.typed.reduce((a, b) => (b.length > a.length ? b : a))

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" data-fx="exit">
      <div className="wrap hero__text">
        <p className="hero__label rise rise--1">{hero.label}</p>
        <h1 id="hero-title" className="hero__title rise rise--2" aria-label={`${hero.typed[0]} ${hero.fixed}`}>
          <span className="hero__typed" aria-hidden="true">
            {/* 가장 긴 문구만큼 자리를 잡아 둔다 — 글자가 늘고 줄어도 줄이 좌우로 흔들리지 않게 (디자인 검토) */}
            <span className="hero__sizer" data-word={LONGEST}>
              <span className="cursor-i" />
            </span>
            <span className="hero__live">
              <TypedWord words={hero.typed} />
            </span>
          </span>{' '}
          <span className="hero__fixed" aria-hidden="true">
            {hero.fixed}
          </span>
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
        <figcaption className="caption muted hero__shotnote">{hero.shotNote}</figcaption>
        {hero.shots.map((s, i) => (
          <img key={s.src} className={`hero__shot hero__shot--${i}`} src={s.src} alt={s.alt} width={1020} height={714} />
        ))}
      </figure>
    </section>
  )
}
