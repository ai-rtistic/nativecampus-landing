import type { ReactElement } from 'react'
import type { HeadInfo } from './lib/head'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { CaseList, caseListCopy } from './pages/CaseList'
import { CaseDetail } from './pages/CaseDetail'
import { CourseList, courseListCopy } from './pages/CourseList'
import { CourseDetail } from './pages/CourseDetail'
import { Modules, modulesCopy } from './pages/Modules'
import { About } from './pages/About'
import { Privacy } from './pages/Privacy'
import { Brief } from './pages/Brief'
import { brief } from './content/brief'
import { articleLd, breadcrumbLd, courseLd, faqLd, orgLd, profileLd, websiteLd } from './lib/ld'
import { COURSES } from './content/courses'
import { COURSE_LINKS } from './content/courses/links'
import { about } from './content/about'
import { faq } from './content/home'
import { CASES } from './content/cases'

export type Route = HeadInfo & { render: () => ReactElement }

const home: Route = {
  path: '/',
  // 탭에서 잘리지 않게 짧게, 이름은 한글로 (2026-12-03 오너). 숫자는 description과 첫 화면에 있다
  title: '검증된 AI 기업교육 - 네이티브캠퍼스',
  description: '6,000명 이상이 수료한 AI 기업교육. 귀사 업무를 먼저 듣고 커리큘럼을 짜고, 회사 업무를 본뜬 예제로 실습합니다. 전 직원·신입·직무·리더·프로젝트형.',
  jsonLd: [faqLd(faq.items)],
  render: () => <Home />,
}

const caseList: Route = {
  path: '/cases',
  title: caseListCopy.title,
  description: caseListCopy.description,
  jsonLd: [breadcrumbLd([{ name: '고객 사례', path: '/cases' }])],
  render: () => <CaseList />,
}

const caseRoutes: Route[] = CASES.map((c) => ({
  path: `/cases/${c.slug}`,
  title: c.title,
  description: c.description,
  jsonLd: [
    articleLd({ path: `/cases/${c.slug}`, headline: c.h1, description: c.description, about: c.company }),
    breadcrumbLd([
      { name: '고객 사례', path: '/cases' },
      { name: c.company, path: `/cases/${c.slug}` },
    ]),
    faqLd(c.faq),
  ],
  render: () => <CaseDetail c={c} />,
}))

const courseList: Route = {
  path: '/courses',
  title: courseListCopy.title,
  description: courseListCopy.description,
  jsonLd: [breadcrumbLd([{ name: '과정', path: '/courses' }])],
  render: () => <CourseList />,
}

const courseRoutes: Route[] = COURSES.map((c) => {
  const path = `/courses/${c.slug}`
  return {
    path,
    title: c.title,
    description: c.description,
    jsonLd: [
      courseLd({ path, name: c.h1, description: c.description }),
      breadcrumbLd([
        { name: '과정', path: '/courses' },
        { name: COURSE_LINKS[path] ?? c.h1, path },
      ]),
      faqLd(c.faq),
    ],
    render: () => <CourseDetail c={c} />,
  }
})

const modules: Route = {
  path: '/courses/modules',
  title: modulesCopy.title,
  description: modulesCopy.description,
  jsonLd: [breadcrumbLd([{ name: '과정', path: '/courses' }, { name: '모듈 전체', path: '/courses/modules' }])],
  render: () => <Modules />,
}

const aboutRoute: Route = {
  path: '/about',
  title: about.title,
  description: about.description,
  jsonLd: [
    profileLd({ name: about.name, jobTitle: about.jobTitle, image: about.photo, description: about.lede, knowsAbout: about.knowsAbout }),
    breadcrumbLd([{ name: '강사 소개', path: '/about' }]),
  ],
  render: () => <About />,
}

const privacy: Route = {
  path: '/privacy',
  title: '개인정보처리방침 | native campus',
  description: 'native campus(네이티브컴퍼니)의 개인정보처리방침. 문의 양식으로 받는 항목, 보관 기간, 보호책임자 연락처.',
  jsonLd: [],
  render: () => <Privacy />,
}

const briefRoute: Route = {
  path: '/brief',
  title: brief.title,
  description: brief.description,
  jsonLd: [breadcrumbLd([{ name: '회사소개 한 장', path: '/brief' }])],
  render: () => <Brief />,
}

/** 모든 페이지에 운영 조직·사이트 노드를 둔다 — 저자·제공자·소속의 @id 참조가 페이지 안에서 풀리게 */
const withSite = (r: Route): Route => ({ ...r, jsonLd: [orgLd(), websiteLd(), ...r.jsonLd] })

/** 검색에 내보내는 페이지 — sitemap도 이 목록으로 만든다 */
export const ROUTES: Route[] = [home, caseList, ...caseRoutes, courseList, ...courseRoutes, modules, aboutRoute, briefRoute, privacy].map(withSite)

export const NOT_FOUND: Route = {
  path: '/404',
  title: '페이지를 찾을 수 없습니다 | native campus',
  description: '주소가 바뀌었거나 없는 페이지입니다.',
  jsonLd: [],
  noindex: true,
  render: () => <NotFound />,
}

/** 주소 → 페이지. 끝 슬래시와 .html(정적 호스팅이 붙이는 경우)은 떼고 찾는다 */
export const findRoute = (path: string): Route | undefined => {
  const clean = path.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/+$/, '$1') || '/'
  return ROUTES.find((r) => r.path === clean)
}
