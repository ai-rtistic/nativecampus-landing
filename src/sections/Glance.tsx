import { useState } from 'react'
import { glance } from '../content/home'
import { glanceText } from '../lib/glance'
import { SITE } from '../data/site'
import { quoteFor } from '../lib/quote'
import { won } from '../lib/estimate'

type CopyState = 'idle' | 'done' | 'failed'

/** 한눈에 보기 — 견적·일정·운영 기준을 한 장에. '항목 복사하기'는 품의서에 붙일 평문을 클립보드에 넣는다 */
type Row = { k: string; v: string; open?: boolean }

/** 견적 기준 바로 아래에 계산기로 낸 예시 한 줄을 끼운다 */
function rowsWithExample(): Row[] {
  const { k, headcount, days, hoursPerDay } = glance.example
  const q = quoteFor({ headcount, days, hoursPerDay, mode: 'onsite', cohorts: null })
  const rows: Row[] = [...glance.rows]
  if (q.ok) rows.splice(1, 0, { k, v: `${headcount}명, 하루 ${hoursPerDay}시간 출강 ${days}일이면 ${won(q.total)}. 1인당 ${won(q.perPerson)}. VAT 별도.` })
  return rows
}

export function Glance() {
  const rows = rowsWithExample()
  const [state, setState] = useState<CopyState>('idle')
  const copy = () => {
    const text = glanceText(glance.copyTitle, rows, SITE)
    const done = () => setState('done')
    const fail = () => setState('failed')
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fail)
    else fail()
  }
  return (
    <section id="glance" className="section" aria-labelledby="glance-title">
      <div className="wrap spec">
        <div className="spec__head">
          <p className="eyebrow">{glance.eyebrow}</p>
          <h2 id="glance-title" className="title">
            {glance.title}
          </h2>
          <p className="subtitle muted">{glance.sub}</p>
        </div>
        <div className="spec__body">
          <dl className="glance">
            {rows.map((r) => (
              <div key={r.k} className="glance__row">
                <dt>
                  {r.k}
                  {r.open ? <span className="glance__tag">{glance.openTag}</span> : null}
                </dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="glance__actions">
            <button type="button" className="nc-btn" onClick={copy}>
              {glance.copy}
            </button>
            <a className="link-more" href="#quote">
              {glance.quote}
            </a>
            <p className="caption muted glance__status" aria-live="polite">
              {state === 'done' ? glance.copied : state === 'failed' ? glance.failed : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
