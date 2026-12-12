import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { COURSES } from '../content/courses'
import { CATALOG } from '../data/catalog'

export const courseListCopy = {
  title: 'AI 기업교육 과정 — 대상별·주제별 커리큘럼 | 네이티브캠퍼스',
  description: '전 직원, 신입, 직무별, 리더, 프로젝트형 AI 교육과 AI 에이전트·클로드·챗GPT·바이브코딩·코덱스·LLM 위키 교육, 제조업·금융권 과정, 부산·경남과 대전·충청 출강. 귀사 업무에 맞춰 다시 짜는 출발점입니다.',
  h1: '과정표는 메뉴가 아닙니다.',
  lede: '출발점입니다. 누구를 가르칠지, 어떤 도구를 쓸지에서 시작해 귀사에 맞게 다시 짭니다.',
}

export function CourseList() {
  const groups = [
    { title: '대상별', items: COURSES.filter((c) => c.kind === 'audience') },
    { title: '주제 · 도구별', items: COURSES.filter((c) => c.kind === 'topic') },
    { title: '업종별', items: COURSES.filter((c) => c.kind === 'industry') },
    { title: '지역 출강', items: COURSES.filter((c) => c.kind === 'region') },
  ]
  return (
    <Page tone="paper" current="/courses">
      <div className="wrap">
        <Crumbs items={[{ name: '과정', path: '/courses' }]} />
        <header className="spec-hero">
          <p className="eyebrow">AI 기업교육 과정</p>
          <h1 className="title">{courseListCopy.h1}</h1>
          <p className="subtitle muted">{courseListCopy.lede}</p>
        </header>
      </div>
      {groups.map((g, i) => (
        <section key={g.title} className={`section${i === 0 ? ' section--soft' : ''}`}>
          <div className="wrap spec">
            <div className="spec__head">
              <h2 className="heading">{g.title}</h2>
            </div>
            <div className="spec__body cards">
              {g.items.map((c) => (
                <a key={c.slug} className="card" href={`/courses/${c.slug}`}>
                  <span className="caption muted">{c.kicker}</span>
                  <span className="module__title">{c.h1}</span>
                  <span className="body-sm muted">{c.answer.split('. ')[0]}.</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="section section--soft">
        <div className="wrap spec">
          <div className="spec__head">
            <h2 className="heading">모듈 전체</h2>
          </div>
          <div className="spec__body">
            <a className="card" href="/courses/modules">
              <span className="module__title">모듈 {CATALOG.length}개 전체 보기</span>
              <span className="body-sm muted">트랙별로 배우는 것, 실습, 결과물을 적었습니다.</span>
            </a>
          </div>
        </div>
      </section>
      <CtaBand title="어디서 시작할지 모르셔도 됩니다." sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다." cta="courses" />
    </Page>
  )
}
