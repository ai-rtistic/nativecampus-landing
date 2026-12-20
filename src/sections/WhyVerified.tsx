import type { CSSProperties } from 'react'
import { why } from '../content/home'
import { CASES } from '../content/cases'
import { PhotoScene } from './PhotoScene'
import { RepeatTimeline } from './RepeatTimeline'

/** 목록의 회사 이름 → 사례 주소. 목록은 '삼성전자 DS'처럼 줄여 쓰므로 앞부분이 같으면 같은 회사로 본다 */
const CASE_SLUG: Record<string, string> = Object.fromEntries(
  why.ledger.flatMap(([org]) => {
    const c = CASES.find((x) => x.company === org || x.company.startsWith(org))
    return c ? [[org, c.slug]] : []
  }),
)

export function WhyVerified() {
  return (
    <>
      <PhotoScene />
      <RepeatTimeline />
      <section className="section section--soft ledger" aria-labelledby="ledger-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ledger-title" className="title">
              {why.ledgerTitle}
            </h2>
            <p className="subtitle muted">{why.ledgerSub}</p>
          </div>
          <ul className="ledger__grid">
            {why.ledger.map(([org, what], i) => {
              const slug = CASE_SLUG[org]
              const body = (
                <>
                  <b>{org}</b>
                  <span>{what}</span>
                </>
              )
              return (
                <li key={org} className="reveal" style={{ '--d': i % 6 } as CSSProperties}>
                  {slug ? (
                    <a href={`/cases/${slug}`}>
                      {body}
                      <span className="ledger__more">사례 ›</span>
                    </a>
                  ) : (
                    body
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
