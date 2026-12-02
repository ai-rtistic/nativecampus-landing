import { why } from '../content/home'
import { ScrollWords } from '../components/ScrollWords'
import { PhotoScene } from './PhotoScene'
import { RepeatTimeline } from './RepeatTimeline'

/**
 * 왜 검증됐는가 — 주장('검증된') 바로 다음에 증거. 나열하지 않고 한 장에 하나씩:
 * 제목 → 실제 현장 사진이 넘어가며 숫자 셋 → 다시 부른 기록(달력) → 지금까지 한 교육(흐르는 띠).
 */
export function WhyVerified() {
  const half = Math.ceil(why.ledger.length / 2)
  const rows = [why.ledger.slice(0, half), why.ledger.slice(half)]
  return (
    <>
      <section id="why" className="why-head" aria-labelledby="why-title">
        <div className="wrap">
          <p className="eyebrow">{why.eyebrow}</p>
          <ScrollWords as="h2" id="why-title" lines={why.lines} />
        </div>
      </section>
      <PhotoScene />
      <RepeatTimeline />
      <section className="ledger" aria-label="지금까지 한 교육">
        <p className="wrap heading ledger__title">{why.ledgerTitle}</p>
        {rows.map((row, ri) => (
          <div key={ri} className={`marquee ledger__row ledger__row--${ri}`}>
            <div className="marquee__track">
              {[false, true].map((hidden) => (
                <ul key={String(hidden)} className="ledger__list" aria-hidden={hidden || undefined}>
                  {row.map(([org, what]) => (
                    <li key={org}>
                      <b>{org}</b>
                      <span>{what}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
