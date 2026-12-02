import { proof } from '../content/home'

/** 근거 줄 — '검증된'의 근거: 숫자 셋과 고객사 로고 */
export function ProofStrip() {
  return (
    <section className="proof" aria-label="함께한 회사와 숫자">
      <div className="wrap">
        <ul className="proof__stats">
          {proof.stats.map((s) => (
            <li key={s.label}>
              <span className="proof__n">{s.n}</span>
              <span className="caption muted">{s.label}</span>
            </li>
          ))}
        </ul>
        <ul className="proof__logos">
          {proof.logos.map((l) => (
            <li key={l.file}>
              <img src={`/images/logos/${l.file}`} alt={l.name} width={500} height={300} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
