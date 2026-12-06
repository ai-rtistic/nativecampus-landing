import { describe, expect, it } from 'vitest'
import { dayStatus, firstOpenDay, formatDay, formatDays, monthCells, openDayCount, shiftMonth, todayInKorea, windowFrom } from './availability'

const a = { from: '2026-11-30', to: '2027-02-27' }

describe('고를 수 있는 기간 — 브라우저에서 오늘부터 90일 (2026-12-06 오너: 마감 날짜 불러오기 없앰)', () => {
  it('한국 날짜로 오늘을 센다 — UTC 15시는 한국 다음 날 0시', () => {
    expect(todayInKorea(Date.UTC(2026, 11, 6, 14, 59))).toBe('2026-12-06')
    expect(todayInKorea(Date.UTC(2026, 11, 6, 15, 0))).toBe('2026-12-07')
  })
  it('오늘부터 90일 뒤까지', () => {
    expect(windowFrom('2026-12-06')).toEqual({ from: '2026-12-06', to: '2027-03-06' })
  })
})

describe('달력', () => {
  it('오늘·범위 밖·주말을 가르고 나머지 평일은 모두 열려 있다', () => {
    expect(dayStatus('2026-11-30', a)).toBe('out')
    expect(dayStatus('2027-03-01', a)).toBe('out')
    expect(dayStatus('2026-12-05', a)).toBe('weekend')
    expect(dayStatus('2026-12-01', a)).toBe('open')
    expect(dayStatus('2026-12-03', a)).toBe('open')
  })
  it('첫 가능일은 오늘 다음 평일 — 범위에 평일이 없으면 null', () => {
    expect(firstOpenDay(a)).toBe('2026-12-01')
    expect(firstOpenDay({ from: '2026-12-04', to: '2026-12-06' })).toBeNull()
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
    const year = { from: '2026-11-30', to: '2027-12-31' }
    expect(dayStatus('2026-12-25', year)).toBe('holiday')
    expect(dayStatus('2027-02-09', year)).toBe('holiday')
    expect(dayStatus('2027-02-06', year)).toBe('weekend')
    expect(dayStatus('2027-06-07', year)).toBe('open')
  })

  it('그 달에 고를 수 있는 날 수 — 주말과 공휴일을 뺀다', () => {
    expect(openDayCount('2026-12', a)).toBe(22)
    expect(openDayCount('2026-11', a)).toBe(0)
  })

  it('화면에 쓰는 날짜', () => {
    expect(formatDay('2026-12-03')).toBe('12월 3일(목)')
    expect(formatDays(['2026-12-03', '2026-12-04'])).toBe('12월 3일(목), 12월 4일(금)')
  })
})
