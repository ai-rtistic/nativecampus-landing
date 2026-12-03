/**
 * 사례 사실 검사 — 새로 쓴 문장에 원본에 없는 숫자가 들어가지 않았는지, 고객사 표기 원칙을 지켰는지.
 * 원본은 작업공간의 유쳐 저장소(읽기만). 없으면 이 검사는 건너뛴다.
 */
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CASES } from '../src/content/cases'

const UTURE = '../무제 폴더/src/cases'
const hasSource = existsSync(`${UTURE}/cases.ts`)
const SLUGS = ['hanwha-solutions', 'naverpay', 'hansae', 'samsung-ds', 'sk-es', 'nexon-korea', 'cosmax', 'bank-of-korea', 'lig-nex1']
const PARTNER = ['samsung-ds', 'cosmax', 'bank-of-korea']
const RESTRICTED = ['naverpay', 'samsung-ds', 'cosmax', 'bank-of-korea']
const PLACES = ['판교', '동탄', '기흥', '화성', '평택', '수원', '서울', '성남', '분당', '본점', '연수원', '사옥', '캠퍼스에서']

const norm = (s: string) => s.replace(/,/g, '')
const numbersIn = (s: string) => [...s.matchAll(/\d[\d,.]*\d|\d/g)].map((m) => norm(m[0]).replace(/\.$/, ''))

/** 원본 — cases.ts 안 이 slug의 블록 + stories/<slug>.ts */
function sourceOf(slug: string): string {
  const all = readFileSync(`${UTURE}/cases.ts`, 'utf8')
  const start = all.indexOf(`slug: '${slug}'`)
  const next = all.indexOf("slug: '", start + 10)
  const block = all.slice(start, next === -1 ? undefined : next)
  const story = existsSync(`${UTURE}/stories/${slug}.ts`) ? readFileSync(`${UTURE}/stories/${slug}.ts`, 'utf8') : ''
  return norm(block + story)
}

const textOf = (c: (typeof CASES)[number]) => JSON.stringify({ ...c, slug: '', related: [], courses: [] })

describe('사례 목록', () => {
  it('유쳐와 같은 9편, 같은 주소', () => {
    expect(CASES.map((c) => c.slug).sort()).toEqual([...SLUGS].sort())
  })
  it('제목은 회사명으로 시작하고 | 네이티브캠퍼스로 끝난다, 서로 다르다 (2026-12-03 오너: 한글 표기)', () => {
    for (const c of CASES) {
      expect(c.title.startsWith(c.company)).toBe(true)
      expect(c.title.endsWith('| 네이티브캠퍼스')).toBe(true)
    }
    expect(new Set(CASES.map((c) => c.title)).size).toBe(CASES.length)
  })
  it('관련 사례는 있는 주소 3개, 자기 자신은 빼고', () => {
    for (const c of CASES) {
      expect(c.related).toHaveLength(3)
      for (const r of c.related) expect(SLUGS.includes(r) && r !== c.slug).toBe(true)
    }
  })
  // 섹션 상한 5 → 8: 오너가 도표를 곁들인 긴 기사형을 원했다 (2026-12-03). 본문 길이는 문단 글자만 센다
  it.each(SLUGS)('%s — 내용이 얇지 않다 (섹션 3~8, 본문 1,200자 이상, 만든 것 4개 이상, FAQ 2개 이상)', (slug) => {
    const c = CASES.find((x) => x.slug === slug)!
    const body = c.sections.flatMap((s) => [...s.p.filter((b): b is string => typeof b === 'string'), ...(s.list ?? [])]).join('')
    expect(c.sections.length).toBeGreaterThanOrEqual(3)
    expect(c.sections.length).toBeLessThanOrEqual(8)
    expect(body.length).toBeGreaterThanOrEqual(1200)
    expect(c.made.length).toBeGreaterThanOrEqual(4)
    expect(c.faq.length).toBeGreaterThanOrEqual(2)
    expect(c.lede).not.toContain('작성 중')
    expect(c.description.length).toBeGreaterThanOrEqual(80)
    expect(c.description.length).toBeLessThanOrEqual(160)
  })

  it('파트너 경유·제한 고객 표시가 원칙과 같다', () => {
    for (const c of CASES) {
      expect(c.partner).toBe(PARTNER.includes(c.slug))
      expect(c.restricted).toBe(RESTRICTED.includes(c.slug))
    }
  })
})

describe.runIf(hasSource)('사례 사실 검사 (유쳐 원본 대조)', () => {
  it.each(SLUGS)('%s — 숫자는 모두 원본에 있다', (slug) => {
    const c = CASES.find((x) => x.slug === slug)!
    const src = sourceOf(slug)
    const missing = [...new Set(numbersIn(textOf(c)))].filter((n) => !src.includes(n))
    expect(missing).toEqual([])
  })

  it.each(PARTNER.concat(RESTRICTED))('%s — 만든 것은 과제 유형만', (slug) => {
    const c = CASES.find((x) => x.slug === slug)!
    expect(c.made.every((m) => m.text === undefined)).toBe(true)
  })

  it.each(RESTRICTED)('%s — 교육 장소를 쓰지 않는다', (slug) => {
    const text = textOf(CASES.find((x) => x.slug === slug)!)
    expect(PLACES.filter((p) => text.includes(p))).toEqual([])
  })
})
