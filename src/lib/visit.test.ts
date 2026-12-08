import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sourceName, visitSourceLine } from './visit'

describe('sourceName — 문의 출처 이름', () => {
  it('검색 엔진과 주요 유입처를 읽기 쉬운 이름으로', () => {
    expect(sourceName('www.google.com')).toBe('구글 검색')
    expect(sourceName('www.google.co.kr')).toBe('구글 검색')
    expect(sourceName('m.search.naver.com')).toBe('네이버 검색')
    expect(sourceName('search.naver.com')).toBe('네이버 검색')
    expect(sourceName('m.blog.naver.com')).toBe('네이버 블로그')
    expect(sourceName('gemini.google.com')).toBe('AI 검색 (gemini.google.com)')
    expect(sourceName('chatgpt.com')).toBe('AI 검색 (chatgpt.com)')
    expect(sourceName('www.perplexity.ai')).toBe('AI 검색 (www.perplexity.ai)')
    expect(sourceName('copilot.microsoft.com')).toBe('AI 검색 (copilot.microsoft.com)')
  })
  it('직전 사이트가 없으면 직접 방문, 모르는 곳은 도메인 그대로', () => {
    expect(sourceName('')).toBe('직접 방문 · 북마크 · 메신저 링크')
    expect(sourceName('example.co.kr')).toBe('example.co.kr')
  })
})

describe('visitSourceLine — 문의 내용 끝 한 줄', () => {
  // 테스트는 node에서 돈다 — 브라우저 저장소를 흉내 낸다
  beforeEach(() => {
    const store = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      clear: () => store.clear(),
    })
  })
  it('기록이 없으면 빈 문자열', () => {
    localStorage.clear()
    expect(visitSourceLine()).toBe('')
  })
  it('기록이 있으면 출처 · utm · 처음 본 페이지 · 날짜', () => {
    localStorage.setItem('nativecampus:first-visit', JSON.stringify({ from: 'blog.naver.com', page: '/courses', utm: 'naver_blog / blog / plan2027', date: '2026-12-15' }))
    expect(visitSourceLine()).toBe('[유입 경로] 네이버 블로그 · naver_blog / blog / plan2027 → 처음 본 페이지 /courses (2026-12-15)')
    localStorage.clear()
  })
})
