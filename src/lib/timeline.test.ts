import { describe, expect, it } from 'vitest'
import { markBox, monthCount, quarterTicks, yearTicks } from './timeline'

const AXIS = { from: '2025-06', to: '2026-12' }

describe('교육 기록 시간축 (달 단위)', () => {
  it('2025-06부터 2026-12까지는 19달', () => {
    expect(monthCount(AXIS)).toBe(19)
  })

  it('한 달짜리 기록(점)은 그 달 칸 하나를 차지한다', () => {
    const jun = markBox({ at: '2025-06' }, AXIS)
    expect(jun.left).toBe(0)
    expect(jun.width).toBeCloseTo(100 / 19)
    const sep = markBox({ at: '2025-09' }, AXIS)
    expect(sep.left).toBeCloseTo((3 / 19) * 100)
    expect(markBox({ at: '2026-12' }, AXIS).left).toBeCloseTo((18 / 19) * 100)
  })

  it('기간 기록(막대)은 시작 달부터 끝 달까지', () => {
    const b = markBox({ from: '2026-04', to: '2026-10' }, AXIS)
    expect(b.left).toBeCloseTo((10 / 19) * 100)
    expect(b.width).toBeCloseTo((7 / 19) * 100)
  })

  it('끝이 적혀 있지 않은 기록(…부터)은 시작 달 한 칸만 차지한다 — 끝을 지어내지 않는다', () => {
    expect(markBox({ from: '2025-06' }, AXIS).width).toBeCloseTo(100 / 19)
  })

  it('해가 바뀌는 자리에 눈금을 준다', () => {
    expect(yearTicks(AXIS)).toEqual([
      { year: 2025, left: 0 },
      { year: 2026, left: (7 / 19) * 100 },
    ])
  })

  it('축 밖의 달은 축 안으로 잘라 넣는다', () => {
    expect(markBox({ at: '2024-01' }, AXIS).left).toBe(0)
  })
})

describe('분기 눈금', () => {
  it('1월은 해 눈금이 맡고, 4·7·10월에만 달 이름을 단다', () => {
    expect(quarterTicks(AXIS)).toEqual([
      { label: '7월', left: (1 / 19) * 100 },
      { label: '10월', left: (4 / 19) * 100 },
      { label: '4월', left: (10 / 19) * 100 },
      { label: '7월', left: (13 / 19) * 100 },
      { label: '10월', left: (16 / 19) * 100 },
    ])
  })
})
