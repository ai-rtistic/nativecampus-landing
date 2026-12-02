import { describe, expect, it } from 'vitest'
import { LEAD_DAYS, dayStatus, firstOpenDay, formatDay, formatDays, isDay, monthCells, openDayCount, readAvailability, shiftMonth } from './availability'

// 오늘(from)에서 준비 기간(14일)이 지난 11-30부터 고를 수 있다. 11-30~12-02는 마감
const a = { from: '2026-11-16', to: '2027-02-27', closed: ['2026-11-30', '2026-12-01', '2026-12-02'] }

describe('마감 날짜 응답', () => {
  it('날짜 세 칸만 남긴다 — 다른 값이 와도 내보내지 않는다', () => {
    expect(readAvailability({ ...a, title: '고객사 교육' })).toEqual(a)
  })
  it.each([[{ error: 'unavailable' }], [null], [{ ...a, closed: 'x' }], [{ ...a, closed: ['2026-13-01'] }], [{ ...a, from: 'x' }]])('틀린 응답은 null — 빈 날로 믿지 않는다 %#', (raw) => {
    expect(readAvailability(raw)).toBeNull()
  })
  it('없는 날짜를 거른다', () => {
    expect(isDay('2026-12-31')).toBe(true)
    expect(isDay('2026-02-31')).toBe(false)
  })
})

describe('달력', () => {
  it('오늘·범위 밖·주말·마감을 가른다', () => {
    expect(dayStatus('2026-11-16', a)).toBe('out')
    expect(dayStatus('2027-03-01', a)).toBe('out')
    expect(dayStatus('2026-12-05', a)).toBe('weekend')
    expect(dayStatus('2026-12-01', a)).toBe('closed')
    expect(dayStatus('2026-12-03', a)).toBe('open')
  })
  it('마감이 이어지면 첫 가능일은 그 뒤 평일', () => {
    expect(firstOpenDay(a)).toBe('2026-12-03')
    expect(firstOpenDay({ from: '2026-12-04', to: '2026-12-06', closed: [] })).toBeNull()
  })
  it('1일 앞을 빈칸으로 채운다 — 2026년 12월 1일은 화요일', () => {
    const cells = monthCells('2026-12')
    expect(cells.slice(0, 3)).toEqual([null, null, '2026-12-01'])
    expect(cells[cells.length - 1]).toBe('2026-12-31')
    expect(monthCells('2028-02')).toContain('2028-02-29')
  })
  it('달을 넘기면 해가 바뀐다', () => {
    expect(shiftMonth('2026-12', 1)).toBe('2027-01')
    expect(shiftMonth('2027-01', -1)).toBe('2026-12')
  })
  it('공휴일과 대체공휴일은 고를 수 없다 — 대체 대상이 아닌 현충일 다음 날은 열려 있다', () => {
    const year = { from: '2026-11-30', to: '2027-12-31', closed: [] }
    expect(dayStatus('2026-12-25', year)).toBe('holiday')
    expect(dayStatus('2027-02-09', year)).toBe('holiday')
    expect(dayStatus('2027-02-06', year)).toBe('weekend')
    expect(dayStatus('2027-06-07', year)).toBe('open')
  })

  it('그 달에 고를 수 있는 날 수 — 주말, 공휴일, 마감을 뺀다', () => {
    expect(openDayCount('2026-12', a)).toBe(20)
    expect(openDayCount('2026-11', a)).toBe(0)
  })

  it('화면에 쓰는 날짜', () => {
    expect(formatDay('2026-12-03')).toBe('12월 3일(목)')
    expect(formatDays(['2026-12-03', '2026-12-04'])).toBe('12월 3일(목), 12월 4일(금)')
  })
})

describe('준비 기간 — 문의 후 보통 2~3주', () => {
  it('오늘부터 LEAD_DAYS일 안의 평일은 고를 수 없다(soon). 그 뒤부터 열린다', () => {
    const a = { from: '2026-12-03', to: '2027-03-03', closed: [] }
    expect(LEAD_DAYS).toBe(14)
    expect(dayStatus('2026-12-07', a)).toBe('soon')
    expect(dayStatus('2026-12-16', a)).toBe('soon')
    expect(dayStatus('2026-12-17', a)).toBe('open')
  })
  it('주말·공휴일·마감 표시는 그대로', () => {
    const a = { from: '2026-12-03', to: '2027-03-03', closed: ['2026-12-21'] }
    expect(dayStatus('2026-12-05', a)).toBe('weekend')
    expect(dayStatus('2026-12-21', a)).toBe('closed')
  })
})
