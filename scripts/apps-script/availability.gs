/**
 * 견적 달력용 마감 날짜 API — Google Apps Script 웹 앱으로 배포한다.
 * "바쁨" 일정이 있는 날은 하루 전체를 마감으로 친다. "한가함" 일정은 무시한다 (오너 결정 2026-11-06).
 * Freebusy는 바쁜 시간대만 돌려주므로 일정 제목·장소·참석자가 이 코드에 들어오지 않는다.
 *
 * 필요한 서비스: 편집기 왼쪽 "서비스" → Google Calendar API 추가
 */
const TIME_ZONE = 'Asia/Seoul'
const DAYS_AHEAD = 90
const DAY_MS = 24 * 60 * 60 * 1000

function doGet() {
  const from = new Date()
  const to = new Date(from.getTime() + DAYS_AHEAD * DAY_MS)
  const body = { from: dayOf(from), to: dayOf(to), closed: [] }
  try {
    const res = Calendar.Freebusy.query({
      timeMin: from.toISOString(),
      timeMax: to.toISOString(),
      timeZone: TIME_ZONE,
      items: [{ id: 'primary' }],
    })
    const calendar = res.calendars.primary
    if (calendar.errors && calendar.errors.length > 0) throw new Error('freebusy')
    body.closed = closedDays(calendar.busy || [])
  } catch (e) {
    // 원인은 내보내지 않는다. 받는 쪽은 error가 있으면 빈 날로 믿지 않는다
    return json({ error: 'unavailable' })
  }
  return json(body)
}

/** 바쁜 시간대 → 마감 날짜 목록. 끝 시각은 포함하지 않는다 (종일 일정은 다음 날 0시에 끝난다) */
function closedDays(busy) {
  const days = {}
  busy.forEach(function (b) {
    const start = new Date(b.start).getTime()
    const last = new Date(b.end).getTime() - 1
    for (let t = start; t <= last; t += DAY_MS) days[dayOf(new Date(t))] = true
    if (last >= start) days[dayOf(new Date(last))] = true
  })
  return Object.keys(days).sort()
}

function dayOf(date) {
  return Utilities.formatDate(date, TIME_ZONE, 'yyyy-MM-dd')
}

function json(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON)
}
