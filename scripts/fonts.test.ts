/**
 * 부분 글꼴 검사 — 빌드된 페이지(dist/**.html)에 나오는 글자가 모두 Native Campus Sans의 unicode-range 안에 있는지.
 * 빠지면 그 글자만 시스템 글꼴로 그려진다. 문구를 바꾸고 이 테스트가 실패하면 npm run fonts를 다시 돌린다.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync('src/styles/fonts.css', 'utf8')
const ranges = (css.match(/unicode-range:\s*([^;]+);/)?.[1] ?? '').split(',').map((r) => {
  const [a, b] = r.trim().replace('U+', '').split('-')
  return [parseInt(a, 16), parseInt(b ?? a, 16)] as const
})
const covered = (cp: number) => ranges.some(([a, b]) => cp >= a && cp <= b)

const pages = existsSync('dist')
  ? readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'))
  : []

/** 보이는 글자 — 태그·스크립트·JSON-LD를 뺀 본문 + title/description/alt */
const visibleText = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')

describe('부분 글꼴', () => {
  it('unicode-range가 있다', () => {
    expect(ranges.length).toBeGreaterThan(10)
  })

  // 한자는 원본 글꼴(Pretendard)에 없다. 출처 표기(중국어 작성자·원제)에만 쓰고 시스템 글꼴로 보인다
  it.each(pages)('dist/%s — 빠진 글자가 없다', (file) => {
    const text = visibleText(readFileSync(join('dist', file), 'utf8'))
    const missing = [...new Set([...text].filter((ch) => ch.codePointAt(0)! > 0x7f && !/\s/.test(ch) && !/\p{Script=Han}/u.test(ch) && !covered(ch.codePointAt(0)!)))]
    expect(missing).toEqual([])
  })
})
