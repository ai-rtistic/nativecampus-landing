import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { ModuleBrowser } from '../sections/CatalogExplorer'
import { CATALOG, TRACKS } from '../data/catalog'

export const modulesCopy = {
  title: `AI 교육 모듈 ${CATALOG.length}개 — 커리큘럼 출발점 전체 | native campus`,
  description: `생성형 AI 기초부터 AI 에이전트, RAG, 데이터 분석, 업무 도구 만들기, 리더 과정까지 ${TRACKS.length}개 트랙 ${CATALOG.length}개 모듈. 모듈마다 배우는 것, 실습, 결과물을 적었습니다.`,
  h1: `모듈 ${CATALOG.length}개. 전부 출발점입니다.`,
  lede: '이 표에서 고르셔도 되고, 고르지 않으셔도 됩니다. 귀사 업무를 들은 강사가 이 중에서 꺼내고, 없으면 새로 짭니다.',
}

export function Modules() {
  return (
    <Page tone="paper" current="/courses">
      <div className="wrap">
        <Crumbs items={[{ name: '과정', path: '/courses' }, { name: '모듈 전체', path: '/courses/modules' }]} />
        <header className="spec-hero">
          <p className="eyebrow">모듈 카탈로그</p>
          <h1 className="title">{modulesCopy.h1}</h1>
          <p className="subtitle muted">{modulesCopy.lede}</p>
        </header>
      </div>
      <section className="section section--soft">
        <div className="wrap">
          <ModuleBrowser />
        </div>
      </section>
      <CtaBand title="과정표는 메뉴가 아닙니다." sub="출발점입니다. 귀사에 맞게 다시 짭니다." cta="modules" />
    </Page>
  )
}
