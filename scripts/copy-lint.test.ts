/**
 * 표기 검사 — 브랜드 가이드 1판 '말투와 카피' 규칙을 화면 문구 전체(src/**)에 건다.
 * 주석은 빼고 본다 (규칙 설명에 금지어가 나오므로). 블로그 글(src/content/blog/posts/*.md)도 화면 글자라 같이 본다 (2026-12-09).
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const files = readdirSync('src', { recursive: true })
  .map((f) => join('src', String(f)))
  .filter((f) => (/\.(ts|tsx)$/.test(f) || /content[\\/]blog[\\/]posts[\\/][^\\/]+\.md$/.test(f)) && !/\.test\.tsx?$/.test(f) && !f.endsWith('catalog.gen.ts'))

/** 주석을 지운 원문 — 줄 주석과 블록 주석(JSX 주석 포함) */
const stripComments = (src: string) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1')

/** 금지어가 들어간 고유명사 — 회사 이름은 바꾸지 않는다 */
const PROPER = ['한화솔루션']
const BANNED = ['원어민', '회화', '네이티브 스피커', '혁신적', '최고의', '대행', '솔루션', '에이전시']

/** 블로그 마크다운 — 그림 문법의 '!'를 지우고 본다 */
export const markdownText = (md: string) => md.replace(/!\[/g, '[')

export function violations(src: string): string[] {
  const text = PROPER.reduce((t, p) => t.split(p).join(''), stripComments(src))
  const found: string[] = []
  if (/Native\s?[Cc]ampus|Native\s?[Cc]ompany|NATIVE/.test(text)) found.push('대문자 Native')
  for (const w of BANNED) if (text.includes(w)) found.push(`금지어 ${w}`)
  if (/[가-힣][.]?\s*!/.test(text)) found.push('느낌표')
  if (/(?![©®™])\p{Extended_Pictographic}/u.test(text)) found.push('이모지')
  return found
}

describe('표기 검사', () => {
  it('검사기가 규칙 위반을 잡는다', () => {
    expect(violations("const t = 'Native Campus에서 배우세요!'")).toEqual(['대문자 Native', '느낌표'])
    expect(violations("const t = '최고의 솔루션 🚀'")).toEqual(['금지어 최고의', '금지어 솔루션', '이모지'])
    expect(violations("// 대행 금지 주석은 괜찮다\nif (a !== b && !c) {}")).toEqual([])
    expect(violations("const c = '© 2026 네이티브컴퍼니'")).toEqual([])
    expect(violations("const c = '한화솔루션 사례'")).toEqual([])
  })

  it('마크다운 그림 문법 ![…]은 느낌표가 아니다 — 글 속 느낌표는 잡는다', () => {
    expect(violations(markdownText('짐작합니다.\n\n![사진](01.png)'))).toEqual([])
    expect(violations(markdownText('정말 좋습니다!'))).toEqual(['느낌표'])
  })

  it.each(files)('%s', (file) => {
    const raw = readFileSync(file, 'utf8')
    expect(violations(file.endsWith('.md') ? markdownText(raw) : raw)).toEqual([])
  })
})
