import { describe, expect, it } from 'vitest'
import { breadcrumbLd, faqLd, orgLd, websiteLd } from './ld'

describe('구조화 데이터', () => {
  it('Organization — 소문자 이름, 한글 이름, 운영사', () => {
    const o = orgLd() as Record<string, any>
    expect(o['@type']).toEqual(['Organization', 'EducationalOrganization'])
    expect(o.name).toBe('native campus')
    expect(o.alternateName).toBe('네이티브캠퍼스')
    expect(o.url).toBe('https://nativecampus.com')
    expect(o.parentOrganization.name).toBe('네이티브컴퍼니')
    expect(o.logo).toBe('https://nativecampus.com/icon-512.png')
  })

  it('WebSite', () => {
    expect(websiteLd()).toMatchObject({ '@type': 'WebSite', name: 'native campus', url: 'https://nativecampus.com' })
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
