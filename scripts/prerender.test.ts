/**
 * 빌드 산출물 점검 — npm run build 뒤에 돈다. 검색엔진이 JS 없이 받는 HTML에 제목·본문·정식 주소·구조화 데이터가 다 있는지.
 * dist가 없으면 실패한다 (빌드 없이 통과하는 척하지 않게).
 */
import { existsSync, readFileSync } from 'node:fs'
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
    expect(txt.startsWith('# native campus')).toBe(true)
    for (const r of ROUTES) expect(txt).toContain(r.path === '/' ? `${SITE}/)` : `${SITE}${r.path})`)
  })

  it('404는 noindex', () => {
    expect(readFileSync('dist/404.html', 'utf8')).toContain('<meta name="robots" content="noindex" />')
  })
})
