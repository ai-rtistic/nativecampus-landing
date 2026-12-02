import { useState } from 'react'
import { glance } from '../content/home'
import { glanceText, withExample } from '../lib/glance'
import { SITE } from '../data/site'

type CopyState = 'idle' | 'done' | 'failed'

/** 한눈에 보기 — 견적·일정·운영 기준을 한 장에. '항목 복사하기'는 품의서에 붙일 평문을 클립보드에 넣는다 */
export function Glance() {
  const rows = withExample(glance.rows, glance.example)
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
            {glance.title[0]}
            <br />
            {glance.title[1]}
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
            <a className="nc-btn nc-btn--primary" href={glance.brief.href}>
              {glance.brief.label}
            </a>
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
