import { proof } from '../content/home'

/** 근거 줄 — 고객사 로고 (숫자는 첫 화면 사양 줄로 올라갔다) */
export function ProofStrip() {
  return (
    <section className="proof" aria-label="함께한 회사와 숫자">
      <div className="wrap">
        <p className="caption muted proof__title">함께한 기업·기관</p>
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
