import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { about } from '../content/about'

export function About() {
  return (
    <Page tone="paper" current="/about">
      <div className="wrap">
        <Crumbs items={[{ name: '강사 소개', path: '/about' }]} />
        <header className="about-hero">
          <div className="about-hero__text">
            <p className="eyebrow">{about.role}</p>
            <h1 className="title">{about.h1}</h1>
            <p className="subtitle muted">{about.lede}</p>
            <p className="about-name">
              <span className="heading">{about.name}</span>
              <span className="muted"> {about.jobTitle}</span>
            </p>
          </div>
          <img className="about-hero__photo" src={about.photo} alt={`${about.name} 강사`} width={900} height={1125} />
        </header>
      </div>

      <section className="section">
        <div className="wrap spec">
          <div className="spec__head">
            <h2 className="heading">경력</h2>
          </div>
          <div className="spec__body">
            <ul className="nc-facts">
              {about.career.map((c) => (
                <li key={c.org}>
                  <span>{c.period}</span>
                  <span>
                    {c.org} <span className="muted">· {c.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap spec">
          <div className="spec__head">
            <h2 className="heading">가르친 곳</h2>
            <p className="subtitle">{about.historyNote}</p>
            <p className="body-sm muted">대기업과 공공기관만 이름을 적습니다.</p>
          </div>
          <div className="spec__body">
            <ul className="history">
              {about.history.map((h) => (
                <li key={h.org}>
                  <span>{h.org}</span>
                  <span className="caption muted">{h.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap spec">
          <div className="spec__head">
            <h2 className="heading">연구</h2>
          </div>
          <div className="spec__body">
            <ul className="list-dot body">
              {about.research.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="직접 이야기해 보세요." sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다." cta="about" />
    </Page>
  )
}
