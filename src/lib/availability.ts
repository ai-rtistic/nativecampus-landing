/**
 * 희망 일정 달력 — 날짜 계산 (2026-11-06). 순수 함수.
 * 날짜는 'YYYY-MM-DD' 문자열(한국 날짜)로만 다뤄 브라우저 시간대의 영향을 받지 않는다.
 * 2026-12-06 오너: 오너 캘린더의 '바쁨'으로 날짜를 닫던 마감 처리를 뺐다. 강사가 여럿이면 오너가 바빠도 다른 강사가 나갈 수 있다.
 * 강사 일정이 네이티브오피스에 모이면 '배정 가능한 강사가 없는 날'만 닫는 방식으로 되살린다.
 */
export type Availability = { from: string; to: string }
export type DayStatus = 'out' | 'weekend' | 'holiday' | 'open'

/** 달력이 보여 주는 기간 — 오늘부터 이 날수 뒤까지 */
const DAYS_AHEAD = 90
const KST_MS = 9 * 60 * 60 * 1000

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

/** 한국 날짜로 오늘 */
export const todayInKorea = (now: number = Date.now()) => toDay(new Date(now + KST_MS))

/** 오늘부터 DAYS_AHEAD일 뒤까지 */
export const windowFrom = (today: string): Availability => ({ from: today, to: toDay(new Date(toDate(today).getTime() + DAYS_AHEAD * 86_400_000)) })

/** 오늘(from)과 범위 밖은 고를 수 없고, 주말과 공휴일도 받지 않는다. 준비 기간으로 닫는 날은 없다 (2026-12-03 오너: 모두 열기) */
export function dayStatus(day: string, availability: Availability): DayStatus {
  if (day <= availability.from || day > availability.to) return 'out'
  const weekday = toDate(day).getUTCDay()
  if (weekday === 0 || weekday === 6) return 'weekend'
  return HOLIDAYS.has(day) ? 'holiday' : 'open'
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

/** 준비에 걸리는 2주를 뺀 기간 — 달력을 처음 펼 달을 정할 때만 쓴다. 날짜를 닫지는 않는다 */
export const leadFrom = (availability: Availability): Availability => ({ ...availability, from: toDay(new Date(toDate(availability.from).getTime() + 14 * 86_400_000)) })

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
