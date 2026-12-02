import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { CASE_CARDS } from '../content/cases'

export const caseListCopy = {
  title: 'AI 기업교육 고객 사례 — 기업·기관 9곳의 교육과 결과물 | native campus',
  description: '한화솔루션, 삼성전자 DS부문, 넥슨코리아, 네이버페이, SK E&S 등 9곳에서 진행한 AI 기업교육 사례. 누가, 얼마 동안, 무엇을 만들었는지 회사별로 정리했습니다.',
  h1: '다른 회사는 이렇게 했습니다.',
  lede: '회사마다 대상도, 기간도, 남은 것도 달랐습니다. 공통점은 하나입니다. 상담한 강사가 직접 짜고 직접 가르쳤습니다.',
}

export function CaseList() {
  return (
    <Page tone="paper" current="/cases">
      <div className="wrap">
        <Crumbs items={[{ name: '고객 사례', path: '/cases' }]} />
        <header className="spec-hero">
          <p className="eyebrow">고객 사례</p>
          <h1 className="title">{caseListCopy.h1}</h1>
          <p className="subtitle muted">{caseListCopy.lede}</p>
        </header>
      </div>
      <section className="section section--soft">
        <div className="wrap">
          <div className="nc-bento case-bento">
            {CASE_CARDS.map((c) => (
              <a key={c.slug} href={`/cases/${c.slug}`} className="nc-tile nc-span-2 case-tile">
                <span className="nc-tile__tag">
                  {c.company} · {c.industry}
                </span>
                <p className="case-tile__n">{c.stat.n}</p>
                <p className="caption muted">{c.stat.label}</p>
                <p className="nc-tile__note case-tile__line">{c.line}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="귀사 이야기도 여기서 시작합니다." sub="대상과 업무를 알려 주시면, 강사가 직접 짜서 답합니다." cta="cases" />
    </Page>
  )
}
