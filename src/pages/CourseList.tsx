import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { COURSES } from '../content/courses'
import { CATALOG } from '../data/catalog'

export const courseListCopy = {
  title: '기업 AI 교육 커리큘럼 — 전 직원·직무별·리더 과정 | 네이티브캠퍼스',
  description: '전 직원, 신입, 직무별, 리더, 프로젝트형 AI 교육과 AI 에이전트·클로드·챗GPT·바이브코딩·코덱스·LLM 위키 교육, 제조업·금융권 과정, 부산·경남과 대전·충청 출강. 귀사 업무에 맞춰 다시 짜는 출발점입니다.',
  h1: '기업 AI 교육 커리큘럼',
  lede: '전 직원이 공통으로 배울 과정과 각 부서의 업무를 실습할 과정을 골라 보세요. 교육 시간과 실습 도구는 회사 상황에 맞게 조정합니다.',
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
          <p className="eyebrow">대상별 · 주제별 과정</p>
          <h1 className="title">{courseListCopy.h1}</h1>
          <p className="subtitle muted">{courseListCopy.lede}</p>
          <nav className="links-row" aria-label="교육 기획 자료">
            <a className="arrow" href="/blog/ai-training-plan-2027">전 직원 교육 계획안</a>
            <a className="arrow" href="/blog/ai-training-vendor-questions">교육 업체 비교표</a>
            <a className="arrow" href="/pricing">인원별 견적 기준</a>
          </nav>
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
