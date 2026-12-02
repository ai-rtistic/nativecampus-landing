/**
 * 문의 — 구글폼 formResponse로 보낸다(사이트를 떠나지 않고, 응답은 폼 시트에 쌓인다).
 * 폼 주소가 비어 있으면 아무 데도 보내지 않는다: 메일 주소는 화면에 적지 않기로 했으므로 mailto로 대신하지 않는다.
 */
import { FORM } from '../data/site'
import { formatDays, readAvailability, type Availability } from './availability'
import { won } from './estimate'
import { quoteFor, type QuoteInput } from './quote'

export type InquiryField = keyof typeof FORM.fields
export type Inquiry = Record<InquiryField, string>
export type FormConfig = { action: string; fields: Record<InquiryField, string> }

export async function submitInquiry(
  data: Inquiry,
  form: FormConfig = FORM,
  fetcher: typeof fetch = fetch,
): Promise<'sent' | 'not-connected' | 'failed'> {
  if (!form.action) return 'not-connected'
  const body = new URLSearchParams()
  for (const key of Object.keys(form.fields) as InquiryField[]) {
    if (form.fields[key]) body.set(form.fields[key], data[key])
  }
  try {
    // 구글폼은 CORS를 열지 않는다 — no-cors라 응답은 볼 수 없고, 네트워크 오류만 실패로 안다
    await fetcher(form.action, { method: 'POST', mode: 'no-cors', body })
    return 'sent'
  } catch {
    return 'failed'
  }
}

/** 하고 싶은 일 + 견적 섹션에서 정한 조건 + 고른 날짜 → 문의 내용 한 덩어리 */
export function buildNote(note: string, quote: QuoteInput | null, days: string[]): string {
  const lines = [note.trim()]
  if (quote) {
    const q = quoteFor(quote)
    if (q.ok) {
      const mode = quote.mode === 'onsite' ? '출강' : '비대면'
      const cohorts = quote.mode === 'onsite' && q.cohorts > 1 ? ` · ${q.cohorts}차수` : ''
      lines.push(`견적 조건: ${quote.headcount}명 · ${quote.days}일 · 하루 ${quote.hoursPerDay}시간 · ${mode}${cohorts} → VAT 별도 ${won(q.total)}`)
    }
  }
  if (days.length > 0) lines.push(`희망 날짜: ${formatDays(days)}`)
  return lines.filter(Boolean).join('\n')
}

export type AvailabilityState = { kind: 'loading' } | { kind: 'manual' } | { kind: 'calendar'; availability: Availability }

/** /api/availability 응답 → 달력 또는 직접 적는 칸. 형식이 틀리면 빈 날로 믿지 않는다 */
export async function availabilityState(res: Response | null): Promise<AvailabilityState> {
  if (!res || !res.ok) return { kind: 'manual' }
  try {
    const availability = readAvailability(await res.json())
    return availability ? { kind: 'calendar', availability } : { kind: 'manual' }
  } catch {
    return { kind: 'manual' }
  }
}

/** ms 뒤에 끊기는 신호 — AbortSignal.timeout이 없는 브라우저(Safari 16 미만)는 setTimeout으로 대신한다 */
export function timeoutSignal(ms: number): AbortSignal {
  if (typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms)
  const controller = new AbortController()
  setTimeout(() => controller.abort(), ms)
  return controller.signal
}
