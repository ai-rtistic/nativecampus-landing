import { Page } from '../components/Page'
import { brief } from '../content/brief'
import { audiences, glance, how, process, proof, why } from '../content/home'
import { about } from '../content/about'
import { COURSE_LINKS } from '../content/courses/links'
import { COMPANY } from '../data/site'
import { withExample } from '../lib/glance'

const TOPICS = ['/courses/ai-agent', '/courses/claude', '/courses/chatgpt', '/courses/vibe-coding']

/** 회사소개 한 장 — 화면에서는 종이처럼, 인쇄하면 A4 두 장 안팎 */
export function Brief() {
  const s = brief.sections
  const terms = withExample(glance.rows, glance.example)
  return (
    <Page tone="paper">
      <div className="brief">
        <div className="wrap brief__bar">
          <a className="link-more" href="/">
            {brief.back}
          </a>
          <div className="brief__save">
            <span className="caption muted">{brief.saveNote}</span>
            <button type="button" className="nc-btn nc-btn--primary" onClick={() => window.print()}>
              {brief.save}
            </button>
          </div>
        </div>
        <article className="brief__paper">
          <header className="brief__head">
            <img src="/logos/native-campus-kr.svg" alt="native campus 네이티브캠퍼스" width={150} height={39} />
            <p className="caption muted">
              {brief.kicker} · {brief.asOf}
            </p>
          </header>
          <h1 className="brief__h1">{brief.h1}</h1>
          <p className="brief__lede">{brief.lede}</p>

          <h2 className="brief__h2">{s.record}</h2>
          <ul className="brief__stats">
            {proof.stats.map((x) => (
              <li key={x.label}>
                <b>{x.n}</b>
                <span>{x.label}</span>
              </li>
            ))}
          </ul>
          <p className="caption muted">2025~2026년 기준</p>

          <h2 className="brief__h2">{s.repeat}</h2>
          <table className="brief__table">
            <tbody>
              {why.repeat.rows.map((r) => (
                <tr key={r.company}>
                  <th scope="row">{r.company}</th>
                  <td className="brief__fact">{r.fact}</td>
                  <td>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="brief__h2">{s.clients}</h2>
          <ul className="brief__clients">
            {why.ledger.map(([org, what]) => (
              <li key={org}>
                <b>{org}</b> <span>{what}</span>
              </li>
            ))}
          </ul>

          <h2 className="brief__h2">{s.how}</h2>
          <ol className="brief__steps">
            {process.steps.map((x, i) => (
              <li key={x.t}>
                <b>
                  {i + 1}. {x.t}
                </b>
                <span>{x.d}</span>
              </li>
            ))}
          </ol>
          <p className="brief__note">{how.steps.map((x) => `${x.line} ${x.note}`).join(' ')}</p>

          <h2 className="brief__h2">{s.courses}</h2>
          <table className="brief__table">
            <tbody>
              {audiences.courses.map((c) => (
                <tr key={c.slug}>
                  <th scope="row">{c.name}</th>
                  <td>{c.time}</td>
                  <td>{c.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="brief__note">
            {s.topics}: {TOPICS.map((p) => COURSE_LINKS[p]).join(', ')}
          </p>

          <h2 className="brief__h2">{s.terms}</h2>
          <dl className="glance brief__terms">
            {terms.map((r) => (
              <div key={r.k} className="glance__row">
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="brief__h2">{s.instructor}</h2>
          <div className="brief__who">
            <img src={about.photo} alt={`${about.name} 강사`} width={120} height={150} />
            <div>
              <p>
                <b>{about.name}</b> <span className="muted">{about.role}</span>
              </p>
              <ul className="brief__career">
                {about.career.map((c) => (
                  <li key={c.org}>
                    <span className="muted">{c.period}</span> {c.org} — {c.detail}
                  </li>
                ))}
              </ul>
              <p className="brief__note">강의: {about.historyNote}</p>
            </div>
          </div>

          <h2 className="brief__h2">{s.contact}</h2>
          <p>{brief.contactLine}</p>
          <p className="caption muted brief__company">
            {COMPANY.name} · 대표 {COMPANY.ceo} · 사업자등록번호 {COMPANY.bizId} · {COMPANY.address} · {COMPANY.tel} · {COMPANY.email}
          </p>
        </article>
      </div>
    </Page>
  )
}
