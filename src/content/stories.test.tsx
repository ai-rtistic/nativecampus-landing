/**
 * 상세 페이지 도표 — 장식이 아니라 내용을 설명한다 (2026-12-03 오너: 시각화를 많이, 신경 써서 쓴 글처럼).
 * 도표의 숫자는 본문·숫자 띠와 어긋나면 안 되고, 사진은 AI로 재구성한 것임을 밝힌다.
 */
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CASES, findCase } from './cases'
import type { Figure } from './cases/types'
import { COURSES, findCourse } from './courses'
import { findModule } from '../data/catalog'
import { tutorsFor } from '../lib/estimate'
import { CaseDetail } from '../pages/CaseDetail'
import { CourseDetail } from '../pages/CourseDetail'
import { groupCount } from '../components/Figures'

const figuresOf = (slug: string): Figure[] =>
  findCase(slug)!.sections.flatMap((s) => s.p.filter((b): b is Figure => typeof b !== 'string'))

describe('한화솔루션 사례 — 도표', () => {
  const figs = figuresOf('hanwha-solutions')
  const of = <K extends Figure['fig']>(k: K) => figs.filter((f) => f.fig === k) as Extract<Figure, { fig: K }>[]
  const c = findCase('hanwha-solutions')!

  it('날짜 흐름·3일 시간 배분·전후 비교·시간 막대·결과물 지도·현장 사진이 다 있다', () => {
    for (const k of ['gantt', 'schedule', 'process', 'bars', 'groups', 'photo'] as const) expect(of(k).length, k).toBeGreaterThan(0)
  })

  it('결과물 지도는 22건 — 숫자 띠의 22건과 같다', () => {
    const total = of('groups')[0].groups.reduce((n, g) => n + g.items.length, 0)
    expect(total).toBe(22)
    expect(c.numbers.some((n) => n.n === `${total}건`)).toBe(true)
  })

  it('시간 막대와 전후 비교는 숫자 띠의 2시간 30분 → 20분과 같다', () => {
    const bar = of('bars')[0].rows.find((r) => r.label.includes('염산'))!
    expect([bar.before, bar.after, bar.beforeText, bar.afterText]).toEqual([150, 20, '2시간 30분', '20분'])
    const p = of('process')[0]
    expect(`${p.before.time} → ${p.after.time}`).toBe(c.numbers[0].n)
  })

  it('날짜 흐름의 표시는 모두 기간 안에 있다', () => {
    for (const g of of('gantt')) {
      for (const r of g.rows) for (const m of r.marks) {
        expect(m.from >= g.from && (m.to ?? m.from) <= g.to, `${r.label} ${m.at}`).toBe(true)
      }
    }
  })

  it('3일 배분의 첫날 모듈은 6개 — 본문의 "모듈 여섯 개"와 같다', () => {
    expect(of('schedule')[0].days[0].blocks.length).toBe(6)
  })
})

describe('모든 사례 — 사진', () => {
  it('사진은 파일이 있고, AI로 재구성한 이미지라고 밝힌다', () => {
    for (const c of CASES) {
      for (const f of c.sections.flatMap((s) => s.p)) {
        if (typeof f === 'string' || f.fig !== 'photo') continue
        expect(existsSync(join('public', f.src)), f.src).toBe(true)
        expect(f.caption, f.src).toContain('AI로 재구성')
      }
    }
  })
})

describe('신입 과정 — 하루 시간표', () => {
  const c = findCourse('new-hire')!

  it('하루 8시간 = 배우는 시간 6시간 + 팀 과제 2시간 (구성 예시와 같다)', () => {
    const hours = (kind?: string) => c.day!.blocks.filter((b) => !kind || b.kind === kind).reduce((n, b) => n + b.hours, 0)
    expect([hours(), hours('learn'), hours('team')]).toEqual([8, 6, 2])
    expect(c.plans[0].detail).toContain('배우는 시간 6시간, 팀 과제 2시간')
  })

  it('배우는 칸은 과정표 모듈이고, 시간이 과정표와 같다', () => {
    for (const b of c.day!.blocks.filter((x) => x.kind === 'learn')) {
      const m = findModule(b.module!)
      expect(m, b.module).toBeTruthy()
      expect(b.hours).toBe(m!.hours)
    }
  })

  it('며칠 더 하면 붙는 모듈도 과정표에 있다', () => {
    for (const id of c.extend!.moduleIds) expect(findModule(id), id).toBeTruthy()
  })
})

describe('튜터 수 — 견적 계산과 같은 규칙', () => {
  it('15명까지 1명, 35명까지 2명, 그 위로 15명마다 1명', () => {
    expect([15, 16, 35, 36, 50, 51, 65, 66, 80].map(tutorsFor)).toEqual([1, 2, 2, 3, 3, 4, 4, 5, 5])
  })
})

describe('상세 페이지에 도표가 그려진다', () => {
  it('사례: 도표 제목이 화면에 나온다', () => {
    const html = renderToString(<CaseDetail c={findCase('hanwha-solutions')!} />)
    for (const f of figuresOf('hanwha-solutions')) if ('title' in f && f.title) expect(html, f.title).toContain(f.title)
  })
  it('과정: 하루 시간표와 튜터 도표가 나온다', () => {
    const html = renderToString(<CourseDetail c={findCourse('new-hire')!} />)
    expect(html).toContain(findCourse('new-hire')!.day!.title)
    expect(html).toContain('튜터')
  })
})

describe('모든 사례 — 도표가 내용을 설명한다 (2026-12-03 오너: 전체로 넓힘)', () => {
  it.each(CASES.map((c) => [c.slug, c] as const))('%s — 인용을 뺀 도표가 2개 이상', (_slug, c) => {
    const figs = c.sections.flatMap((s) => s.p.filter((b): b is Figure => typeof b !== 'string' && b.fig !== 'pull'))
    expect(figs.length).toBeGreaterThanOrEqual(2)
  })
  it.each(CASES.map((c) => [c.slug, c] as const))('%s — 날짜 흐름의 표시는 기간 안에', (_slug, c) => {
    for (const g of c.sections.flatMap((s) => s.p).filter((b): b is Extract<Figure, { fig: 'gantt' }> => typeof b !== 'string' && b.fig === 'gantt')) {
      for (const r of g.rows) for (const m of r.marks) expect(m.from >= g.from && (m.to ?? m.from) <= g.to, `${r.label} ${m.at}`).toBe(true)
    }
  })
})

describe('모든 과정 — 한눈에와 시간표', () => {
  it.each(COURSES.map((c) => [c.slug, c] as const))('%s — 한눈에 4칸, 시간표나 넓히기 중 하나는 있다', (_slug, c) => {
    expect(c.facts?.length).toBe(4)
    expect(Boolean(c.day || c.extend)).toBe(true)
  })
  it.each(COURSES.filter((c) => c.day).map((c) => [c.slug, c] as const))('%s — 시간표의 배우는 칸은 과정표 모듈 시간 그대로, 합계는 구성 예시에 있는 시간', (_slug, c) => {
    for (const b of c.day!.blocks.filter((x) => x.kind === 'learn')) {
      expect(findModule(b.module!), b.module).toBeTruthy()
      expect(b.hours, b.module).toBe(findModule(b.module!)!.hours)
    }
    const total = c.day!.blocks.reduce((n, b) => n + b.hours, 0)
    expect(c.plans.some((p) => `${p.name} ${p.detail}`.includes(`${total}시간`)), `${total}시간`).toBe(true)
  })
  it.each(COURSES.filter((c) => c.extend).map((c) => [c.slug, c] as const))('%s — 넓히기 모듈은 과정표에 있다', (_slug, c) => {
    for (const id of c.extend!.moduleIds) expect(findModule(id), id).toBeTruthy()
  })
})

describe('모든 사례 — 결과물 지도의 합계 (2026-12-05: 넥슨 29건이 25건으로 보이던 오류)', () => {
  const groupsOf = CASES.flatMap((c) =>
    c.sections.flatMap((s) => s.p.filter((b): b is Extract<Figure, { fig: 'groups' }> => typeof b !== 'string' && b.fig === 'groups').map((f) => ({ slug: c.slug, f }))),
  )

  it("'(2건)' 항목은 2건으로 센다", () => {
    expect(groupCount(['댓글 모니터링 요약 (2건)', '배포 후 웹 페이지 점검'])).toBe(3)
  })

  it('제목에 N건이 있으면 큰 합계와 같거나, 합계를 숨긴다', () => {
    for (const { slug, f } of groupsOf) {
      const m = f.title.match(/(\d+)건/)
      if (!m || f.noTotal) continue
      const total = f.groups.reduce((n, g) => n + groupCount(g.items), 0)
      expect(total, `${slug} ${f.title}`).toBe(Number(m[1]))
    }
  })

  it('넥슨 사전과제 지도는 29건', () => {
    const f = groupsOf.find((g) => g.slug === 'nexon-korea')!.f
    expect(f.groups.map((g) => groupCount(g.items))).toEqual([8, 8, 5, 4, 4])
    expect(renderToString(<CaseDetail c={findCase('nexon-korea')!} />)).toContain('<b>29</b>')
  })
})
