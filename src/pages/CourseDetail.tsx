import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { FaqList } from '../sections/Faq'
import { ModuleCard } from '../sections/CatalogExplorer'
import { findModule } from '../data/catalog'
import { CASE_CARDS } from '../content/cases'
import { COURSE_LINKS } from '../content/courses/links'
import type { Course } from '../content/courses'

const nameOf = (href: string) => COURSE_LINKS[href] ?? CASE_CARDS.find((c) => `/cases/${c.slug}` === href)?.company + ' 사례'

export function CourseDetail({ c }: { c: Course }) {
  const modules = c.moduleIds.map((id) => findModule(id)!).filter(Boolean)
  const hours = modules.reduce((n, m) => n + m.hours, 0)
  return (
    <Page tone="paper" current="/courses">
      <article>
        <div className="wrap">
          <Crumbs items={[{ name: '과정', path: '/courses' }, { name: COURSE_LINKS[`/courses/${c.slug}`] ?? c.h1, path: `/courses/${c.slug}` }]} />
          <header className="spec-hero">
            <p className="eyebrow">{c.kicker}</p>
            <h1 className="title">{c.h1}</h1>
            <p className="subtitle muted">{c.answer}</p>
          </header>
        </div>

        <section className="section section--soft">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">이럴 때 맞습니다</h2>
            </div>
            <div className="spec__body">
              <ul className="nc-facts fits">
                {c.fits.map((f) => (
                  <li key={f}>
                    <span className="blue">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">주로 넣는 모듈</h2>
              <p className="body-sm muted">
                {modules.length}개 · 합계 {hours}시간. 귀사 업무를 듣고 빼거나 더합니다.
              </p>
              <a className="arrow" href="/courses/modules">
                모듈 전체 보기
              </a>
            </div>
            <div className="spec__body modules">
              {modules.map((m) => (
                <ModuleCard key={m.id} m={m} />
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">구성 예시</h2>
            </div>
            <div className="spec__body">
              <ul className="nc-facts">
                {c.plans.map((p) => (
                  <li key={p.name}>
                    <span>{p.name}</span>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {c.cases.length > 0 ? (
          <section className="section">
            <div className="wrap spec">
              <div className="spec__head">
                <h2 className="heading">운영 사례</h2>
              </div>
              <div className="spec__body cards">
                {c.cases.map((k) =>
                  k.href ? (
                    <a key={k.company + k.text} className="card" href={k.href}>
                      <span className="module__title">{k.company}</span>
                      <span className="body-sm muted">{k.text}</span>
                      <span className="arrow caption">사례 보기</span>
                    </a>
                  ) : (
                    <div key={k.company + k.text} className="card">
                      <span className="module__title">{k.company}</span>
                      <span className="body-sm muted">{k.text}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section section--soft">
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">자주 묻는 질문</h2>
            </div>
            <div className="spec__body">
              <FaqList items={c.faq} />
              <p className="links-row">
                <span className="eyebrow">함께 볼 페이지</span>
                {c.related.map((href) => (
                  <a key={href} className="arrow" href={href}>
                    {nameOf(href)}
                  </a>
                ))}
              </p>
            </div>
          </div>
        </section>
      </article>
      <CtaBand title="과정표는 메뉴가 아닙니다." sub="출발점입니다. 귀사에 맞게 다시 짭니다." cta={`course-${c.slug}`} />
    </Page>
  )
}
