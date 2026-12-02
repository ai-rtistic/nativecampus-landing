import type { CSSProperties } from 'react'
import { why } from '../content/home'
import { markBox, monthCount, quarterTicks, yearTicks } from '../lib/timeline'

/**
 * 다시 부른 기록 — 같은 시간축 위에 회사별로 교육한 달을 그린다. 스크롤하면 왼쪽부터 채워진다(data-fx="through").
 * '다시 불렀다'는 말 대신 달력을 보여 준다.
 */
export function RepeatTimeline() {
  const { repeat } = why
  const ticks = yearTicks(repeat.axis)
  return (
    <section className="section repeat" data-fx="through" aria-labelledby="repeat-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="repeat-title" className="title">
            {repeat.title}
          </h2>
          <p className="subtitle muted">{repeat.sub}</p>
        </div>
        <div className="tl" style={{ '--months': monthCount(repeat.axis) } as CSSProperties}>
          <div className="tl__axis" aria-hidden="true">
            <span />
            <div className="tl__years">
              {ticks.map((t) => (
                <span key={t.year} style={{ left: `${t.left}%` }}>
                  {t.year}
                </span>
              ))}
              {quarterTicks(repeat.axis).map((q) => (
                <span key={q.left} className="tl__q" style={{ left: `${q.left}%` }}>
                  {q.label}
                </span>
              ))}
            </div>
          </div>
          {repeat.rows.map((r) => (
            <a key={r.company} className="tl__row" href={r.href}>
              <span className="tl__label">
                <span className="tl__fact">{r.fact}</span>
                <span className="tl__co">{r.company}</span>
                <span className="body-sm muted">{r.note}</span>
              </span>
              <span className="tl__track" aria-hidden="true">
                {r.marks.map((m, i) => {
                  const box = markBox(m, repeat.axis)
                  const open = 'from' in m && !m.to
                  return <span key={i} className={`tl__mark${open ? ' tl__mark--open' : ''}`} style={{ left: `${box.left}%`, width: `${box.width}%` }} />
                })}
              </span>
            </a>
          ))}
        </div>
        <p className="more">
          <a className="link-more" href="/cases">
            {repeat.more}
          </a>
        </p>
      </div>
    </section>
  )
}
