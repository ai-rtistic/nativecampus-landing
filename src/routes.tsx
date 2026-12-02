import type { ReactElement } from 'react'
import type { HeadInfo } from './lib/head'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { faqLd, orgLd, websiteLd } from './lib/ld'
import { faq } from './content/home'

export type Route = HeadInfo & { render: () => ReactElement }

/** 검색에 내보내는 페이지 — sitemap도 이 목록으로 만든다 */
export const ROUTES: Route[] = [
  {
    path: '/',
    title: 'AI 기업교육 — 현업 강사가 직접 짜는 커리큘럼 | native campus',
    description: '현업 강사가 중간 단계 없이 기업 담당자와 직접 커리큘럼을 짜고 직접 가르칩니다. 전 직원·신입·직무·리더·프로젝트형 AI 교육.',
    jsonLd: [orgLd(), websiteLd(), faqLd(faq.items)],
    render: () => <Home />,
  },
]

export const NOT_FOUND: Route = {
  path: '/404',
  title: '페이지를 찾을 수 없습니다 | native campus',
  description: '주소가 바뀌었거나 없는 페이지입니다.',
  jsonLd: [],
  noindex: true,
  render: () => <NotFound />,
}

export const findRoute = (path: string): Route | undefined => {
  const clean = path !== '/' ? path.replace(/\/+$/, '') : path
  return ROUTES.find((r) => r.path === clean)
}
