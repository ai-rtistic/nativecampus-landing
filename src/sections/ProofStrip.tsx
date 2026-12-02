import { proof } from '../content/home'

/** 근거 줄 — 고객사 로고가 한 줄로 천천히 흐른다. 움직임 줄이기면 멈춘 격자로 보인다 */
export function ProofStrip() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {proof.logos.map((l) => (
        <li key={l.file}>
          <img src={`/images/logos/${l.file}`} alt={hidden ? '' : l.name} width={500} height={300} loading="lazy" />
        </li>
      ))}
    </ul>
  )
  return (
    <section className="proof" aria-label="함께한 기업·기관">
      <p className="caption muted proof__title">함께한 기업·기관</p>
      <div className="marquee">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  )
}
