import { describe, expect, it } from 'vitest'
import { breadcrumbLd, faqLd, orgLd, websiteLd } from './ld'

describe('구조화 데이터', () => {
  it('Organization — 한글 이름, 영문 다른 이름, 운영사 (2026-12-03 오너: 화면은 한글)', () => {
    const o = orgLd() as Record<string, any>
    expect(o['@type']).toEqual(['Organization', 'EducationalOrganization'])
    expect(o.name).toBe('네이티브캠퍼스')
    expect(o.alternateName).toBe('native campus')
    expect(o.url).toBe('https://nativecampus.com')
    expect(o.parentOrganization).toEqual({ '@type': 'Organization', name: '네이티브컴퍼니', url: 'https://nativecompany.kr' })
    expect(o.logo).toBe('https://nativecampus.com/icon-512.png')
    expect(o.image).toBe('https://nativecampus.com/og/default.png')
    expect(o.address).toEqual({ '@type': 'PostalAddress', streetAddress: '원효로 115', addressLocality: '용산구', addressRegion: '서울특별시', addressCountry: 'KR' })
  })

  it('WebSite', () => {
    expect(websiteLd()).toMatchObject({ '@type': 'WebSite', name: '네이티브캠퍼스', url: 'https://nativecampus.com' })
  })

  it('BreadcrumbList — 처음부터, 절대 주소로', () => {
    const b = breadcrumbLd([{ name: '고객 사례', path: '/cases' }, { name: '한화솔루션', path: '/cases/hanwha-solutions' }]) as Record<string, any>
    expect(b.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: '처음', item: 'https://nativecampus.com' },
      { '@type': 'ListItem', position: 2, name: '고객 사례', item: 'https://nativecampus.com/cases' },
      { '@type': 'ListItem', position: 3, name: '한화솔루션', item: 'https://nativecampus.com/cases/hanwha-solutions' },
    ])
  })

  it('FAQPage', () => {
    const f = faqLd([{ q: '인원 제한이 있나요?', a: '최소 인원은 없습니다.' }]) as Record<string, any>
    expect(f['@type']).toBe('FAQPage')
    expect(f.mainEntity[0]).toEqual({ '@type': 'Question', name: '인원 제한이 있나요?', acceptedAnswer: { '@type': 'Answer', text: '최소 인원은 없습니다.' } })
  })
})

describe('Article', () => {
  it('사례 글 — 제목·설명·주소·발행처가 회사', async () => {
    const { articleLd } = await import('./ld')
    const a = articleLd({ path: '/cases/x', headline: '제목', description: '설명', about: '한화솔루션' }) as Record<string, any>
    expect(a['@type']).toBe('Article')
    expect(a.headline).toBe('제목')
    expect(a.mainEntityOfPage).toBe('https://nativecampus.com/cases/x')
    expect(a.publisher).toMatchObject({ '@id': 'https://nativecampus.com/#organization', name: '네이티브캠퍼스' })
    expect(a.author).toMatchObject({ '@id': 'https://nativecampus.com/#organization', name: '네이티브캠퍼스' })
    expect(a.about).toEqual({ '@type': 'Organization', name: '한화솔루션' })
    expect(a.inLanguage).toBe('ko-KR')
  })
})

describe('Course · ProfilePage', () => {
  it('Course — 이름·설명·제공자·주소', async () => {
    const { courseLd } = await import('./ld')
    const c = courseLd({ path: '/courses/new-hire', name: '신입사원 AI 교육', description: '설명' }) as Record<string, any>
    expect(c).toMatchObject({ '@type': 'Course', name: '신입사원 AI 교육', description: '설명', url: 'https://nativecampus.com/courses/new-hire', inLanguage: 'ko-KR' })
    expect(c.provider).toMatchObject({ '@id': 'https://nativecampus.com/#organization', name: '네이티브캠퍼스', url: 'https://nativecampus.com' })
  })

  it('Course — 구글 과정 정보 필수값: 유료 offers(category)와 수업 방식·시간(hasCourseInstance)', async () => {
    const { courseLd } = await import('./ld')
    const c = courseLd({ path: '/courses/x', name: '과정', description: '설명', hours: 7, syllabus: [{ name: '프롬프트', hours: 2 }] }) as Record<string, any>
    expect(c.offers[0]).toMatchObject({ '@type': 'Offer', category: 'Paid' })
    expect(c.offers[0]).not.toHaveProperty('priceSpecification')
    expect(c.offers[0]).not.toHaveProperty('price')
    expect(c.hasCourseInstance.map((i: any) => i.courseMode)).toEqual(['Onsite', 'Online'])
    expect(c.hasCourseInstance[0].courseWorkload).toBe('PT7H')
    expect(c).not.toHaveProperty('isAccessibleForFree')
    expect(c.syllabusSections[0]).toEqual({ '@type': 'Syllabus', name: '프롬프트', timeRequired: 'PT2H' })
  })

  it('Article — 날짜·그림이 주어지면 넣는다', async () => {
    const { articleLd } = await import('./ld')
    const a = articleLd({ path: '/cases/x', headline: 'h', description: 'd', image: '/images/x.webp', dates: { published: '2026-12-02', modified: '2026-12-04' } }) as Record<string, any>
    expect(a).toMatchObject({ datePublished: '2026-12-02', dateModified: '2026-12-04', image: 'https://nativecampus.com/images/x.webp' })
  })

  it('ItemList — 순서와 절대 주소', async () => {
    const { itemListLd } = await import('./ld')
    const l = itemListLd([{ name: 'A', path: '/courses/a' }, { name: 'B', path: '/courses/b' }]) as Record<string, any>
    expect(l.itemListElement[1]).toEqual({ '@type': 'ListItem', position: 2, name: 'B', url: 'https://nativecampus.com/courses/b' })
  })

  it('ProfilePage — Person 이재준, 직함, 소속, 사진', async () => {
    const { profileLd } = await import('./ld')
    const p = profileLd({ name: '이재준', jobTitle: '네이티브컴퍼니 대표 — 기업 AI 교육', image: '/images/lee-jaejun.jpg', description: '설명', knowsAbout: ['생성형 AI'] }) as Record<string, any>
    expect(p['@type']).toBe('ProfilePage')
    expect(p.url).toBe('https://nativecampus.com/about')
    expect(p.mainEntity).toMatchObject({ '@type': 'Person', name: '이재준', jobTitle: '네이티브컴퍼니 대표 — 기업 AI 교육', image: 'https://nativecampus.com/images/lee-jaejun.jpg', worksFor: { '@id': 'https://nativecampus.com/#organization' } })
  })
})
