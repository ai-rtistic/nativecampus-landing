/** 과정 · 사례 페이지에서 바로 문의 — 메인으로 보내지 않고, 무엇을 보다가 문의했는지 같이 보낸다 (2026-12-22 점검) */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { findRoute } from '../routes'
import { COURSES } from '../content/courses'
import { CASES } from '../content/cases'
import { COURSE_LINKS } from '../content/courses/links'

const html = (path: string) => renderToString(findRoute(path)!.render()).replace(/<!-- -->/g, '').replace(/&amp;/g, '&')
const pages = [
  ...COURSES.map((c) => [`/courses/${c.slug}`, COURSE_LINKS[`/courses/${c.slug}`] ?? c.h1] as const),
  ...CASES.map((c) => [`/cases/${c.slug}`, `${c.company} 사례`] as const),
]

describe('과정 · 사례 페이지의 문의 양식', () => {
  it.each(pages)('%s — 양식이 하나 있고 보던 페이지가 적혀 있다', (path, topic) => {
    const h = html(path)
    expect(h.match(/id="contact"/g)).toHaveLength(1)
    expect(h).toContain(`보고 계신 페이지 · <b>${topic}</b>`)
    // 위쪽 '상담하기'는 이 페이지 아래로
    expect(h).toMatch(/nav__cta[^>]*href="#contact"/)
  })
  it('메인 양식에는 보던 페이지 줄이 없다', () => {
    expect(html('/')).not.toContain('보고 계신 페이지')
  })
})

describe('과정 페이지의 결과물 화면', () => {
  it.each(COURSES.filter((c) => c.cases.some((k) => k.href?.startsWith('/cases/'))).map((c) => [c.slug]))('%s — 결과물 화면이 1~3장, 예시라고 밝힌다', (slug) => {
    const h = html(`/courses/${slug}`)
    const n = h.match(/images\/made\//g)?.length ?? 0
    expect(n).toBeGreaterThanOrEqual(1)
    expect(n).toBeLessThanOrEqual(3)
    expect(h).toContain('이름과 숫자는 가상입니다')
  })
})

describe('메인 순서', () => {
  it('과정이 현장 사진 · 실적보다 먼저 나온다', () => {
    const h = html('/')
    expect(h.indexOf('id="audience"')).toBeGreaterThan(0)
    expect(h.indexOf('id="audience"')).toBeLessThan(h.indexOf('id="repeat-title"'))
  })
  it('대표 강사 소개가 "여러 강사 중에 고른다"는 답과 어긋나지 않는다', () => {
    expect(html('/')).not.toContain('직접 가르칩니다')
  })
})
