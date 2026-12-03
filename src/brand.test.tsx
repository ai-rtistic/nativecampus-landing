/**
 * 브랜드 표기 — 화면에 보이는 글자는 한글 이름으로 (2026-12-03 오너: native campus 말고 네이티브캠퍼스, 네이티브컴퍼니).
 * 로고 그림(워드마크)은 그대로 두고, 검색용 구조화 데이터에는 영문을 다른 이름으로 남긴다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ROUTES } from './routes'
import { orgLd, websiteLd } from './lib/ld'

const EN = /native (campus|company)/i
const visibleText = (html: string) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')

describe('화면 글자는 한글 브랜드 이름', () => {
  it.each(ROUTES.map((r) => [r.path, r] as const))('%s — 제목·설명·본문에 영문 브랜드가 없다', (_p, r) => {
    expect(r.title).not.toMatch(EN)
    expect(r.description).not.toMatch(EN)
    expect(visibleText(renderToString(r.render()))).not.toMatch(EN)
  })
  it('검색용 데이터: 이름은 네이티브캠퍼스, 다른 이름으로 native campus', () => {
    expect(orgLd()).toMatchObject({ name: '네이티브캠퍼스', alternateName: 'native campus' })
    expect(websiteLd()).toMatchObject({ name: '네이티브캠퍼스', alternateName: 'native campus' })
  })
})

describe('LIG넥스원은 LIG D&A로 (2026-12-03 오너: 사명 변경)', () => {
  it.each(ROUTES.map((r) => [r.path, r] as const))('%s — 옛 이름은 "옛 LIG넥스원"으로만', (_p, r) => {
    const text = `${r.title} ${r.description} ${visibleText(renderToString(r.render()))}`
    expect(text.replace(/옛 LIG넥스원/g, '')).not.toContain('LIG넥스원')
  })
  it('로고 이름도 LIG D&A', async () => {
    const { proof } = await import('./content/home')
    expect(proof.logos.some((l) => l.name === 'LIG D&A')).toBe(true)
    expect(proof.logos.some((l) => l.name === 'LIG넥스원')).toBe(false)
  })
})
