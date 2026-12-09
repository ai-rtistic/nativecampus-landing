/**
 * 블로그 글 목차 (2026-12-09) — h2만 목차에, 지금 읽는 장은 화면 위쪽을 지난 마지막 소제목
 */
import { describe, expect, it } from 'vitest'
import { parseMarkdown } from './markdown'
import { activeHeading, tocOf } from './toc'

describe('tocOf', () => {
  it('h2만 순서대로, 글자만 남긴다', () => {
    const blocks = parseMarkdown('## 첫 **장**\n\n본문\n\n### 작은 제목\n\n## 둘째 장\n\n## 첫 장')
    expect(tocOf(blocks)).toEqual([
      { id: '첫-장', text: '첫 장' },
      { id: '둘째-장', text: '둘째 장' },
      { id: '첫-장-2', text: '첫 장' },
    ])
  })
})

describe('activeHeading', () => {
  const tops = [
    { id: 'a', top: 300 },
    { id: 'b', top: 900 },
    { id: 'c', top: 1500 },
  ]
  it('아직 첫 장에 닿기 전이면 첫 장', () => {
    expect(activeHeading(tops, 120)).toBe('a')
  })
  it('위쪽 기준선을 지난 마지막 소제목', () => {
    expect(activeHeading(tops.map((t) => ({ ...t, top: t.top - 850 })), 120)).toBe('b')
  })
  it('모두 지났으면 마지막 장', () => {
    expect(activeHeading(tops.map((t) => ({ ...t, top: t.top - 5000 })), 120)).toBe('c')
  })
  it('소제목이 없으면 빈 값', () => {
    expect(activeHeading([], 120)).toBe('')
  })
})
