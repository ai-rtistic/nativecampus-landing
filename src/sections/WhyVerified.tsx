import { why } from '../content/home'
import { ScrollWords } from '../components/ScrollWords'
import { CountUp } from '../components/CountUp'

/**
 * 왜 검증됐는가 — 주장('검증된') 바로 다음에 근거. 가장 강한 근거는 '다시 불렀다'는 기록이다.
 * 아래 띠는 지금까지 한 교육: 회사와 교육 종류가 한 줄씩 흐른다(과정명은 쓰지 않는다).
 */
export function WhyVerified() {
  const half = Math.ceil(why.ledger.length / 2)
  const rows = [why.ledger.slice(0, half), why.ledger.slice(half)]
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="wrap">
        <p className="eyebrow">{why.eyebrow}</p>
        <ScrollWords as="h2" id="why-title" lines={why.lines} />
        <div className="nc-bento why__bento">
          <div className="nc-tile nc-tile--stage nc-span-3 nc-rows-2 reveal">
            <span className="nc-tile__tag">{why.trusted.tag}</span>
            <CountUp className="why__big" text={why.trusted.big} />
            <p className="nc-tile__note">{why.trusted.note}</p>
            <p className="why__chips">
              {why.trusted.industries.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </p>
          </div>
          <div className="nc-tile nc-span-3 nc-rows-2 reveal">
            <span className="nc-tile__tag">{why.again.tag}</span>
            <p className="heading">{why.again.big}</p>
            <ul className="again">
              {why.again.rows.map((r) => (
                <li key={r.company}>
                  <a href={r.href}>
                    <span className="again__fact">{r.fact}</span>
                    <span className="again__co">{r.company}</span>
                    <span className="body-sm muted">{r.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {why.numbers.map((n) => (
            <div key={n.label} className="nc-tile nc-span-2 reveal">
              <span className="nc-tile__tag">{n.label}</span>
              <CountUp className="why__n" text={n.n} />
            </div>
          ))}
          <a className="nc-tile nc-tile--blue nc-span-2 reveal" href={why.casesTile.href}>
            <span className="nc-tile__tag">{why.casesTile.tag}</span>
            <p className="why__n">{why.casesTile.big}</p>
            <p className="nc-tile__note">{why.casesTile.note}</p>
          </a>
        </div>
      </div>
      <div className="ledger">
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
      </div>
    </section>
  )
}
