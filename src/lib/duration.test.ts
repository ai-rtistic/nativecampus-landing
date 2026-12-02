import { describe, expect, it } from 'vitest'
import { formatMinutes, minutesAt } from './duration'

describe('formatMinutes', () => {
  it('시간과 분을 한국어로 쓴다', () => {
    expect(formatMinutes(150)).toBe('2시간 30분')
    expect(formatMinutes(20)).toBe('20분')
    expect(formatMinutes(60)).toBe('1시간')
    expect(formatMinutes(61)).toBe('1시간 1분')
  })
  it('0분과 소수는 반올림해서 쓴다', () => {
    expect(formatMinutes(0)).toBe('0분')
    expect(formatMinutes(19.6)).toBe('20분')
  })
})

describe('minutesAt', () => {
  it('진행률 구간 밖에서는 처음과 끝 값', () => {
    expect(minutesAt(0, 150, 20, 0.3, 0.7)).toBe(150)
    expect(minutesAt(0.3, 150, 20, 0.3, 0.7)).toBe(150)
    expect(minutesAt(0.7, 150, 20, 0.3, 0.7)).toBe(20)
    expect(minutesAt(1, 150, 20, 0.3, 0.7)).toBe(20)
  })
  it('구간 안에서는 처음엔 빠르게, 끝에선 천천히 줄어든다 (ease-out)', () => {
    const mid = minutesAt(0.5, 150, 20, 0.3, 0.7)
    expect(mid).toBeLessThan(85) // 직선이면 85
    expect(mid).toBeGreaterThan(20)
  })
  it('분 단위 정수만 돌려준다', () => {
    expect(Number.isInteger(minutesAt(0.41, 150, 20, 0.3, 0.7))).toBe(true)
  })
})
