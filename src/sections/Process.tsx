import type { CSSProperties } from 'react'
import { process } from '../content/home'

/** 진행 순서 — 문의부터 교육까지. 스크롤하면 선이 채워진다 (data-fx="through") */
export function Process() {
  return (
    <section id="process" className="section section--soft process" data-fx="through" aria-labelledby="process-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{process.eyebrow}</p>
          <h2 id="process-title" className="title">
            {process.title}
          </h2>
          <p className="subtitle muted">{process.sub}</p>
        </div>
        <ol className="steps">
          {process.steps.map((s, i) => (
            <li key={s.t} className="steps__item" style={{ '--i': i / process.steps.length } as CSSProperties}>
              <span className="steps__n">{i + 1}</span>
              <span className="steps__t">{s.t}</span>
              <span className="body-sm muted">{s.d}</span>
            </li>
          ))}
        </ol>
        <nav className="links-row" aria-label="기업 교육 준비 자료">
          <a className="arrow" href="/blog/ai-training-plan-2027">2027년 교육 계획안</a>
          <a className="arrow" href="/blog/ai-training-vendor-questions">교육 업체 비교표</a>
          <a className="arrow" href="/pricing">교육 비용과 견적 예시</a>
        </nav>
      </div>
    </section>
  )
}
