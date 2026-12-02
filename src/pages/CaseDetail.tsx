import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { FaqList } from '../sections/Faq'
import { CASE_CARDS, type Case } from '../content/cases'
import { COURSE_LINKS } from '../content/courses/links'

export function CaseDetail({ c }: { c: Case }) {
  const related = c.related.map((s) => CASE_CARDS.find((x) => x.slug === s)!).filter(Boolean)
  return (
    <Page tone="paper" current="/cases">
      <article>
        <div className="wrap">
          <Crumbs items={[{ name: '고객 사례', path: '/cases' }, { name: c.company, path: `/cases/${c.slug}` }]} />
          <header className="spec-hero">
            <p className="chips">
              {c.tags.map((t) => (
                <span key={t} className="nc-chip">
                  {t}
                </span>
              ))}
            </p>
            <h1 className="title">{c.h1}</h1>
            <p className="subtitle muted">{c.lede}</p>
          </header>
        </div>

        {c.numbers.length > 0 ? (
          <section className="section section--soft case-numbers" aria-label="숫자로 남은 것">
            <div className="wrap nc-bento">
              {c.numbers.map((n, i) => (
                <div key={n.label} className={`nc-tile ${i === 0 ? 'nc-tile--stage ' : ''}${c.numbers.length === 1 ? 'nc-span-6' : c.numbers.length === 2 ? 'nc-span-3' : 'nc-span-2'}`}>
                  <span className="nc-tile__tag">{n.label}</span>
                  <p className="case-tile__n">{n.n}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">한눈에</h2>
            </div>
            <div className="spec__body">
              <ul className="nc-facts">
                <li><span>대상</span><span>{c.facts.who}</span></li>
                <li><span>기간</span><span>{c.facts.when}</span></li>
                <li><span>규모</span><span>{c.facts.size}</span></li>
                <li><span>형식</span><span>{c.facts.format}</span></li>
              </ul>
            </div>
          </div>
        </section>

        {c.sections.map((s) => (
          <section key={s.h} className="section case-section">
            <div className="wrap spec">
              <div className="spec__head">
                <h2 className="heading">{s.h}</h2>
              </div>
              <div className="spec__body prose">
                {s.p.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {s.list ? (
                  <ul className="list-dot">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : null}
                {s.quote ? (
                  <blockquote className="quote-block">
                    <p>{s.quote.text}</p>
                    <cite className="caption muted">{s.quote.who}</cite>
                  </blockquote>
                ) : null}
              </div>
            </div>
          </section>
        ))}

        <section className="section section--soft">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">{c.partner || c.restricted ? '실습 과제 유형' : '만든 것'}</h2>
              {c.partner || c.restricted ? <p className="body-sm muted">계약에 따라 결과물 대신 과제 유형만 적습니다.</p> : null}
            </div>
            <div className="spec__body">
              <ul className="made">
                {c.made.map((m) => (
                  <li key={m.name}>
                    <p className="made__name">{m.name}</p>
                    {m.text ? <p className="body-sm muted">{m.text}</p> : null}
                  </li>
                ))}
              </ul>
              {c.next ? (
                <p className="body next">
                  <span className="eyebrow">다음으로 </span>
                  {c.next}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">자주 묻는 질문</h2>
            </div>
            <div className="spec__body">
              <FaqList items={c.faq} />
              {c.courses.length > 0 ? (
                <p className="links-row">
                  <span className="eyebrow">관련 과정</span>
                  {c.courses.map((href) => (
                    <a key={href} className="arrow" href={href}>
                      {COURSE_LINKS[href] ?? href}
                    </a>
                  ))}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </article>

      <CtaBand title="비슷한 교육이 필요하신가요." sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다." cta={`case-${c.slug}`} />

      <section className="section section--soft" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="heading">다른 사례</h2>
          <div className="nc-bento case-bento related">
            {related.map((r) => (
              <a key={r.slug} href={`/cases/${r.slug}`} className="nc-tile nc-span-2 case-tile">
                <span className="nc-tile__tag">
                  {r.company} · {r.industry}
                </span>
                <p className="case-tile__n">{r.stat.n}</p>
                <p className="nc-tile__note case-tile__line">{r.line}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
