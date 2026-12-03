import type { CSSProperties } from 'react'
import { proof } from '../content/home'

/**
 * 로고 높이 — 가로로 긴 로고는 낮게, 네모난 로고는 높게 해서 눈에 보이는 크기를 맞춘다 (면적을 맞추는 쪽으로 기운 지수).
 * 결과는 px 단위 없는 숫자이고, CSS가 --u(화면별 배율)를 곱한다.
 */
const logoHeight = (w: number, h: number) => Math.round(52 * (w / h) ** -0.47 * 10) / 10

/** 근거 줄 — 로고 줄과 이름 줄이 서로 반대로 천천히 흐른다(2026-12-03 오너). 마우스를 올리면 멈추고, 움직임 줄이기면 멈춘 격자 */
export function ProofStrip() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {proof.logos.map((l) => (
        <li key={l.file} style={{ '--lh': logoHeight(l.w, l.h), '--la': (l.w / l.h).toFixed(3) } as CSSProperties}>
          <img src={`/images/logos/${l.file}`} alt={hidden ? '' : l.name} width={l.w} height={l.h} loading="lazy" />
        </li>
      ))}
    </ul>
  )
  const names = (hidden: boolean) => (
    <ul className="marquee__row marquee__row--names" aria-hidden={hidden || undefined}>
      {proof.names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  )
  return (
    <section className="proof" aria-label="함께한 기업·기관">
      <div className="wrap proof__stats">
        <ul>
          {proof.stats.map((s) => (
            <li key={s.label}>
              <b>{s.n}</b>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <p className="caption muted">{proof.period} 기준</p>
      </div>
      <p className="caption muted proof__title">함께한 기업·기관</p>
      <div className="marquee">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <div className="marquee marquee--names">
        <div className="marquee__track">
          {names(false)}
          {names(true)}
        </div>
      </div>
    </section>
  )
}
