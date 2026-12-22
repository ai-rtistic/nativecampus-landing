/**
 * 과정 페이지 검사 — 모듈은 카탈로그에 있고, 숫자·회사는 유쳐 원본에 있고, 내용이 얇지 않다.
 */
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COURSES } from '../src/content/courses'
import { COURSE_LINKS } from '../src/content/courses/links'
import { findModule } from '../src/data/catalog'
import { CASES } from '../src/content/cases'
import { ROUTES } from '../src/routes'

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

describe('공개 자료 링크 (2026-12-22)', () => {
  it.each(COURSES.filter((c) => c.tryout).map((c) => [c.slug, c.tryout!] as const))('%s — 링크가 있는 페이지로 간다', (_slug, t) => {
    const paths = ROUTES.map((r) => r.path)
    for (const l of t.links) expect(paths, l.label).toContain(l.href.split('#')[0])
  })
})

describe('데이터 나누기 · 업종 규정 근거 (2026-12-19)', () => {
  const withData = COURSES.filter((c) => c.dataCheck)
  it.each(withData.map((c) => [c.slug, c.dataCheck!] as const))('%s — 나눈 숫자는 링크한 사례 페이지에 있고 합계가 맞다', (_slug, d) => {
    const k = CASES.find((x) => `/cases/${x.slug}` === d.href)!
    const source = JSON.stringify(k.sections)
    for (const r of d.rows) expect(source, `${r.label} ${r.n}개`).toContain(`${r.n}개`)
    expect(d.note).toContain(`${d.rows.reduce((n, r) => n + r.n, 0)}개`)
  })
  it.each(COURSES.filter((c) => c.results).flatMap((c) => c.results!.rows.map((r) => [`${c.slug} ${r.task}`, r] as const)))('%s — 전후 값은 링크한 사례 페이지에 있다', (_name, r) => {
    const k = CASES.find((x) => `/cases/${x.slug}` === r.href)!
    expect(k.company).toBe(r.company)
    const source = JSON.stringify(k)
    for (const v of [r.before, r.after]) expect(source, v).toContain(v)
  })
  it.each(COURSES.filter((c) => c.rules).map((c) => [c.slug, c.rules!] as const))('%s — 규정은 정부 원문을 링크한다', (_slug, r) => {
    expect(new URL(r.href).hostname.endsWith('.go.kr')).toBe(true)
  })
})

describe.runIf(hasSource)('과정 페이지 사실 검사 (유쳐 원본 대조)', () => {
  it.each(SLUGS)('%s — 숫자와 회사 이름은 원본에 있다', (slug) => {
    const c = COURSES.find((x) => x.slug === slug)!
    // 데이터 나누기(dataCheck)와 결과물 전후(results)는 링크한 사례 페이지와, 규정(rules)은 정부 원문 링크로 따로 본다 (2026-12-19)
    const text = JSON.stringify({ ...c, slug: '', related: [], moduleIds: [], dataCheck: undefined, rules: undefined, results: undefined, tryout: c.tryout && { ...c.tryout, links: c.tryout.links.map((l) => l.label) } })
    expect([...new Set(numbersIn(text))].filter((n) => !SOURCE.includes(n))).toEqual([])
    expect(c.cases.map((k) => k.company).filter((name) => !SOURCE.includes(name))).toEqual([])
  })
})
