import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { Updated } from '../components/PageMeta'
import { FaqList } from '../sections/Faq'
import { CodeBlock } from '../components/Markdown'
import { dayExample, pricingCopy as p } from '../content/pricing'
import { quoteFor } from '../lib/quote'

/** 예시 한 줄 — 견적 구역과 같은 코드(quoteFor)로 튜터 수·계산 시간을 낸다. 금액은 내지 않는다 (2026-12-05) */
export const pricingRows = () =>
  p.examples.map((e) => {
    const r = quoteFor(e.q)
    if (!r.ok) throw new Error(`pricing example ${e.label} is invalid`)
    const mode = e.q.mode === 'onsite' ? '출강' : '비대면'
    return {
      label: e.label,
      when: `${e.q.days}일 × ${e.q.hoursPerDay}시간 · ${mode}`,
      tutors: e.q.mode === 'onsite' ? `${r.tutors}명` : '없음',
      billable: `${r.billableHours}시간${r.minCharged ? ' (최소 시간)' : ''}`,
    }
  })

/** 첫 요약 문단 — 비용 FAQ의 답으로도 쓴다 */
export const pricingAnswer = () => p.answer

function Pairs({ items }: { items: { k: string; v: string }[] }) {
  return (
    <ul className="nc-facts">
      {items.map((it) => (
        <li key={it.k}>
          <span>{it.k}</span>
          <span>{it.v}</span>
        </li>
      ))}
    </ul>
  )
}

function QuoteExample() {
  const { headcount, hoursPerDay } = dayExample
  const result = quoteFor(dayExample)
  if (!result.ok) throw new Error('Invalid onsite quote example')
  const request = `임직원 ${headcount}명 대상 생성형 AI 교육 견적을 부탁드립니다.
희망 일정은 [날짜], 장소는 [지역] 사내 교육장입니다.
하루 ${hoursPerDay}시간 동안 회의록 작성과 엑셀 취합을 실습하고 싶습니다.
사내 자료 대신 가상 파일을 쓰고, 허용 도구는 [도구명]입니다.
강사와 기술 튜터 인원, 시간표, 실습 결과물 예시를 보내 주세요.
출장비와 별도 교안 제작비, AI 계정 비용은 구분해 주세요.`
  return (
    <section className="cd-sec" id="quote-example" aria-labelledby="request-title">
      <div className="cd-sec__head">
        <h2 id="request-title" className="cd-sec__h">{headcount}명 하루 출강 견적 예시</h2>
        <p className="cd-sec__sub">
          하루 {hoursPerDay}시간을 신청하면 강사 1명과 기술 튜터 {result.tutors}명이 함께합니다.
          비대면으로 바꾸면 강사만 진행합니다. 아래 문안에서 날짜, 지역, 도구를 바꿔 같은 조건으로 견적을 받아 보세요.
        </p>
      </div>
      <CodeBlock code={request} />
      <div>
        <a className="arrow" href="/#quote">인원과 일정 정하기</a>
      </div>
    </section>
  )
}

export function Pricing() {
  const rows = pricingRows()
  return (
    <Page tone="paper" current="/pricing">
      <article>
        <div className="wrap">
          <Crumbs items={[{ name: '교육 비용', path: '/pricing' }]} />
          <header className="spec-hero story-hero">
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="title">{p.h1}</h1>
            <p className="subtitle muted">{pricingAnswer()}</p>
            <Updated />
            <nav className="links-row" aria-label="견적 준비">
              <a className="arrow" href="#quote-example">견적 요청문 보기</a>
              <a className="arrow" href="/blog/ai-training-vendor-questions">교육 업체 비교표</a>
            </nav>
          </header>
        </div>

        <div className="wrap cd">
          <QuoteExample />
          <section className="cd-sec" aria-labelledby="rules-title">
            <div className="cd-sec__head">
              <h2 id="rules-title" className="cd-sec__h">
                {p.rulesTitle}
              </h2>
            </div>
            <Pairs items={p.rules} />
          </section>

          <section className="cd-sec" aria-labelledby="examples-title">
            <div className="cd-sec__head">
              <h2 id="examples-title" className="cd-sec__h">
                {p.examplesTitle}
              </h2>
              <p className="cd-sec__sub">{p.examplesSub}</p>
            </div>
            <div className="price-wrap">
              <table className="price-table">
                <thead>
                  <tr>
                    <th scope="col">조건</th>
                    <th scope="col" className="hide-sm">
                      시간
                    </th>
                    <th scope="col" className="num">
                      기술 튜터
                    </th>
                    <th scope="col" className="num">
                      계산 시간
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      <td className="hide-sm">{r.when}</td>
                      <td className="num">
                        <b>{r.tutors}</b>
                      </td>
                      <td className="num">{r.billable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="cd-sec" aria-labelledby="extras-title">
            <div className="cd-sec__head">
              <h2 id="extras-title" className="cd-sec__h">
                {p.extrasTitle}
              </h2>
            </div>
            <Pairs items={p.extras} />
          </section>

          <section className="cd-sec" aria-labelledby="docs-title">
            <div className="cd-sec__head">
              <h2 id="docs-title" className="cd-sec__h">
                {p.docsTitle}
              </h2>
            </div>
            <Pairs items={p.docs} />
          </section>

          <section className="cd-sec" aria-labelledby="faq-title">
            <div className="cd-sec__head">
              <h2 id="faq-title" className="cd-sec__h">
                자주 묻는 질문
              </h2>
            </div>
            <div>
              <FaqList items={p.faq} />
              <p className="links-row">
                <span className="eyebrow">함께 볼 페이지</span>
                <a className="arrow" href="/courses">
                  과정 전체
                </a>
                <a className="arrow" href="/cases">
                  고객 사례
                </a>
              </p>
            </div>
          </section>
        </div>
      </article>
      <CtaBand title={p.ctaTitle} sub={p.ctaSub} cta="pricing" href="/#quote" label="조건 정하기" />
    </Page>
  )
}
