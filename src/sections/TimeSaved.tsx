import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { result } from '../content/home'
import { formatMinutes, minutesAt } from '../lib/duration'

/** 숫자가 줄어드는 구간 (진행률 --p 기준). 그 뒤에 설명이 올라온다 */
const START = 0.18
const END = 0.62

/**
 * 줄어든 시간 — 화면이 고정된 채 스크롤하면 '2시간 30분'이 '20분'으로 줄고, 교육 후 막대가 그만큼 짧아진다.
 * 서버 렌더와 JS가 없을 때는 끝난 상태(20분)를 보여 준다. 진행률은 scrollfx가 구역에 써 주는 --p를 읽는다.
 */
export function TimeSaved() {
  const ref = useRef<HTMLElement>(null)
  const [min, setMin] = useState(result.to)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => {
      const raw = el.style.getPropertyValue('--p')
      if (raw === '') return
      setMin(minutesAt(Number(raw), result.from, result.to, START, END))
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(el, { attributes: true, attributeFilter: ['style'] })
    return () => mo.disconnect()
  }, [])

  const ratio = min / result.from
  return (
    <section ref={ref} className="pin saved" data-fx="pin" aria-labelledby="saved-title" style={{ '--ratio': ratio.toFixed(4) } as CSSProperties}>
      <div className="pin__in">
        <div className="wrap saved__in">
          <p className="eyebrow">{result.eyebrow}</p>
          <h2 id="saved-title" className="title">
            {result.title}
          </h2>
          <p className="saved__who">{result.who}</p>
          <p className="saved__n" aria-label={`${formatMinutes(result.from)}에서 ${formatMinutes(result.to)}으로`}>
            <span aria-hidden="true">{formatMinutes(min)}</span>
          </p>
          <div className="saved__bars" aria-hidden="true">
            <div className="saved__bar">
              <span className="saved__label">{result.before}</span>
              <span className="saved__track">
                <span className="saved__fill" />
              </span>
              <span className="saved__val">{formatMinutes(result.from)}</span>
            </div>
            <div className="saved__bar saved__bar--after">
              <span className="saved__label">{result.after}</span>
              <span className="saved__track">
                <span className="saved__fill" />
              </span>
              <span className="saved__val">{min < result.from ? formatMinutes(min) : '—'}</span>
            </div>
          </div>
          <div className="saved__more">
            <p className="saved__how">
              {result.how} <span className="muted">{result.source}</span>
            </p>
            <p className="saved__plus">{result.plus}</p>
            <a className="link-more" href={result.more.href}>
              {result.more.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
