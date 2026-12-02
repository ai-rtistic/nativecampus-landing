/**
 * 희망 일정 달력 — 마감 날짜 응답 검증과 날짜 계산 (2026-11-06). 순수 함수.
 * 날짜는 'YYYY-MM-DD' 문자열(한국 날짜)로만 다뤄 브라우저 시간대의 영향을 받지 않는다.
 * import는 api/availability.ts에서도 쓴다 — 이 파일은 다른 모듈에 기대지 않는다.
 */
export type Availability = { from: string; to: string; closed: string[] }
export type DayStatus = 'out' | 'weekend' | 'holiday' | 'soon' | 'closed' | 'open'

/**
 * 준비 기간(일) — 페이지가 '문의 후 교육까지 보통 2~3주'라고 말하므로 그 안의 날은 달력에서 고르지 않게 한다 (2026-12-03 2차 검토).
 * 급한 일정은 문의에 적어 받는다. 바꾸려면 이 숫자 하나만 고친다.
 */
export const LEAD_DAYS = 14

/**
 * 공휴일·대체공휴일 (2026-11-06 기준 2027년 월력요항 집계). 임시공휴일은 지정되면 더한다.
 * 달력은 90일 앞까지 보여 주므로 2027년 가을 전에 2028년 치를 더해야 한다.
 */
const HOLIDAYS = new Set([
  '2026-12-25',
  '2027-01-01', '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09', '2027-03-01',
  '2027-05-01', '2027-05-03', '2027-05-05', '2027-05-13', '2027-06-06', '2027-07-17', '2027-07-19',
  '2027-08-15', '2027-08-16', '2027-09-14', '2027-09-15', '2027-09-16',
  '2027-10-03', '2027-10-04', '2027-10-09', '2027-10-11', '2027-12-25', '2027-12-27',
])

const toDate = (day: string) => {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}
const toDay = (date: Date) => date.toISOString().slice(0, 10)

export const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && toDay(toDate(v)) === v

/** Apps Script 응답 → 날짜만 남긴 값. 형식이 틀리거나 error면 null — 빈 날로 믿지 않는다 */
export function readAvailability(raw: unknown): Availability | null {
  if (typeof raw !== 'object' || raw === null) return null
  const { from, to, closed } = raw as Record<string, unknown>
  if (!isDay(from) || !isDay(to) || !Array.isArray(closed) || !closed.every(isDay)) return null
  return { from, to, closed }
}

/** 오늘(from)과 범위 밖은 고를 수 없고, 주말과 공휴일, 준비 기간(LEAD_DAYS) 안의 날도 받지 않는다 */
export function dayStatus(day: string, availability: Availability): DayStatus {
  if (day <= availability.from || day > availability.to) return 'out'
  const weekday = toDate(day).getUTCDay()
  if (weekday === 0 || weekday === 6) return 'weekend'
  if (HOLIDAYS.has(day)) return 'holiday'
  if (day < toDay(new Date(toDate(availability.from).getTime() + LEAD_DAYS * 86_400_000))) return 'soon'
  return availability.closed.includes(day) ? 'closed' : 'open'
}

export const monthOf = (day: string) => day.slice(0, 7)

export function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number)
  return toDay(new Date(Date.UTC(y, m - 1 + delta, 1))).slice(0, 7)
}

/** 달력 칸 — 앞쪽 null은 1일 앞의 빈칸(일요일 시작) */
export function monthCells(month: string): (string | null)[] {
  const [y, m] = month.split('-').map(Number)
  const blanks = new Date(Date.UTC(y, m - 1, 1)).getUTCDay()
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const days = Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`)
  return [...Array<null>(blanks).fill(null), ...days]
}

/** 그 달에 고를 수 있는 날 수 */
export const openDayCount = (month: string, availability: Availability) =>
  monthCells(month).filter((day) => day && dayStatus(day, availability) === 'open').length

/** 가장 빠른 고를 수 있는 날 */
export function firstOpenDay(availability: Availability): string | null {
  for (let t = toDate(availability.from).getTime(); t <= toDate(availability.to).getTime(); t += 86_400_000) {
    const day = toDay(new Date(t))
    if (dayStatus(day, availability) === 'open') return day
  }
  return null
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
export const formatDay = (day: string) => {
  const date = toDate(day)
  return `${date.getUTCMonth() + 1}월 ${date.getUTCDate()}일(${WEEKDAYS[date.getUTCDay()]})`
}
export const formatDays = (days: string[]) => days.map(formatDay).join(', ')
