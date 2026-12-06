/**
 * HR 담당자 관점 점검 (2026-12-06) — 품의서를 쓰려고 따져 읽을 때 걸리는 어긋남.
 * 튜터 수 규칙, 늘리면 붙는 시간, 1:1 코칭을 누가 하는지, 모듈 목록 중복, '자기 업무로 실습'과 가상 데이터.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { COURSES, findCourse } from './courses'
import { why, how } from './home'
import { findModule } from '../data/catalog'
import * as site from '../data/site'
import { readFileSync } from 'node:fs'
import { Footer } from '../components/Footer'
import { orgLd } from '../lib/ld'
import { CourseDetail } from '../pages/CourseDetail'

const text = (html: string) => html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')
const between = (html: string, from: string, to: string) => {
  const a = html.indexOf(from)
  const b = html.indexOf(to, a + 1)
  return a < 0 ? '' : html.slice(a, b < 0 ? undefined : b)
}

describe('기술 튜터 수 — 15명까지 1명, 35명까지 2명, 40명까지 3명', () => {
  it.each(COURSES.map((c) => [c.slug, c] as const))('%s — FAQ에 틀린 규칙(15명 늘 때마다)이 없다', (_s, c) => {
    for (const f of c.faq) expect(f.a, f.q).not.toMatch(/15명 늘 때마다/)
  })
})

describe('모듈 목록 페이지 — 위 목록과 아래 더하기가 겹치지 않는다', () => {
  const listed = COURSES.filter((c) => !c.day && c.extend)
  it.each(listed.map((c) => [c.slug, c] as const))('%s — 더하는 모듈은 위 모듈 목록에 다시 나오지 않는다', (_s, c) => {
    const html = renderToString(<CourseDetail c={c} />)
    const mods = between(html, 'id="mods-title"', 'id="ext-title"')
    for (const id of c.extend!.moduleIds) {
      const m = findModule(id)!
      expect(mods, m.title).not.toContain(m.title.split(' — ')[0])
    }
  })
  it.each(COURSES.filter((c) => !c.day).map((c) => [c.slug, c] as const))('%s — 과정 길이와 다른 모듈 시간 합계를 적지 않는다', (_s, c) => {
    const html = text(renderToString(<CourseDetail c={c} />))
    expect(html).not.toMatch(/합계 \d+시간/)
  })
})

describe('늘리면 붙는 모듈 — 모듈 시간만으로 기간을 채운 것처럼 보이지 않는다', () => {
  it.each(COURSES.filter((c) => c.extend).map((c) => [c.slug, c] as const))('%s — 모듈 시간 밖의 시간이 무엇인지 적는다', (_s, c) => {
    const html = text(renderToString(<CourseDetail c={c} />))
    expect(html).toContain('모듈 시간은 강의와 따라 하는 실습만 셉니다')
  })
})

describe('프로젝트형 — 1:1 코칭은 강사와 기술 튜터가 함께', () => {
  const c = findCourse('project')!
  it('소개 · 설명 · FAQ · 코칭 안내가 같은 말을 한다', () => {
    expect(c.answer).toContain('강사와 기술 튜터가')
    expect(c.description).toContain('강사와 기술 튜터가')
    const faq = c.faq.find((f) => f.q === '코칭은 어떻게 진행되나요?')!.a
    expect(faq).toContain('강사와 기술 튜터가')
    expect(c.extend!.note).toContain('강사와 기술 튜터가')
    expect(c.extend!.note).toContain('6시간씩 2회')
  })
})

describe("'자기 업무로 실습' — 실습은 업무를 본뜬 예제(가상 데이터)라는 FAQ와 맞춘다", () => {
  it('홈 숫자 띠 · 수업 방식 문장 · 브랜드 한 줄', () => {
    for (const s of [...why.scenes.map((i) => i.line), how.capAfter, how.aria]) {
      expect(s).not.toMatch(/업무로 실습/)
    }
  })
  it.each(COURSES.map((c) => [c.slug, c] as const))('%s — 과정 제목 · 첫 문단', (_s, c) => {
    for (const s of [c.h1, c.title, c.answer, c.description]) expect(s).not.toMatch(/업무로 실습/)
  })
})

describe("푸터 '수강생은 … 실습합니다' 문장 삭제 (2026-12-06 오너)", () => {
  it('푸터 · 구조화 데이터 · 브랜드 상수에 없다', () => {
    expect(text(renderToString(<Footer />))).not.toContain('수강생은')
    expect(JSON.stringify(orgLd())).not.toContain('수강생은')
    expect('BRAND_PITCH' in site).toBe(false)
  })
})

describe('첫 화면 결과물 화면 세 장 — 폰에서도 웹처럼 (2026-12-06 오너)', () => {
  it('폰 크기에서 양옆 두 장을 숨기지 않는다', () => {
    const css = readFileSync('src/styles/site.css', 'utf8')
    expect(css).not.toMatch(/\.hero__shot--0,\s*\.hero__shot--2\s*\{\s*display:\s*none/)
  })
})

describe('강의 이력은 2024년 12월부터 (2026-12-06 오너, 강사 프로필 2024.12 – 2026)', () => {
  it.each(['src/content/about.ts', 'src/content/home.ts', 'src/pages/Brief.tsx'])('%s — 기간을 2024~2026년으로 적는다', (path) => {
    const src = readFileSync(path, 'utf8')
    expect(src).not.toContain('2025~2026')
    expect(src).toContain('2024~2026')
  })
})
