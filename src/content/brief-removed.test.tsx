/**
 * 회사소개 한 장(/brief) 내림 (2026-12-08 오너: "지금은 없애") — 웹페이지를 인쇄하는 방식이라 소개서로 어색했다.
 * 제대로 된 회사소개서 PDF는 따로 만들 때 다시 붙인다. 예전 주소는 회사소개(/about)로 넘긴다.
 */
import { readFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ROUTES } from '../routes'
import { llmsTxt } from '../entry-server'
import { Footer } from '../components/Footer'

describe('/brief 내림', () => {
  it('프리렌더·사이트맵 주소에 /brief가 없다', () => {
    expect(ROUTES.map((r) => r.path)).not.toContain('/brief')
  })
  it('푸터에 회사소개 한 장 링크가 없다', () => {
    const html = renderToString(<Footer />)
    expect(html).not.toContain('/brief')
    expect(html).not.toContain('회사소개 한 장')
  })
  it('교육 비용 페이지에 /brief 링크가 없다', () => {
    expect(readFileSync('src/pages/Pricing.tsx', 'utf8')).not.toContain('/brief')
  })
  it('llms.txt에 /brief가 없다', () => {
    expect(llmsTxt()).not.toContain('/brief')
  })
  it('예전 주소 /brief는 /about으로 영구 이동한다', () => {
    const v = JSON.parse(readFileSync('vercel.json', 'utf8'))
    expect(v.redirects).toContainEqual({ source: '/brief', destination: '/about', permanent: true })
  })
})
