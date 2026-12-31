import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { Contact } from '../sections/Contact'
import { CourseShots } from '../sections/CourseShots'
import { FaqList } from '../sections/Faq'
import { ModuleCard } from '../sections/CatalogExplorer'
import { findModule, type CatalogModule } from '../data/catalog'
import { CAPACITY } from '../data/pricing'
import { tutorsFor } from '../lib/cohorts'
import { CASE_CARDS } from '../content/cases'
import { COURSE_LINKS } from '../content/courses/links'
import type { Course } from '../content/courses'
import { PriceLine, Updated } from '../components/PageMeta'

const nameOf = (href: string) => COURSE_LINKS[href] ?? CASE_CARDS.find((c) => `/cases/${c.slug}` === href)?.company + ' 사례'
const short = (title: string) => title.split(' — ')[0]

type DayBlock = NonNullable<Course['day']>['blocks'][number]
const resolve = (b: DayBlock) => {
  const m = b.module ? findModule(b.module) : undefined
  return { ...b, m, name: m ? short(m.title) : (b.label ?? '') }
}

/** 하루 시간표 — 위는 8시간 띠, 아래는 칸마다 배우는 것·실습·남는 것 */
function DayPlan({ day }: { day: NonNullable<Course['day']> }) {
  const blocks = day.blocks.map(resolve)
  const total = blocks.reduce((n, b) => n + b.hours, 0)
  let at = 0
  return (
    <section className="cd-sec" aria-labelledby="day-title">
      <div className="cd-sec__head">
        <h2 id="day-title" className="cd-sec__h">{day.title}</h2>
        <p className="cd-sec__sub">{day.note}</p>
      </div>
      <div className="day">
        <ol className="day__ribbon" aria-label={`${total}시간 순서`}>
          {blocks.map((b, i) => (
            <li key={i} className={`day__seg day__seg--${b.kind}`} style={{ flexGrow: b.hours }}>
              <span className="day__seg-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="day__seg-name">{b.name}</span>
              <span className="day__seg-h">{b.hours}시간</span>
            </li>
          ))}
        </ol>
        <div className="day__scale" aria-hidden="true">
          {Array.from({ length: total + 1 }, (_, h) => (
            <span key={h} style={{ left: `${(h / total) * 100}%` }}>
              {h}h
            </span>
          ))}
        </div>
        <ol className="day__rows">
          {blocks.map((b, i) => {
            const from = at
            at += b.hours
            return (
              <li key={i} className={`day__row day__row--${b.kind}`}>
                <p className="day__when">
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>
                    {from}–{at}시간째
                  </span>
                </p>
                <div className="day__what">
                  <h3>{b.m ? b.m.title : b.name}</h3>
                  {b.m ? (
                    <>
                      <p>{b.m.learn}</p>
                      <p className="muted">실습 · {b.m.practice}</p>
                    </>
                  ) : (
                    <p>{b.text}</p>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/** 하루가 끝나면 손에 남는 것 — 칸마다 결과물 */
function Kit({ day }: { day: NonNullable<Course['day']> }) {
  const items = day.blocks.map(resolve)
  return (
    <section className="cd-sec" aria-labelledby="kit-title">
      <div className="cd-sec__head">
        <h2 id="kit-title" className="cd-sec__h">하루가 끝나면 손에 남는 것</h2>
        <p className="cd-sec__sub">칸마다 결과물이 하나씩 남습니다.</p>
      </div>
      <ol className="kit">
        {items.map((b, i) => (
          <li key={i} className={`kit__item kit__item--${b.kind}`}>
            <span className="kit__n">{String(i + 1).padStart(2, '0')}</span>
            <b>{b.m ? b.m.output : '팀 결과물'}</b>
            <span className="kit__from">{b.name}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** 며칠 더 하면 — 하루 기본에 붙는 모듈 */
function Extend({ ext, day }: { ext: NonNullable<Course['extend']>; day?: Course['day'] }) {
  const mods = ext.moduleIds.map((id) => findModule(id)!).filter(Boolean) as CatalogModule[]
  const base = day?.blocks.map(resolve) ?? []
  return (
    <section className="cd-sec" aria-labelledby="ext-title">
      <div className="cd-sec__head">
        <h2 id="ext-title" className="cd-sec__h">{ext.title}</h2>
        <p className="cd-sec__sub">{ext.note}</p>
      </div>
      <ol className="path">
        <li className="path__step path__step--base">
          <span className="path__tag">기본</span>
          <b>{base.length ? `하루 ${base.reduce((n, b) => n + b.hours, 0)}시간` : '기본 구성'}</b>
          <span>{base.length ? '위 시간표 그대로' : '위 모듈에서 골라'}</span>
        </li>
        {mods.map((m) => (
          <li key={m.id} className="path__step">
            <span className="path__tag">더하기 · {m.hours}시간</span>
            <b>{short(m.title)}</b>
            <span>{m.output}</span>
          </li>
        ))}
        {ext.end ? (
          <li className="path__step path__step--end">
            <span className="path__tag">{ext.end.tag}</span>
            <b>{ext.end.title}</b>
            <span>{ext.end.text}</span>
          </li>
        ) : null}
      </ol>
      <p className="cd-sec__note">
        모듈 시간은 강의와 따라 하는 실습만 셉니다. 그 밖의 시간에는 각자 직접 만들어 보고, 강사와 기술 튜터가 자리를 돌며 봐 줍니다.
      </p>
      {ext.example ? (
        <p className="path__eg">
          {ext.example.text}{' '}
          {ext.example.href ? (
            <a className="arrow" href={ext.example.href}>
              사례 보기
            </a>
          ) : null}
        </p>
      ) : null}
    </section>
  )
}

/** 인원에 맞춰 붙는 기술 튜터 — 견적 계산과 같은 규칙(tutorsFor) */
function Tutors() {
  const sizes = [15, 35, CAPACITY.lecture]
  const max = tutorsFor(CAPACITY.lecture)
  return (
    <section className="cd-sec" aria-labelledby="tutor-title">
      <div className="cd-sec__head">
        <h2 id="tutor-title" className="cd-sec__h">인원이 늘면 튜터가 늘어납니다</h2>
        <p className="cd-sec__sub">
          강사 한 명이 앞에서 가르치는 동안, 기술 튜터가 자리를 돌며 막힌 실습을 풉니다. 한 차수는 {CAPACITY.lecture}명이 기준입니다.
        </p>
      </div>
      <ul className="tutors">
        {sizes.map((n) => {
          const t = tutorsFor(n)
          return (
            <li key={n}>
              <span className="tutors__n">{n}명까지</span>
              <span className="tutors__dots" aria-hidden="true">
                {Array.from({ length: max }, (_, i) => (
                  <i key={i} className={i < t ? 'on' : ''} />
                ))}
              </span>
              <b>튜터 {t}명</b>
            </li>
          )
        })}
      </ul>
      <p className="cd-sec__note">
        15명까지 1명, 35명까지 2명, {CAPACITY.lecture}명까지 {max}명이 붙습니다. {CAPACITY.lecture}명을 조금 넘으면 한 차수로 맞출 수 있고 많이 넘으면 차수를 나눕니다. 인원을 적어 문의해 주세요.
      </p>
    </section>
  )
}

/** 직무별 실습 예시 — 넓은 화면은 표, 좁은 화면은 직무마다 한 묶음 */
function Roles({ r }: { r: NonNullable<Course['roles']> }) {
  const [first, second] = r.head ?? ['직무', '손이 많이 가는 일']
  return (
    <section className="cd-sec" aria-labelledby="roles-title">
      <div className="cd-sec__head">
        <h2 id="roles-title" className="cd-sec__h">{r.title}</h2>
        <p className="cd-sec__sub">{r.note}</p>
      </div>
      <table className="roles">
        <thead>
          <tr>
            <th scope="col">{first}</th>
            <th scope="col">{second}</th>
            <th scope="col">실습</th>
            <th scope="col">남는 것</th>
          </tr>
        </thead>
        <tbody>
          {r.rows.map((x) => (
            <tr key={x.role}>
              <th scope="row">{x.role}</th>
              <td data-label={second}>{x.now}</td>
              <td data-label="실습">{x.practice}</td>
              <td data-label="남는 것">{x.output}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

/** 실제로 만든 결과물의 전후 — 값은 링크한 사례 페이지에 있다 */
function Results({ r }: { r: NonNullable<Course['results']> }) {
  return (
    <section className="cd-sec" aria-labelledby="results-title">
      <div className="cd-sec__head">
        <h2 id="results-title" className="cd-sec__h">{r.title}</h2>
        <p className="cd-sec__sub">{r.note}</p>
      </div>
      <ul className="results">
        {r.rows.map((x) => (
          <li key={x.company + x.task}>
            <span className="results__who">{x.company}</span>
            <b className="results__task">{x.task}</b>
            <p className="results__ba">
              <span>
                <small>전</small> {x.before}
              </span>
              <strong>
                <small>후</small> {x.after}
              </strong>
            </p>
            <a className="arrow caption" href={x.href} aria-label={`${x.company} 사례 보기`}>
              사례 보기
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 교육 전에 확인하는 것 — 질문과 그 답에 따라 바꾸는 것 */
function Prep({ p }: { p: NonNullable<Course['prep']> }) {
  return (
    <section className="cd-sec" aria-labelledby="prep-title">
      <div className="cd-sec__head">
        <h2 id="prep-title" className="cd-sec__h">{p.title}</h2>
        <p className="cd-sec__sub">{p.note}</p>
      </div>
      <ul className="rules">
        {p.rows.map((x) => (
          <li key={x.ask}>
            <b>{x.ask}</b>
            <span>{x.why}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 회사가 쓰는 AI 도구별 실습 — 그 도구의 과정 페이지가 있으면 링크 */
function Tools({ t }: { t: NonNullable<Course['tools']> }) {
  return (
    <section className="cd-sec" aria-labelledby="tools-title">
      <div className="cd-sec__head">
        <h2 id="tools-title" className="cd-sec__h">{t.title}</h2>
        <p className="cd-sec__sub">{t.note}</p>
      </div>
      <ul className="rules">
        {t.rows.map((x) => (
          <li key={x.ask}>
            <b>{x.ask}</b>
            <span>
              {x.why}
              {x.href ? (
                <>
                  {' '}
                  <a className="arrow" href={x.href}>
                    {nameOf(x.href)}
                  </a>
                </>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** 문의 전에 혼자 해 볼 수 있는 공개 실습 */
function Tryout({ t }: { t: NonNullable<Course['tryout']> }) {
  return (
    <section className="cd-sec" aria-labelledby="try-title">
      <div className="cd-sec__head">
        <h2 id="try-title" className="cd-sec__h">{t.title}</h2>
        <p className="cd-sec__sub">{t.text}</p>
      </div>
      <p className="links-row" style={{ marginTop: 0 }}>
        {t.links.map((l) => (
          <a key={l.href} className="arrow" href={l.href}>
            {l.label}
          </a>
        ))}
      </p>
    </section>
  )
}

/** 과제를 데이터 사정으로 나눈 기록 — 막대 길이가 과제 수 */
function DataCheck({ d }: { d: NonNullable<Course['dataCheck']> }) {
  const max = Math.max(...d.rows.map((x) => x.n))
  return (
    <section className="cd-sec" aria-labelledby="data-title">
      <div className="cd-sec__head">
        <h2 id="data-title" className="cd-sec__h">{d.title}</h2>
        <p className="cd-sec__sub">{d.note}</p>
      </div>
      <ul className="dcheck">
        {d.rows.map((x) => (
          <li key={x.label}>
            <b>{x.label}</b>
            <span className="dcheck__bar">
              <i style={{ width: `${(x.n / max) * 100}%` }} aria-hidden="true" />
              <span>{x.n}개</span>
            </span>
            <span className="dcheck__todo">{x.todo}</span>
          </li>
        ))}
      </ul>
      <p className="cd-sec__note">
        <a className="arrow" href={d.href}>{d.source}</a>
      </p>
    </section>
  )
}

/** 업종 규정과 실습 — 원문 링크를 같이 둔다 */
function Rules({ r }: { r: NonNullable<Course['rules']> }) {
  return (
    <section className="cd-sec" aria-labelledby="rules-title">
      <div className="cd-sec__head">
        <h2 id="rules-title" className="cd-sec__h">{r.title}</h2>
        <p className="cd-sec__sub">{r.note}</p>
      </div>
      <ul className="rules">
        {r.rows.map((x) => (
          <li key={x.rule}>
            <b>{x.rule}</b>
            <span>{x.practice}</span>
          </li>
        ))}
      </ul>
      <p className="cd-sec__note">
        출처 · <a href={r.href} target="_blank" rel="noopener noreferrer">{r.source}</a>. 귀사에 적용되는 범위는 준법 · 보안 부서에서 확인해 주세요.
      </p>
    </section>
  )
}

export function CourseDetail({ c }: { c: Course }) {
  const modules = c.moduleIds.map((id) => findModule(id)!).filter(Boolean)
  // 아래 '더하기'에 나오는 모듈은 위 목록에서 뺀다 — 같은 모듈이 두 번 보이고 시간 합계가 과정 길이를 넘던 문제 (2026-12-06 HR 관점 점검)
  const added = new Set(c.extend?.moduleIds ?? [])
  const baseModules = modules.filter((m) => !added.has(m.id))
  const shown = new Set([...(c.day?.blocks.map((b) => b.module) ?? []), ...(c.extend?.moduleIds ?? [])])
  const rest = modules.filter((m) => !shown.has(m.id))
  return (
    <Page tone="paper" current="/courses" contact="#contact">
      <article>
        <div className="wrap">
          <Crumbs items={[{ name: '과정', path: '/courses' }, { name: COURSE_LINKS[`/courses/${c.slug}`] ?? c.h1, path: `/courses/${c.slug}` }]} />
          <header className="spec-hero story-hero">
            <p className="eyebrow">{c.kicker}</p>
            <h1 className="title">{c.h1}</h1>
            <p className="subtitle muted">{c.answer}</p>
            <Updated />
          </header>
          {c.facts ? (
            <dl className="cd-facts">
              {c.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <PriceLine />
        </div>

        <div className="wrap cd">
          <section className="cd-sec" aria-labelledby="fits-title">
            <div className="cd-sec__head">
              <h2 id="fits-title" className="cd-sec__h">이럴 때 맞습니다</h2>
            </div>
            <ul className="fits-grid">
              {c.fits.map((f, i) => (
                <li key={f}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <CourseShots c={c} />

          {c.roles ? <Roles r={c.roles} /> : null}
          {c.results ? <Results r={c.results} /> : null}
          {c.tools ? <Tools t={c.tools} /> : null}
          {c.prep ? <Prep p={c.prep} /> : null}
          {c.dataCheck ? <DataCheck d={c.dataCheck} /> : null}
          {c.rules ? <Rules r={c.rules} /> : null}

          {(!c.day || c.plansTitle) && (
            <section className="cd-sec" aria-labelledby="plans-title">
              <div className="cd-sec__head">
                <h2 id="plans-title" className="cd-sec__h">{c.plansTitle ?? '구성 예시'}</h2>
              </div>
              <ul className="nc-facts">
                {c.plans.map((p) => (
                  <li key={p.name}>
                    <span>{p.name}</span>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {c.day ? (
            <>
              <DayPlan day={c.day} />
              <Kit day={c.day} />
            </>
          ) : (
            <section className="cd-sec" aria-labelledby="mods-title">
              <div className="cd-sec__head">
                <h2 id="mods-title" className="cd-sec__h">주로 넣는 모듈</h2>
                <p className="cd-sec__sub">모듈마다 시간이 적혀 있습니다. 귀사 업무와 교육 시간에 맞춰 이 가운데서 고르고, 필요하면 더합니다.</p>
              </div>
              <div className="modules">
                {baseModules.map((m) => (
                  <ModuleCard key={m.id} m={m} />
                ))}
              </div>
            </section>
          )}

          {c.extend ? <Extend ext={c.extend} day={c.day} /> : null}

          {rest.length > 0 && c.day ? (
            <section className="cd-sec" aria-labelledby="more-title">
              <div className="cd-sec__head">
                <h2 id="more-title" className="cd-sec__h">그 밖에 넣을 수 있는 모듈</h2>
                <p className="cd-sec__sub">업무와 시간을 듣고 더합니다.</p>
              </div>
              <ul className="chips">
                {rest.map((m) => (
                  <li key={m.id} className="nc-chip">
                    {short(m.title)} · {m.hours}시간
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {c.tryout ? <Tryout t={c.tryout} /> : null}

          <Tutors />

          {c.cases.length > 0 ? (
            <section className="cd-sec" aria-labelledby="cases-title">
              <div className="cd-sec__head">
                <h2 id="cases-title" className="cd-sec__h">운영한 곳</h2>
              </div>
              <div className="cards">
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
            </section>
          ) : null}

          <section className="cd-sec" aria-labelledby="faq-title">
            <div className="cd-sec__head">
              <h2 id="faq-title" className="cd-sec__h">자주 묻는 질문</h2>
            </div>
            <div>
              <FaqList items={c.faq} />
              <p className="links-row">
                <span className="eyebrow">함께 볼 페이지</span>
                {c.related.map((href) => (
                  <a key={href} className="arrow" href={href}>
                    {nameOf(href)}
                  </a>
                ))}
                <a className="arrow" href="/courses/modules">
                  모듈 전체 보기
                </a>
              </p>
            </div>
          </section>
        </div>
      </article>
      <Contact topic={COURSE_LINKS[`/courses/${c.slug}`] ?? c.h1} title="과정표는 출발점입니다." sub="대상과 업무를 알려 주시면, 귀사에 맞게 다시 짜서 답합니다." />
    </Page>
  )
}
