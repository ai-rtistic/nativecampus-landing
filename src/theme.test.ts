/** 화면은 늘 밝게 — 다크 모드는 없앤다 (2026-12-04 오너: 다크 화면에서 이상하게 보인다, 다 화이트로) */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('밝은 화면만', () => {
  it('색 토큰에 어두운 테마가 없다', () => {
    const tokens = readFileSync('src/styles/tokens.css', 'utf8')
    expect(tokens).not.toMatch(/prefers-color-scheme:\s*dark/)
    expect(tokens).not.toContain('[data-theme="dark"]')
  })
  it('브라우저에도 밝은 화면이라고 알린다', () => {
    expect(readFileSync('index.html', 'utf8')).toContain('<meta name="color-scheme" content="only light" />')
  })
})
