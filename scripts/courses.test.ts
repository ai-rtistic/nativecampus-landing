/**
 * 과정 페이지 검사 — 모듈은 카탈로그에 있고, 숫자·회사는 유쳐 원본에 있고, 내용이 얇지 않다.
 */
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COURSES } from '../src/content/courses'
import { COURSE_LINKS } from '../src/content/courses/links'
import { findModule } from '../src/data/catalog'
import { CASES } from '../src/content/cases'

const U = '../무제 폴더/src'
const hasSource = existsSync(`${U}/courses/audiences.ts`)
const SLUGS = ['all-employees', 'new-hire', 'job-specific', 'leaders', 'project', 'ai-agent', 'claude', 'chatgpt', 'vibe-coding', 'codex', 'llm-wiki', 'manufacturing', 'finance', 'busan-gyeongnam', 'daejeon-chungcheong']
const norm = (s: string) => s.replace(/,/g, '')
const numbersIn = (s: string) => [...s.matchAll(/\d[\d,.]*\d|\d/g)].map((m) => norm(m[0]).replace(/\.$/, ''))
const SOURCE = hasSource
  ? norm(
      ['courses/audiences.ts', 'courses/regions.ts', 'courses/pages.ts', 'data/curriculum.ts', 'data/content.ts', 'data/instructor.ts', 'data/catalog.gen.ts', 'data/pricing.ts', 'cases/cases.ts']
        .map((f) => readFileSync(`${U}/${f}`, 'utf8'))
        .join('\n'),
    )
  : ''

describe('과정 페이지', () => {
  it('15개, 정해진 주소 (2026-12-12 LLM 위키 · RAG 추가)', () => {
    expect(COURSES.map((c) => c.slug).sort()).toEqual([...SLUGS].sort())
  })

  it.each(SLUGS)('%s — 모듈·관련 주소·사례 링크가 모두 있다', (slug) => {
    const c = COURSES.find((x) => x.slug === slug)!
    for (const id of c.moduleIds) expect(findModule(id), id).toBeDefined()
    for (const r of c.related) expect(Object.keys(COURSE_LINKS).concat(CASES.map((k) => `/cases/${k.slug}`)), r).toContain(r)
    for (const k of c.cases) if (k.href) expect(CASES.map((x) => `/cases/${x.slug}`)).toContain(k.href)
  })

  it.each(SLUGS)('%s — 내용이 얇지 않다', (slug) => {
    const c = COURSES.find((x) => x.slug === slug)!
    expect(c.answer).not.toContain('작성 중')
    expect(c.fits.length).toBeGreaterThanOrEqual(3)
    expect(c.moduleIds.length).toBeGreaterThanOrEqual(4)
    expect(c.plans.length).toBeGreaterThanOrEqual(2)
    expect(c.faq.length).toBeGreaterThanOrEqual(3)
    expect(c.description.length).toBeGreaterThanOrEqual(80)
    expect(c.description.length).toBeLessThanOrEqual(160)
    expect(c.title.endsWith('| 네이티브캠퍼스')).toBe(true)
  })

  it('제목이 서로 다르다', () => {
    expect(new Set(COURSES.map((c) => c.title)).size).toBe(COURSES.length)
  })
})

describe.runIf(hasSource)('과정 페이지 사실 검사 (유쳐 원본 대조)', () => {
  it.each(SLUGS)('%s — 숫자와 회사 이름은 원본에 있다', (slug) => {
    const c = COURSES.find((x) => x.slug === slug)!
    const text = JSON.stringify({ ...c, slug: '', related: [], moduleIds: [] })
    expect([...new Set(numbersIn(text))].filter((n) => !SOURCE.includes(n))).toEqual([])
    expect(c.cases.map((k) => k.company).filter((name) => !SOURCE.includes(name))).toEqual([])
  })
})
