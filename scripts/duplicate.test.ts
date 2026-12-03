/**
 * 중복 글 검사 — 사례·과정 페이지의 서술 문장(25자 이상)이 유쳐 원본에 그대로 있으면 실패한다.
 * 두 사이트가 같은 글로 보이면 검색에서 새 사이트가 밀린다(설계 2장 '실패로 보는 것').
 * 참가자 인용(quote·pull)과 만든 것 이름(made·list·도표의 결과물 이름)은 원문 그대로가 맞으므로 보지 않는다.
 * 도표의 제목·캡션은 서술이므로 본다 (2026-12-03 상세 페이지 고도화).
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

/** 도표의 제목·캡션·설명 글도 서술로 본다. 인용(pull)과 결과물 이름(groups 항목)·작업 단계는 원문 그대로가 맞으므로 뺀다 */
const figureText = (b: (typeof CASES)[number]['sections'][number]['p'][number]): string[] =>
  typeof b === 'string' ? [b] : b.fig === 'pull' ? [] : 'title' in b ? [b.title, b.caption] : [b.caption]
const caseNarrative = (c: (typeof CASES)[number]) => [
  c.lede,
  c.description,
  c.h1,
  c.next ?? '',
  c.hero?.caption ?? '',
  ...c.sections.flatMap((s) => s.p.flatMap(figureText)),
  ...c.faq.map((f) => f.a),
]
const courseNarrative = (c: (typeof COURSES)[number]) => [c.answer, c.description, c.h1, ...c.fits, ...c.plans.map((p) => p.detail), ...c.faq.map((f) => f.a)]

describe.runIf(SOURCE.length > 0)('유쳐 문장 그대로 옮기지 않기', () => {
  it.each(CASES.map((c) => [c.slug, c] as const))('사례 %s', (_slug, c) => {
    expect(caseNarrative(c).flatMap(sentences).filter((s) => SOURCE.includes(s))).toEqual([])
  })
  it.each(COURSES.map((c) => [c.slug, c] as const))('과정 %s', (_slug, c) => {
    expect(courseNarrative(c).flatMap(sentences).filter((s) => SOURCE.includes(s))).toEqual([])
  })
})
