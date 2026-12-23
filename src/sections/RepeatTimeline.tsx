import type { CSSProperties } from 'react'
import { why } from '../content/home'
import { markBox, monthCount, quarterTicks, yearTicks } from '../lib/timeline'

/**
 * 다시 부른 기록 — 같은 시간축 위에 회사별로 교육한 달을 그린다. 줄이 화면에 들어오면 왼쪽부터 끝까지 한 번 그려지고 그대로 남는다(.draw, lib/reveal).
 * '다시 불렀다'는 말 대신 달력을 보여 준다.
 */
export function RepeatTimeline() {
  const { repeat } = why
  const ticks = yearTicks(repeat.axis)
  return (
    <section className="section repeat" aria-labelledby="repeat-title">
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
            <a key={r.company} className="tl__row draw" href={r.href}>
              <span className="tl__label">
                <span className="tl__fact">{r.fact}</span>
                <span className="tl__co">{r.company}</span>
                <span className="body-sm muted">{r.note}</span>
              </span>
              {/* 폰: 줄마다 작은 해 눈금 (위의 시간축이 화면 밖으로 나가도 읽히게) */}
              <span className="tl__mini" aria-hidden="true">
                {ticks.map((t) => (
                  <span key={t.year} style={{ left: `${t.left}%` }}>
                    {t.year}
                  </span>
                ))}
              </span>
              <span className="tl__track" aria-hidden="true">
                {r.marks.map((m, i) => {
                  const box = markBox(m, repeat.axis)
                  const open = 'from' in m && !m.to
                  const next = r.marks[i + 1]
                  // 끝이 원본에 없는 기록('…부터'): 시작 달은 칠하고, 다음 기록까지는 점선 — 이어졌다는 원본의 말(예: 2년)만 그리고 끝 달은 지어내지 않는다
                  const gap = open && next ? markBox(next, repeat.axis) : null
                  return (
                    <span key={i}>
                      <span className="tl__mark" style={{ left: `${box.left}%`, width: `${box.width}%` }} />
                      {gap ? <span className="tl__gap" style={{ left: `${box.left + box.width}%`, width: `${gap.left - box.left - box.width}%` }} /> : null}
                    </span>
                  )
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
