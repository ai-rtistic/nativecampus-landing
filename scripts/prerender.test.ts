/**
 * 빌드 산출물 점검 — npm run build 뒤에 돈다. 검색엔진이 JS 없이 받는 HTML에 제목·본문·정식 주소·구조화 데이터가 다 있는지.
 * dist가 없으면 실패한다 (빌드 없이 통과하는 척하지 않게).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ROUTES } from '../src/routes'
import { SITE } from '../src/data/site'

const fileOf = (path: string) => (path === '/' ? 'dist/index.html' : `dist${path}.html`)
const read = (path: string) => readFileSync(fileOf(path), 'utf8')

describe('프리렌더 산출물', () => {
  it('dist가 있다 (npm run build 먼저)', () => {
    expect(existsSync('dist/index.html')).toBe(true)
  })

  it.each(ROUTES.map((r) => r.path))('%s — 파일·제목·정식 주소·h1 하나', (path) => {
    const html = read(path)
    const route = ROUTES.find((r) => r.path === path)!
    expect(html).toContain(`<title>${route.title.replace(/&/g, '&amp;')}</title>`)
    expect(html).toContain(`<link rel="canonical" href="${path === '/' ? SITE : SITE + path}" />`)
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      expect(() => JSON.parse(m[1])).not.toThrow()
    }
  })

  it.each(ROUTES.map((r) => r.path))('%s — 운영 조직(Organization) 노드가 있어 @id 참조가 끊기지 않는다', (path) => {
    const blocks = [...read(path).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
    expect(blocks.some((b) => b['@id'] === `${SITE}/#organization`)).toBe(true)
  })

  it('페이지마다 제목이 다르다', () => {
    const titles = ROUTES.map((r) => r.title)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('sitemap에 검색용 주소가 모두, 404는 빠진다', () => {
    const xml = readFileSync('dist/sitemap.xml', 'utf8')
    expect(xml.match(/<loc>/g)?.length).toBe(ROUTES.length)
    expect(xml).not.toContain('/404')
    expect(readFileSync('dist/robots.txt', 'utf8')).toContain(`Sitemap: ${SITE}/sitemap.xml`)
  })

  it('llms.txt — 회사 소개와 모든 페이지 주소', () => {
    const txt = readFileSync('dist/llms.txt', 'utf8')
    expect(txt.startsWith('# 네이티브캠퍼스 (native campus)\n')).toBe(true)
    expect(txt).toContain('네이티브캠퍼스는 네이티브컴퍼니의 기업 AI 교육 브랜드입니다.')
    for (const r of ROUTES) expect(txt).toContain(r.path === '/' ? `${SITE}/)` : `${SITE}${r.path})`)
  })

  it('rss.xml — 내용 페이지가 모두 있고 첫 화면·개인정보처리방침은 빠진다 (네이버 서치어드바이저 RSS 제출용)', () => {
    const xml = readFileSync('dist/rss.xml', 'utf8')
    expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/)
    const links = [...xml.matchAll(/<link>([^<]+)<\/link>/g)].map((m) => m[1])
    const want = ROUTES.filter((r) => r.path !== '/' && r.path !== '/privacy').map((r) => SITE + r.path)
    expect(links.slice(1).sort()).toEqual(want.sort())
    for (const d of xml.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)) expect(Number.isNaN(Date.parse(d[1]))).toBe(false)
    expect(read('/')).toContain('<link rel="alternate" type="application/rss+xml" title="네이티브캠퍼스" href="/rss.xml" />')
  })

  const ldOf = (path: string) => [...read(path).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]))

  it.each(ROUTES.map((r) => r.path))('%s — 공유 카드 그림(og:image)이 있고 파일도 있다', (path) => {
    const m = read(path).match(/<meta property="og:image" content="([^"]+)" \/>/)
    expect(m).not.toBeNull()
    expect(existsSync(`public${m![1].replace(SITE, '')}`)).toBe(true)
    expect(read(path)).toContain('<meta name="twitter:card" content="summary_large_image" />')
  })

  it.each(ROUTES.filter((r) => r.path.startsWith('/courses/') && r.path !== '/courses/modules').map((r) => r.path))(
    '%s — Course에 유료 offers와 수업 시간(courseWorkload)이 있다 (구글 과정 정보 필수값)',
    (path) => {
      const course = ldOf(path).find((b) => b['@type'] === 'Course')
      expect(course.offers[0].category).toBe('Paid')
      for (const i of course.hasCourseInstance) expect(i.courseWorkload).toMatch(/^PT\d+H$/)
    },
  )

  it.each(ROUTES.filter((r) => r.path.startsWith('/cases/')).map((r) => r.path))('%s — Article에 발행일·수정일·그림', (path) => {
    const a = ldOf(path).find((b) => b['@type'] === 'Article')
    // 리치 결과 테스트: 날짜만 쓰면 '시간대 누락'이 뜬다 — 시간대 붙은 ISO 8601
    const iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/
    expect(a.datePublished).toMatch(iso)
    expect(a.dateModified).toMatch(iso)
    expect(Date.parse(a.datePublished) <= Date.parse(a.dateModified)).toBe(true)
    expect(a.image).toMatch(/^https:\/\/nativecampus\.com\/images\/cases\//)
  })

  it('sitemap lastmod는 날짜 형식이고, 빌드한 날이 아닌 페이지 수정일이다', () => {
    const xml = readFileSync('dist/sitemap.xml', 'utf8')
    const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1])
    expect(dates).toHaveLength(ROUTES.length)
    for (const d of dates) expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('robots.txt — 검색·AI 답변 로봇을 이름으로 허용하고, 묶음마다 /api/는 막는다', () => {
    const txt = readFileSync('dist/robots.txt', 'utf8')
    for (const bot of ['GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Yeti', 'Bingbot']) expect(txt).toContain(`User-agent: ${bot}\n`)
    expect(txt.match(/Disallow: \/api\//g)?.length).toBe(2)
    expect(txt).not.toMatch(/Disallow: \/\n/)
  })

  it('브랜드 정의 문장이 모든 페이지 본문(푸터)에 있다', () => {
    for (const r of ROUTES) expect(read(r.path).replace(/<!-- -->|<\/?a\b[^>]*>/g, '')).toContain('네이티브캠퍼스는 네이티브컴퍼니의 기업 AI 교육 브랜드입니다.')
  })

  it('404는 noindex', () => {
    expect(readFileSync('dist/404.html', 'utf8')).toContain('<meta name="robots" content="noindex" />')
  })

  it('/thanks — 프리렌더되고 noindex, 정식 주소(canonical)는 없다 (Google Ads 전환 주소)', () => {
    const html = read('/thanks')
    expect(html).toContain('<meta name="robots" content="noindex" />')
    expect(html).not.toContain('rel="canonical"')
    expect(html).toContain('<title>문의 접수 완료 | 네이티브캠퍼스</title>')
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
  })

  it('/thanks — sitemap·rss·llms.txt에 없다 (IndexNow도 sitemap을 읽으므로 빠진다)', () => {
    for (const f of ['dist/sitemap.xml', 'dist/rss.xml', 'dist/llms.txt']) expect(readFileSync(f, 'utf8'), f).not.toContain('/thanks')
  })
})

describe('빌드 산출물에 금액이 없다 (2026-12-05 오너: 견적 비공개)', () => {
  const MONEY = /\d[\d,]*\s?원(?![가-힣])|\d+\s?만\s?원|만원|VAT 포함|시간당\s?\d|KRW|priceSpecification|"price"/
  it.each(ROUTES.map((r) => r.path))('%s', (path) => {
    expect(read(path).match(MONEY)?.[0] ?? null).toBeNull()
  })
  it('llms.txt와 자바스크립트 묶음', () => {
    const files = ['dist/llms.txt', ...readdirSync('dist/assets').filter((f) => f.endsWith('.js')).map((f) => `dist/assets/${f}`)]
    for (const f of files) {
      const text = readFileSync(f, 'utf8')
      expect(text.match(MONEY)?.[0] ?? null, f).toBeNull()
      // 예전 단가 숫자(강사 30만·튜터 10만)가 코드에 남지 않았다
      expect(text.match(/\b(300_?000|100_?000|3e5|1e5)\b/)?.[0] ?? null, f).toBeNull()
    }
  })
})
