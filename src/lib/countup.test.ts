import { describe, expect, it } from 'vitest'
import { frameText, parseStat } from './countup'

describe('숫자 올라가기', () => {
  it('숫자와 앞뒤 글자를 나눈다', () => {
    expect(parseStat('100%')).toEqual({ prefix: '', value: 100, decimals: 0, comma: false, suffix: '%' })
    expect(parseStat('4.6+')).toEqual({ prefix: '', value: 4.6, decimals: 1, comma: false, suffix: '+' })
    expect(parseStat('6,000명+')).toEqual({ prefix: '', value: 6000, decimals: 0, comma: true, suffix: '명+' })
  })

  it('숫자가 없으면 null — 그대로 보여 준다', () => {
    expect(parseStat('세 번째')).toBeNull()
  })

  it('진행률 0은 0, 1은 원래 글자 그대로', () => {
    const s = parseStat('6,000명+')!
    expect(frameText(s, 0)).toBe('0명+')
    expect(frameText(s, 1)).toBe('6,000명+')
    expect(frameText(parseStat('4.6+')!, 1)).toBe('4.6+')
    expect(frameText(parseStat('4.6+')!, 0)).toBe('0.0+')
  })

  it('중간 값은 자릿수 형식을 지킨다', () => {
    expect(frameText(parseStat('100%')!, 0.5)).toMatch(/^\d{1,3}%$/)
    expect(frameText(parseStat('4.6+')!, 0.5)).toMatch(/^\d\.\d\+$/)
  })
})
