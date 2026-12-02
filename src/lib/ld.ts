/** 구조화 데이터(JSON-LD) — 검색·AI 답변이 읽는 회사·사이트·경로·FAQ 정보 */
import { BRAND, BRAND_KO, COMPANY, SITE } from '../data/site'
import { urlOf } from './head'

export const ORG_ID = `${SITE}/#organization`

export const orgLd = (): object => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'EducationalOrganization'],
  '@id': ORG_ID,
  name: BRAND,
  alternateName: BRAND_KO,
  url: SITE,
  logo: `${SITE}/icon-512.png`,
  description: '현업 강사가 중간 단계 없이 기업 담당자와 직접 커리큘럼을 짜고 직접 가르치는 AI 기업교육.',
  areaServed: 'KR',
  telephone: COMPANY.tel,
  email: COMPANY.email,
  address: { '@type': 'PostalAddress', streetAddress: COMPANY.address, addressCountry: 'KR' },
  parentOrganization: { '@type': 'Organization', name: '네이티브컴퍼니' },
})

export const websiteLd = (): object => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: BRAND,
  alternateName: BRAND_KO,
  url: SITE,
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
