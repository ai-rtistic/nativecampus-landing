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
import { Thanks } from './pages/Thanks'
import { Pricing, pricingAnswer } from './pages/Pricing'
import { pricingCopy } from './content/pricing'
import { articleLd, blogPostingLd, breadcrumbLd, courseLd, faqLd, itemListLd, orgLd, profileLd, serviceLd, websiteLd, type PageDates } from './lib/ld'
import { findModule } from './data/catalog'
import type { Course } from './content/courses'
import { COURSES } from './content/courses'
import { COURSE_LINKS } from './content/courses/links'
import { about } from './content/about'
import { contact, faq } from './content/home'
import { CASES } from './content/cases'
import { POSTS, type Post } from './content/blog'
import { BlogList, blogListCopy } from './pages/BlogList'
import { BlogPost } from './pages/BlogPost'
import { ShopList, ShopProduct, ShopSearch } from './pages/practice/Shop'
import { Partner } from './pages/practice/Partner'
import { PARTNER_PATH } from './content/practice/partner'
import { CATEGORIES, PRODUCTS, SHOP, paginate, reviewsOf, shopPath } from './content/practice/shop'

export type Route = HeadInfo & {
  render: () => ReactElement
  /** 이 페이지 내용이 사는 파일·폴더 — 프리렌더가 git 기록에서 발행일·수정일을 읽는다(sitemap lastmod, Article 날짜) */
  sources: string[]
  /** 날짜가 들어가는 구조화 데이터 — 있으면 프리렌더가 jsonLd 대신 이것을 쓴다 */
  ldFor?: (d: PageDates) => object[]
  /** 발행일을 git 대신 글에 적힌 날짜로 (블로그) — 프리렌더가 이 값을 쓴다 */
  published?: string
}

const home: Route = {
  path: '/',
  // 탭에서 잘리지 않게 짧게, 이름은 한글로 (2026-12-03 오너). 숫자는 description과 첫 화면에 있다
  title: '기업 AI 교육 | 네이티브캠퍼스',
  description: '네이티브캠퍼스의 기업 AI 교육은 전 직원 생성형 AI 기초부터 직무별 업무 자동화, AI 에이전트 실습까지 다룹니다. 6,000명 이상이 수료한 교육의 커리큘럼과 기업 사례, 견적 기준을 확인하세요.',
  jsonLd: [faqLd(faq.items)],
  sources: ['src/content/home.ts', 'src/sections'],
  render: () => <Home />,
}

const caseList: Route = {
  path: '/cases',
  title: caseListCopy.title,
  description: caseListCopy.description,
  jsonLd: [
    breadcrumbLd([{ name: '고객 사례', path: '/cases' }]),
    itemListLd(CASES.map((c) => ({ name: `${c.company} AI 교육 사례`, path: `/cases/${c.slug}` }))),
  ],
  sources: ['src/pages/CaseList.tsx', 'src/content/cases'],
  render: () => <CaseList />,
}

const caseRoutes: Route[] = CASES.map((c) => {
  const path = `/cases/${c.slug}`
  const ld = (dates?: PageDates) => [
    articleLd({ path, headline: c.h1, description: c.description, about: c.company, image: c.hero?.src, dates }),
    breadcrumbLd([
      { name: '고객 사례', path: '/cases' },
      { name: c.company, path },
    ]),
    faqLd(c.faq),
  ]
  return {
    path,
    title: c.title,
    description: c.description,
    jsonLd: ld(),
    ldFor: ld,
    ogType: 'article',
    // 공유 카드 — 사례 사진을 1200×630으로 자른 것(scripts/og/render.py)
    image: c.hero ? { src: `/og/cases/${c.slug}.jpg`, w: 1200, h: 630, alt: `${c.hero.alt} (AI로 재구성한 이미지)` } : undefined,
    sources: [`src/content/cases/${c.slug}.ts`, `public/images/cases/${c.slug}`],
    render: () => <CaseDetail c={c} />,
  }
})

const courseList: Route = {
  path: '/courses',
  title: courseListCopy.title,
  description: courseListCopy.description,
  jsonLd: [
    breadcrumbLd([{ name: '과정', path: '/courses' }]),
    itemListLd(COURSES.map((c) => ({ name: COURSE_LINKS[`/courses/${c.slug}`] ?? c.h1, path: `/courses/${c.slug}` }))),
  ],
  sources: ['src/pages/CourseList.tsx', 'src/content/courses'],
  render: () => <CourseList />,
}

/** 과정 구조화 데이터 재료 — 시간표가 있으면 그 칸들(모듈)이 강의 계획, 없으면 과정에 적은 기본 시간 */
const short = (title: string) => title.split(' — ')[0]
const courseFacts = (c: Course) => {
  const blocks = c.day?.blocks.map((b) => {
    const m = b.module ? findModule(b.module) : undefined
    return { name: m ? short(m.title) : (b.label ?? '팀 과제'), hours: b.hours, description: m ? m.learn : b.text }
  })
  return {
    hours: blocks ? blocks.reduce((n, b) => n + b.hours, 0) : c.hours,
    syllabus: blocks,
    audience: c.facts?.find((f) => f.label === '대상')?.value,
    teaches: c.moduleIds.map((id) => findModule(id)).filter((m) => m !== undefined).map((m) => short(m.title)),
  }
}

const courseRoutes: Route[] = COURSES.map((c) => {
  const path = `/courses/${c.slug}`
  return {
    path,
    title: c.title,
    description: c.description,
    jsonLd: [
      courseLd({ path, name: c.h1, description: c.description, ...courseFacts(c) }),
      breadcrumbLd([
        { name: '과정', path: '/courses' },
        { name: COURSE_LINKS[path] ?? c.h1, path },
      ]),
      faqLd(c.faq),
    ],
    sources: [`src/content/courses/${c.slug}.ts`],
    render: () => <CourseDetail c={c} />,
  }
})

const modules: Route = {
  path: '/courses/modules',
  title: modulesCopy.title,
  description: modulesCopy.description,
  jsonLd: [breadcrumbLd([{ name: '과정', path: '/courses' }, { name: '모듈 전체', path: '/courses/modules' }])],
  sources: ['src/pages/Modules.tsx', 'src/data/catalog.gen.ts'],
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
  sources: ['src/content/about.ts', 'src/pages/About.tsx'],
  render: () => <About />,
}

const privacy: Route = {
  path: '/privacy',
  title: '개인정보처리방침 | 네이티브캠퍼스',
  description: '네이티브캠퍼스(네이티브컴퍼니)의 개인정보처리방침. 문의 양식으로 받는 항목, 보관 기간, 보호책임자 연락처.',
  jsonLd: [],
  sources: ['src/pages/Privacy.tsx'],
  render: () => <Privacy />,
}

/** 비용 페이지 (2026-12-04) — '기업 AI 교육 비용' 검색어. 2026-12-05부터 금액 없이 비용이 정해지는 방식만 */
const pricingRoute: Route = {
  path: '/pricing',
  title: pricingCopy.title,
  description: pricingCopy.description,
  jsonLd: [serviceLd(), breadcrumbLd([{ name: '교육 비용', path: '/pricing' }]), faqLd([{ q: '기업 AI 교육 비용은 어떻게 정해지나요?', a: pricingAnswer() }, ...pricingCopy.faq])],
  sources: ['src/content/pricing.ts', 'src/pages/Pricing.tsx', 'src/data/pricing.ts'],
  render: () => <Pricing />,
}

/**
 * 블로그 (2026-12-09) — 목록 /blog와 글 /blog/<주소>. 글이 하나도 없으면 주소를 만들지 않는다.
 * 발행일은 글 머리말의 날짜(한국 시각 오전 9시), 수정일은 git. 공유 카드는 글에 ogImage가 있을 때만 그 그림
 */
export const blogRoutes = (posts: Post[]): Route[] => {
  if (!posts.length) return []
  const list: Route = {
    path: '/blog',
    title: blogListCopy.title,
    description: blogListCopy.description,
    jsonLd: [breadcrumbLd([{ name: '블로그', path: '/blog' }]), itemListLd(posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })))],
    sources: ['src/pages/BlogList.tsx', 'src/content/blog/posts'],
    render: () => <BlogList posts={posts} />,
  }
  const one = (p: Post): Route => {
    const path = `/blog/${p.slug}`
    const firstImg = p.blocks.find((b) => b.t === 'img')
    const ld = (dates?: PageDates) => [
      blogPostingLd({ path, headline: p.title, description: p.description, image: p.ogImage ?? (firstImg?.t === 'img' ? firstImg.src : undefined), keywords: p.tags, dates }),
      breadcrumbLd([
        { name: '블로그', path: '/blog' },
        { name: p.title, path },
      ]),
      ...(p.faq.length ? [faqLd(p.faq)] : []),
    ]
    return {
      path,
      title: `${p.seoTitle ?? p.title} | 네이티브캠퍼스`,
      description: p.description,
      jsonLd: ld(),
      ldFor: ld,
      ogType: 'article',
      image: p.ogImage ? { src: p.ogImage, w: 1200, h: 630, alt: p.title } : undefined,
      published: `${p.date}T09:00:00+09:00`,
      sources: [`src/content/blog/posts/${p.slug}.md`, `public/blog/${p.slug}`],
      render: () => <BlogPost p={p} others={posts} />,
    }
  }
  return [list, ...posts.map(one)]
}

/** 모든 페이지에 운영 조직·사이트 노드를 둔다 — 저자·제공자·소속의 @id 참조가 페이지 안에서 풀리게 */
const withSite = (r: Route): Route => ({
  ...r,
  jsonLd: [orgLd(), websiteLd(), ...r.jsonLd],
  ldFor: r.ldFor ? (d) => [orgLd(), websiteLd(), ...r.ldFor!(d)] : undefined,
})

/** 검색에 내보내는 페이지 — sitemap도 이 목록으로 만든다 */
export const ROUTES: Route[] = [home, caseList, ...caseRoutes, courseList, ...courseRoutes, modules, pricingRoute, aboutRoute, ...blogRoutes(POSTS), privacy].map(withSite)

export const NOT_FOUND: Route = {
  path: '/404',
  title: '페이지를 찾을 수 없습니다 | 네이티브캠퍼스',
  description: '주소가 바뀌었거나 없는 페이지입니다.',
  jsonLd: [],
  sources: [],
  noindex: true,
  render: () => <NotFound />,
}

/**
 * 문의 접수 완료 (2026-12-07) — 폼을 보내면 옮겨 오는 주소. Google Ads가 '견적 요청 후 표시되는 페이지'로 전환을 센다.
 * 프리렌더는 해서 직접 열어도 404가 아니지만, 검색에는 내보내지 않는다: noindex, ROUTES 밖이라 sitemap·rss·llms.txt·IndexNow에서 빠진다
 */
export const THANKS: Route = {
  path: '/thanks',
  title: '문의 접수 완료 | 네이티브캠퍼스',
  description: `${contact.thanks.title} ${contact.thanks.body}`,
  jsonLd: [],
  sources: [],
  noindex: true,
  render: () => <Thanks />,
}

/**
 * 크롤링 연습용 가상 쇼핑몰 (2026-12-11, 유튜브 3편 실습 3) — 목록·카테고리·쪽·상세·검색을 모두 프리렌더한다.
 * noindex에 ROUTES 밖이라 sitemap·rss·llms.txt·IndexNow에서 빠진다. robots.txt로는 막지 않는다(수집 실습 대상)
 */
const shopRoute = (path: string, title: string, render: () => ReactElement): Route => ({
  path,
  title: `${title} | ${SHOP.name} (크롤링 연습용 가상 쇼핑몰)`,
  description: `${SHOP.name}은 네이티브캠퍼스 유튜브 수집 실습용 가상 쇼핑몰입니다. 상품과 가격은 모두 가상입니다.`,
  jsonLd: [],
  sources: [],
  noindex: true,
  render,
})
const listRoutes = (category?: string, name = '전체 상품') => {
  const n = category ? PRODUCTS.filter((p) => p.categorySlug === category).length : PRODUCTS.length
  const { pages } = paginate(Array.from({ length: n }), 1, SHOP.perPage)
  return Array.from({ length: pages }, (_, i) => shopRoute(shopPath.list(category, i + 1), i ? `${name} ${i + 1}쪽` : name, () => <ShopList category={category} page={i + 1} />))
}
export const SHOP_ROUTES: Route[] = [
  ...listRoutes(),
  ...CATEGORIES.flatMap((c) => listRoutes(c.slug, c.name)),
  ...PRODUCTS.flatMap((p) => {
    const { pages } = paginate(reviewsOf(p.code), 1, SHOP.reviewsPerPage)
    return [
      shopRoute(shopPath.product(p.slug), p.name, () => <ShopProduct p={p} />),
      ...Array.from({ length: pages - 1 }, (_, i) => shopRoute(`${shopPath.product(p.slug)}/reviews/${i + 2}`, `${p.name} 리뷰 ${i + 2}쪽`, () => <ShopProduct p={p} reviewPage={i + 2} />)),
    ]
  }),
  shopRoute(shopPath.search, '상품 검색', () => <ShopSearch />),
  {
    ...shopRoute(PARTNER_PATH, '', () => <Partner />),
    title: `발주 등록 | ${SHOP.name} 파트너센터 (입력 자동화 연습용 가상 화면)`,
    description: `${SHOP.name} 파트너센터는 네이티브캠퍼스 유튜브 입력 자동화 실습용 가상 화면입니다. 입력한 내용은 브라우저에만 저장됩니다.`,
  },
]

/** 검색에 내보내지 않지만 프리렌더하는 페이지 — 404는 따로 dist/404.html로 쓴다 */
export const UNLISTED: Route[] = [THANKS, ...SHOP_ROUTES]

/** 주소 → 페이지. 끝 슬래시와 .html(정적 호스팅이 붙이는 경우)은 떼고 찾는다 */
export const findRoute = (path: string): Route | undefined => {
  const clean = path.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/+$/, '$1') || '/'
  return ROUTES.find((r) => r.path === clean) ?? UNLISTED.find((r) => r.path === clean)
}
