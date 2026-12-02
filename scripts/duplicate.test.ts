/**
 * 중복 글 검사 — 사례·과정 페이지의 서술 문장(25자 이상)이 유쳐 원본에 그대로 있으면 실패한다.
 * 두 사이트가 같은 글로 보이면 검색에서 새 사이트가 밀린다(설계 2장 '실패로 보는 것').
 * 참가자 인용(quote)과 만든 것 이름(made·list)은 원문 그대로가 맞으므로 보지 않는다.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CASES } from '../src/content/cases'
import { COURSES } from '../src/content/courses'

const U = '../무제 폴더/src'
const SOURCE = existsSync(U)
  ? readdirSync(U, { recursive: true })
      .map(String)
      .filter((f) => /\.(ts|tsx)$/.test(f))
      .map((f) => readFileSync(`${U}/${f}`, 'utf8'))
      .join('\n')
  : ''

const sentences = (s: string) =>
  s
    .split(/(?<=[.다요])\s+/)
    .map((x) => x.trim())
    .filter((x) => x.length >= 25)

const caseNarrative = (c: (typeof CASES)[number]) => [c.lede, c.description, c.h1, c.next ?? '', ...c.sections.flatMap((s) => s.p), ...c.faq.map((f) => f.a)]
const courseNarrative = (c: (typeof COURSES)[number]) => [c.answer, c.description, c.h1, ...c.fits, ...c.plans.map((p) => p.detail), ...c.faq.map((f) => f.a)]

describe.runIf(SOURCE.length > 0)('유쳐 문장 그대로 옮기지 않기', () => {
  it.each(CASES.map((c) => [c.slug, c] as const))('사례 %s', (_slug, c) => {
    expect(caseNarrative(c).flatMap(sentences).filter((s) => SOURCE.includes(s))).toEqual([])
  })
  it.each(COURSES.map((c) => [c.slug, c] as const))('과정 %s', (_slug, c) => {
    expect(courseNarrative(c).flatMap(sentences).filter((s) => SOURCE.includes(s))).toEqual([])
  })
})
