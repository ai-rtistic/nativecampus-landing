/**
 * 다시 부른 기록의 막대 (2026-12-24 오너) — 스크롤한 만큼만 그리면 멈춘 자리에서 오른쪽이 비고,
 * 낮은 노트북 창에서는 첫 줄의 마지막 막대를 끝내 볼 수 없었다. 줄이 화면에 들어오면 한 번에 끝까지 그리고 그대로 남긴다.
 */
import { readFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { why } from '../content/home'
import { RepeatTimeline } from './RepeatTimeline'

const html = renderToString(<RepeatTimeline />)
const css = readFileSync('src/styles/site.css', 'utf8')
const reveal = readFileSync('src/lib/reveal.ts', 'utf8')

describe('다시 부른 기록 막대', () => {
  it('스크롤 진행률에 매이지 않는다', () => {
    expect(html).not.toContain('data-fx')
    const track = css.split('\n').filter((l) => l.includes('.tl__track'))
    expect(track.length).toBeGreaterThan(0)
    for (const l of track) expect(l).not.toMatch(/--(p|fill)\b/)
  })
  it('줄마다 화면에 들어올 때 그린다', () => {
    expect(html.match(/class="tl__row draw"/g)).toHaveLength(why.repeat.rows.length)
    expect(reveal).toContain("'.reveal, .draw'")
  })
  it('스크립트가 돌 때만 감추고, 들어온 뒤에는 끝까지 보인다', () => {
    const hides = css.split('\n').filter((l) => l.includes('.tl__track') && l.includes('inset(0 100% 0 0)'))
    expect(hides).toHaveLength(1)
    expect(hides[0].startsWith('.js .draw .tl__track')).toBe(true)
    expect(css).toMatch(/\.js \.draw\.is-in \.tl__track \{ clip-path: inset\(0\); \}/)
  })
})
