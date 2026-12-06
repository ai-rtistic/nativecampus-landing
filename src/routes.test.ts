import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { findRoute, ROUTES, THANKS } from './routes'
import { contact } from './content/home'

describe('주소로 페이지 찾기', () => {
  it('끝 슬래시와 .html이 붙어도 같은 페이지를 찾는다', () => {
    expect(findRoute('/cases/hanwha-solutions')?.path).toBe('/cases/hanwha-solutions')
    expect(findRoute('/cases/hanwha-solutions/')?.path).toBe('/cases/hanwha-solutions')
    expect(findRoute('/cases/hanwha-solutions.html')?.path).toBe('/cases/hanwha-solutions')
    expect(findRoute('/index.html')?.path).toBe('/')
    expect(findRoute('/')?.path).toBe('/')
  })
  it('없는 주소는 undefined', () => {
    expect(findRoute('/nope')).toBeUndefined()
  })
})

describe('첫 화면 탭 제목', () => {
  it('짧게, 한글 이름으로 — 탭에서 잘리지 않고 이름이 보인다 (2026-12-03 오너)', () => {
    expect(findRoute('/')?.title).toBe('검증된 AI 기업교육 - 네이티브캠퍼스')
  })
})

describe('문의 접수 완료 /thanks (2026-12-07 Google Ads 전환 주소)', () => {
  it('주소로 찾을 수 있다 — 직접 열어도 404가 아니다', () => {
    expect(findRoute('/thanks')).toBe(THANKS)
    expect(findRoute('/thanks/')).toBe(THANKS)
  })
  it('noindex이고 검색용 목록(ROUTES — sitemap·rss·llms.txt·IndexNow의 재료)에는 없다', () => {
    expect(THANKS.noindex).toBe(true)
    expect(ROUTES.some((r) => r.path === '/thanks')).toBe(false)
  })
  it('폼 성공 문구와 같은 약속만, 처음·과정·사례로 가는 길', () => {
    const html = renderToString(THANKS.render())
    expect(contact.sent).toContain(contact.thanks.body)
    expect(html).toContain(contact.thanks.title)
    expect(html).toContain(contact.thanks.body)
    for (const href of ['/', '/courses', '/cases']) expect(html).toContain(`href="${href}"`)
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1)
  })
})
