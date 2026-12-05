import { describe, expect, it } from 'vitest'
import { quoteFor, type QuoteInput } from './quote'

const base: QuoteInput = { headcount: 30, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null }

describe('교육 조건 — 기본 4칸으로 구성만 정한다 (2026-12-05: 금액은 내지 않는다)', () => {
  it('결과에 금액 칸이 없다', () => {
    const q = quoteFor(base)
    expect(q).toMatchObject({ ok: true, tutors: 2, cohorts: 1, billableHours: 7 })
    for (const k of ['total', 'withVat', 'perPerson']) expect(q).not.toHaveProperty(k)
  })

  it('튜터 수 — 15명까지 1명, 35명까지 2명, 그 위로 15명마다 1명', () => {
    expect(quoteFor({ ...base, headcount: 15 })).toMatchObject({ tutors: 1 })
    expect(quoteFor({ ...base, headcount: 35 })).toMatchObject({ tutors: 2 })
    expect(quoteFor({ ...base, headcount: 36 })).toMatchObject({ tutors: 3 })
  })

  it('출강은 하루 2시간이어도 4시간으로 센다', () => {
    expect(quoteFor({ ...base, headcount: 20, hoursPerDay: 2 })).toMatchObject({ ok: true, minCharged: true, billableHours: 4 })
  })

  it('비대면은 강사 혼자, 최소 시간 없음, 15명마다 회차가 는다', () => {
    expect(quoteFor({ ...base, headcount: 10, days: 3, hoursPerDay: 2, mode: 'remote' })).toMatchObject({ ok: true, tutors: 0, minCharged: false, billableHours: 6, cohorts: 1 })
    expect(quoteFor({ ...base, headcount: 16, days: 1, hoursPerDay: 2, mode: 'remote' })).toMatchObject({ cohorts: 2 })
  })

  it('100명은 기본 2차수(50명씩, 튜터 3명) — 3차수를 고를 수 있다', () => {
    const q = quoteFor({ ...base, headcount: 100 })
    expect(q).toMatchObject({ ok: true, cohorts: 2, tutors: 3 })
    if (!q.ok) throw new Error('not ok')
    expect(q.cohortChoices).toEqual([
      { cohorts: 2, size: 50 },
      { cohorts: 3, size: 34 },
    ])
    expect(quoteFor({ ...base, headcount: 100, cohorts: 3 })).toMatchObject({ cohorts: 3, tutors: 2 })
  })

  it('60명까지는 차수 선택지가 없고, 비대면도 없다', () => {
    const q60 = quoteFor({ ...base, headcount: 60 })
    const qr = quoteFor({ ...base, headcount: 100, mode: 'remote' })
    expect(q60.ok && q60.cohortChoices).toEqual([])
    expect(qr.ok && qr.cohortChoices).toEqual([])
  })

  it('빈 값 · 0 · NaN은 empty', () => {
    expect(quoteFor({ ...base, headcount: 0 })).toEqual({ ok: false, reason: 'empty' })
    expect(quoteFor({ ...base, headcount: Number.NaN })).toEqual({ ok: false, reason: 'empty' })
    expect(quoteFor({ ...base, days: 0 })).toEqual({ ok: false, reason: 'empty' })
    expect(quoteFor({ ...base, hoursPerDay: 0 })).toEqual({ ok: false, reason: 'empty' })
  })

  it('범위 밖(인원 1000 초과, 하루 8시간 초과, 20일 초과, 소수)은 range', () => {
    expect(quoteFor({ ...base, headcount: 1001 })).toEqual({ ok: false, reason: 'range' })
    expect(quoteFor({ ...base, hoursPerDay: 9 })).toEqual({ ok: false, reason: 'range' })
    expect(quoteFor({ ...base, days: 21 })).toEqual({ ok: false, reason: 'range' })
    expect(quoteFor({ ...base, headcount: 12.5 })).toEqual({ ok: false, reason: 'range' })
  })
})
