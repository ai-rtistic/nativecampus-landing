/**
 * 문의 — 첫 수신처는 사내 시스템 native office 입구(INTAKE, JSON). 구글폼 주소(FORM.action)가 있으면 그쪽에도 보낸다.
 * 둘 중 하나라도 받으면 sent. 둘 다 비어 있으면 아무 데도 보내지 않는다: 메일 주소는 화면에 적지 않기로 했으므로 mailto로 대신하지 않는다.
 */
import { FORM, INTAKE } from '../data/site'
import { formatDays } from './availability'
import { quoteFor, type QuoteInput } from './quote'

export type InquiryField = keyof typeof FORM.fields
export type Inquiry = Record<InquiryField, string>
export type FormConfig = { action: string; fields: Record<InquiryField, string> }
/** page: 보낸 화면 주소, hp: 사람에게는 보이지 않는 허니팟 칸 값(입구가 걸러 낸다) */
export type InquiryMeta = { page: string; hp: string }
type Targets = { form?: FormConfig; intake?: string; fetcher?: typeof fetch }

/** 입력 칸 최대 길이 — 입구 제한(company 200 · name 100 · email 200 · people 50 · want 300 · message 5000)을 넘으면 400.
 * note는 견적 조건·희망 날짜 줄이 붙어 message가 되므로 4500으로 여유를 둔다 */
export const INPUT_MAX = { company: 200, name: 100, email: 200, size: 50, when: 300, note: 4500 } as const

/** 입구가 약속한 본문 — 비어 있는 선택 칸은 빼고 보낸다 */
export function intakeBody(data: Inquiry, meta: InquiryMeta) {
  const opt = (v: string) => (v.trim() ? v.trim() : undefined)
  return {
    source: 'campus',
    company: data.company.trim(),
    name: data.name.trim(),
    email: data.email.trim(),
    people: opt(data.size),
    want: opt(data.when),
    message: opt(data.note),
    page: meta.page,
    ref: data.source,
    hp: meta.hp,
  }
}

async function toIntake(url: string, data: Inquiry, meta: InquiryMeta, fetcher: typeof fetch): Promise<boolean> {
  try {
    const res = await fetcher(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(intakeBody(data, meta)),
      signal: timeoutSignal(15000),
    })
    return res.ok
  } catch {
    return false
  }
}

async function toGoogleForm(form: FormConfig, data: Inquiry, fetcher: typeof fetch): Promise<boolean> {
  const body = new URLSearchParams()
  for (const key of Object.keys(form.fields) as InquiryField[]) {
    if (form.fields[key]) body.set(form.fields[key], data[key])
  }
  try {
    // 구글폼은 CORS를 열지 않는다 — no-cors라 응답은 볼 수 없고, 네트워크 오류만 실패로 안다
    await fetcher(form.action, { method: 'POST', mode: 'no-cors', body })
    return true
  } catch {
    return false
  }
}

export async function submitInquiry(
  data: Inquiry,
  meta: InquiryMeta,
  { form = FORM, intake = INTAKE, fetcher = fetch }: Targets = {},
): Promise<'sent' | 'not-connected' | 'failed'> {
  const sends: Promise<boolean>[] = []
  if (intake) sends.push(toIntake(intake, data, meta, fetcher))
  if (form.action) sends.push(toGoogleForm(form, data, fetcher))
  if (sends.length === 0) return 'not-connected'
  const results = await Promise.all(sends)
  return results.some(Boolean) ? 'sent' : 'failed'
}

/** 문의 접수 완료 페이지 — Google Ads 전환 주소(광고 설정의 '견적 요청 후 표시되는 웹페이지') */
export const THANKS_PATH = '/thanks'

/**
 * 보낸 뒤 — 받았으면 접수 완료 페이지로 옮긴다(주소가 바뀌어야 광고 전환이 잡힌다). 나머지는 그 자리에 안내만.
 * 허니팟 칸이 채워진 제출(로봇)은 옮기지 않는다 — 전환 수에 섞이지 않게
 */
export function afterSubmit(result: Awaited<ReturnType<typeof submitInquiry>>, hp: string, go: (path: string) => void) {
  if (result === 'sent' && !hp.trim()) go(THANKS_PATH)
  return result
}

/** 하고 싶은 일 + 견적 섹션에서 정한 조건 + 고른 날짜 → 문의 내용 한 덩어리 */
export function buildNote(note: string, quote: QuoteInput | null, days: string[]): string {
  const lines = [note.trim()]
  if (quote) {
    const q = quoteFor(quote)
    if (q.ok) {
      const mode = quote.mode === 'onsite' ? '출강' : '비대면'
      const cohorts = q.overCap ? ' · 한 차수 정원 초과(차수 구성 협의)' : ''
      lines.push(`견적 조건: ${quote.headcount}명 · ${quote.days}일 · 하루 ${quote.hoursPerDay}시간 · ${mode}${cohorts}`)
    }
  }
  if (days.length > 0) lines.push(`희망 날짜: ${formatDays(days)}`)
  return lines.filter(Boolean).join('\n')
}

/** ms 뒤에 끊기는 신호 — AbortSignal.timeout이 없는 브라우저(Safari 16 미만)는 setTimeout으로 대신한다 */
export function timeoutSignal(ms: number): AbortSignal {
  if (typeof AbortSignal.timeout === 'function') return AbortSignal.timeout(ms)
  const controller = new AbortController()
  setTimeout(() => controller.abort(), ms)
  return controller.signal
}
