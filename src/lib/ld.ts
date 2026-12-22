/** 구조화 데이터(JSON-LD) — 검색·AI 답변이 읽는 회사·사이트·경로·FAQ 정보 */
import { BRAND, BRAND_DEF, BRAND_EN, COMPANY, SITE } from '../data/site'
import { urlOf } from './head'

export const ORG_ID = `${SITE}/#organization`
export const WEBSITE_ID = `${SITE}/#website`

/** '서울특별시 용산구 원효로 115' → 시·도 / 시·군·구 / 나머지 (리치 결과 테스트가 addressLocality를 권한다). 우편번호는 기록에 없어 넣지 않는다 */
const postalAddress = (full: string) => {
  const [region, locality, ...street] = full.split(' ')
  return { '@type': 'PostalAddress', streetAddress: street.join(' '), addressLocality: locality, addressRegion: region, addressCountry: 'KR' }
}

/** 다른 노드가 운영 조직을 가리킬 때 — @id에 이름·주소를 같이 둔다(@id를 풀지 않는 검사기도 이름을 읽게) */
const orgRef = () => ({ '@type': 'Organization', '@id': ORG_ID, name: BRAND, url: SITE })

/** 페이지 날짜 — 프리렌더가 git 기록에서 읽어 넣는다(scripts/prerender.mjs). 시간대가 붙은 ISO 8601 (예: 2026-12-02T23:14:05+09:00) */
export type PageDates = { published?: string; modified?: string }

export const orgLd = (): object => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'EducationalOrganization'],
  '@id': ORG_ID,
  name: BRAND,
  alternateName: BRAND_EN,
  url: SITE,
  logo: `${SITE}/icon-512.png`,
  // 리치 결과 테스트가 지역 업체·회사 항목에 선택값 image를 권한다 (2026-12-04)
  image: `${SITE}/og/default.png`,
  description: BRAND_DEF,
  knowsAbout: ['AI 기업교육', '생성형 AI', 'AI 에이전트', 'Claude', 'ChatGPT', '바이브코딩'],
  areaServed: 'KR',
  telephone: COMPANY.tel,
  email: COMPANY.email,
  address: postalAddress(COMPANY.address),
  parentOrganization: { '@type': 'Organization', name: COMPANY.name, url: COMPANY.url },
})

export const websiteLd = (): object => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: BRAND,
  alternateName: BRAND_EN,
  url: SITE,
  description: BRAND_DEF,
  inLanguage: 'ko-KR',
  publisher: { '@id': ORG_ID },
})

export const breadcrumbLd = (items: { name: string; path: string }[]): object => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: '처음', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: urlOf(it.path),
  })),
})

export const faqLd = (items: { q: string; a: string }[]): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const articleLd = (a: { path: string; headline: string; description: string; about?: string; image?: string; dates?: PageDates }): object => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.headline,
  description: a.description,
  mainEntityOfPage: urlOf(a.path),
  inLanguage: 'ko-KR',
  ...(a.image ? { image: `${SITE}${a.image}` } : {}),
  ...(a.dates?.published ? { datePublished: a.dates.published } : {}),
  ...(a.dates?.modified ? { dateModified: a.dates.modified } : {}),
  author: orgRef(),
  publisher: { ...orgRef(), logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } },
  isPartOf: { '@id': WEBSITE_ID },
  ...(a.about ? { about: { '@type': 'Organization', name: a.about } } : {}),
})

/** 블로그 글 (2026-12-09) — Article보다 좁은 BlogPosting. 그림은 글의 첫 그림, 태그는 keywords */
export const blogPostingLd = (a: { path: string; headline: string; description: string; image?: string; keywords: string[]; dates?: PageDates }): object => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: a.headline,
  description: a.description,
  mainEntityOfPage: urlOf(a.path),
  url: urlOf(a.path),
  inLanguage: 'ko-KR',
  ...(a.image ? { image: /^https?:/.test(a.image) ? a.image : `${SITE}${a.image}` } : {}),
  ...(a.keywords.length ? { keywords: a.keywords } : {}),
  ...(a.dates?.published ? { datePublished: a.dates.published } : {}),
  ...(a.dates?.modified ? { dateModified: a.dates.modified } : {}),
  author: orgRef(),
  publisher: { ...orgRef(), logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } },
  isPartOf: { '@id': WEBSITE_ID },
})

/**
 * 유료 교육이라는 것만 — 과정·서비스가 같이 쓴다. 구글 과정 정보는 offers.category가 필수라 남기고,
 * 가격(price·priceSpecification)은 넣지 않는다 (2026-12-05 오너: 견적은 사이트에 비공개)
 */
const trainingOffer = () => ({
  '@type': 'Offer',
  category: 'Paid',
  url: `${SITE}/pricing`,
  description: '교육 시간과 인원에 따라 붙는 기술 튜터 수, 출강 여부로 정합니다. 금액은 문의 후 견적서로 드립니다.',
})

/** 비용 페이지 — 무엇을 하고 비용이 어떻게 정해지는지 */
export const serviceLd = (): object => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '기업 AI 교육',
  serviceType: 'AI 기업교육',
  url: urlOf('/pricing'),
  provider: orgRef(),
  areaServed: { '@type': 'Country', name: '대한민국' },
  offers: trainingOffer(),
})

/**
 * 과정 — 구글 '과정 정보'가 요구하는 offers(유료)와 hasCourseInstance(수업 방식·시간)를 채운다.
 * 수업 방식은 홈 FAQ대로 대면이 기본, 온라인도 된다. 가격은 넣지 않는다.
 */
export const courseLd = (c: {
  path: string
  name: string
  description: string
  /** 기본 구성 한 번의 시간(시간 단위) */
  hours?: number
  audience?: string
  teaches?: string[]
  syllabus?: { name: string; hours: number; description?: string }[]
}): object => {
  const workload = c.hours ? `PT${c.hours}H` : undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.name,
    description: c.description,
    url: urlOf(c.path),
    inLanguage: 'ko-KR',
    provider: orgRef(),
    ...(c.audience ? { audience: { '@type': 'Audience', audienceType: c.audience } } : {}),
    ...(c.teaches?.length ? { teaches: c.teaches } : {}),
    ...(c.syllabus?.length
      ? {
          syllabusSections: c.syllabus.map((s) => ({
            '@type': 'Syllabus',
            name: s.name,
            timeRequired: `PT${s.hours}H`,
            ...(s.description ? { description: s.description } : {}),
          })),
        }
      : {}),
    // isAccessibleForFree는 넣지 않는다 — false면 구글이 페이지 글을 유료(페이월) 콘텐츠로 읽는다. 유료인 것은 교육이고 offers가 말한다
    offers: [trainingOffer()],
    hasCourseInstance: (['Onsite', 'Online'] as const).map((courseMode) => ({
      '@type': 'CourseInstance',
      courseMode,
      ...(workload ? { courseWorkload: workload } : {}),
      inLanguage: 'ko-KR',
    })),
  }
}

/** 목록 페이지 — 과정·사례 주소를 순서대로. 구글 과정 목록(캐러셀)과 AI 답변이 하위 페이지를 한 번에 찾는다 */
export const itemListLd = (items: { name: string; path: string }[]): object => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: urlOf(it.path) })),
})

export const profileLd = (p: { name: string; jobTitle: string; image: string; description: string; knowsAbout: string[] }): object => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: urlOf('/about'),
  inLanguage: 'ko-KR',
  mainEntity: {
    '@type': 'Person',
    name: p.name,
    jobTitle: p.jobTitle,
    image: `${SITE}${p.image}`,
    description: p.description,
    knowsAbout: p.knowsAbout,
    worksFor: { '@id': ORG_ID },
  },
})
