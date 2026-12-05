import { describe, expect, it, vi } from 'vitest'
import { availabilityState, buildNote, INPUT_MAX, submitInquiry, type Inquiry } from './inquiry'

const fields: Inquiry = { company: '가나다', name: '홍길동', email: 'hong@example.com', size: '30명', when: '1월', note: '교육 문의', source: '/ · hero' }

const NOFORM = { action: '', fields: { company: '', name: '', email: '', size: '', when: '', note: '', source: '' } }
const GFORM = { action: 'https://docs.google.com/forms/d/e/x/formResponse', fields: { company: 'entry.1', name: 'entry.2', email: 'entry.3', size: 'entry.4', when: 'entry.5', note: 'entry.6', source: 'entry.7' } }
const INTAKE = 'https://example.supabase.co/functions/v1/intake'
const meta = { page: 'https://nativecampus.com/', hp: '' }
const ok = () => new Response(JSON.stringify({ ok: true, id: 'x' }), { status: 200 })

describe('문의 전송 — native office 입구가 첫 수신처 (2026-12-03 오너: 세 사이트 폼 연결)', () => {
  it('입구도 구글폼도 없으면 아무 데도 보내지 않고 not-connected', async () => {
    const fetcher = vi.fn()
    await expect(submitInquiry(fields, meta, { form: NOFORM, intake: '', fetcher })).resolves.toBe('not-connected')
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('입구에 JSON 한 번 — source campus, 인원·일정·내용·유입 경로를 약속한 이름으로', async () => {
    const fetcher = vi.fn().mockResolvedValue(ok())
    await expect(submitInquiry(fields, meta, { form: NOFORM, intake: INTAKE, fetcher })).resolves.toBe('sent')
    expect(fetcher).toHaveBeenCalledTimes(1)
    const [url, init] = fetcher.mock.calls[0]
    expect(url).toBe(INTAKE)
    expect(init.method).toBe('POST')
    expect(init.headers).toEqual({ 'Content-Type': 'application/json' })
    expect(JSON.parse(init.body)).toEqual({
      source: 'campus', company: '가나다', name: '홍길동', email: 'hong@example.com',
      people: '30명', want: '1월', message: '교육 문의', page: 'https://nativecampus.com/', ref: '/ · hero', hp: '',
    })
  })

  it('비어 있는 선택 칸은 보내지 않는다', async () => {
    const fetcher = vi.fn().mockResolvedValue(ok())
    await submitInquiry({ ...fields, size: '', when: '' }, meta, { form: NOFORM, intake: INTAKE, fetcher })
    const body = JSON.parse(fetcher.mock.calls[0][1].body)
    expect(body).not.toHaveProperty('people')
    expect(body).not.toHaveProperty('want')
  })

  it('허니팟 칸 값을 그대로 넘긴다 — 걸러내는 건 입구가 한다', async () => {
    const fetcher = vi.fn().mockResolvedValue(ok())
    await submitInquiry(fields, { ...meta, hp: 'spam' }, { form: NOFORM, intake: INTAKE, fetcher })
    expect(JSON.parse(fetcher.mock.calls[0][1].body).hp).toBe('spam')
  })

  it('입구가 400이면 failed', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: false, error: 'bad' }), { status: 400 }))
    await expect(submitInquiry(fields, meta, { form: NOFORM, intake: INTAKE, fetcher })).resolves.toBe('failed')
  })

  it('입구가 네트워크 오류면 failed', async () => {
    const fetcher = vi.fn().mockRejectedValue(new TypeError('network'))
    await expect(submitInquiry(fields, meta, { form: NOFORM, intake: INTAKE, fetcher })).resolves.toBe('failed')
  })

  it('구글폼이 있으면 그쪽에도 no-cors로 entry id에 담아 보낸다', async () => {
    const fetcher = vi.fn().mockResolvedValue(ok())
    await expect(submitInquiry(fields, meta, { form: GFORM, intake: INTAKE, fetcher })).resolves.toBe('sent')
    const g = fetcher.mock.calls.find(([u]) => u === GFORM.action)!
    expect(g[1].mode).toBe('no-cors')
    expect((g[1].body as URLSearchParams).get('entry.1')).toBe('가나다')
    expect((g[1].body as URLSearchParams).get('entry.7')).toBe('/ · hero')
  })

  it('입구가 실패해도 구글폼이 가면 sent', async () => {
    const fetcher = vi.fn((url: string) => (url === INTAKE ? Promise.reject(new TypeError('down')) : Promise.resolve(new Response(null, { status: 200 }))))
    await expect(submitInquiry(fields, meta, { form: GFORM, intake: INTAKE, fetcher: fetcher as unknown as typeof fetch })).resolves.toBe('sent')
  })

  it('둘 다 실패하면 failed', async () => {
    const fetcher = vi.fn().mockRejectedValue(new TypeError('network'))
    await expect(submitInquiry(fields, meta, { form: GFORM, intake: INTAKE, fetcher })).resolves.toBe('failed')
  })

  it('입력 칸 길이는 입구 제한 안 — 넘치면 400이라 칸에서 미리 막는다', () => {
    // 입구 제한: company 200 · name 100 · email 200 · people 50 · want 300 · message 5000
    expect(INPUT_MAX).toEqual({ company: 200, name: 100, email: 200, size: 50, when: 300, note: 4500 })
    // note는 견적 조건·희망 날짜 줄이 붙어 message가 되므로 여유를 둔다
    const longest = buildNote('가'.repeat(INPUT_MAX.note), { headcount: 300, days: 10, hoursPerDay: 8, mode: 'onsite', cohorts: 4 }, Array.from({ length: 3 }, (_, i) => `2027-01-1${i}`))
    expect(longest.length).toBeLessThanOrEqual(5000)
  })

  it('기본 입구 주소는 native office intake', async () => {
    const { INTAKE: real } = await import('../data/site')
    expect(real).toBe('https://kbctvvuxypbfghvsqwej.supabase.co/functions/v1/intake')
  })
})

describe('문의 내용 묶기', () => {
  it('하고 싶은 일 + 견적 조건 + 고른 날짜를 한 글로', () => {
    const note = buildNote('신입 교육 문의', { headcount: 30, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null }, ['2027-01-12', '2027-01-14'])
    expect(note).toContain('신입 교육 문의')
    expect(note).toContain('견적 조건: 30명 · 1일 · 하루 7시간 · 출강')
    expect(note).not.toMatch(/원|VAT/)
    expect(note).not.toContain('정원 초과')
    expect(note).toContain('희망 날짜: 1월 12일(화), 1월 14일(목)')
  })

  it('한 차수 정원(40명)을 넘으면 차수 구성은 협의로 적는다', () => {
    const note = buildNote('', { headcount: 100, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null }, [])
    expect(note).toBe('견적 조건: 100명 · 1일 · 하루 7시간 · 출강 · 한 차수 정원 초과(차수 구성 협의)')
  })

  it('견적·날짜가 없으면 하고 싶은 일만', () => {
    expect(buildNote('문의', null, [])).toBe('문의')
  })
})

describe('달력 응답', () => {
  it('응답이 없거나 실패면 직접 적는 칸', async () => {
    expect(await availabilityState(null)).toEqual({ kind: 'manual' })
    expect(await availabilityState(new Response('{}', { status: 502 }))).toEqual({ kind: 'manual' })
    expect(await availabilityState(new Response('not json', { status: 200 }))).toEqual({ kind: 'manual' })
  })

  it('올바른 응답이면 달력', async () => {
    const body = JSON.stringify({ from: '2026-12-02', to: '2027-03-02', closed: ['2026-12-10'] })
    expect(await availabilityState(new Response(body, { status: 200 }))).toEqual({ kind: 'calendar', availability: { from: '2026-12-02', to: '2027-03-02', closed: ['2026-12-10'] } })
  })
})

describe('시간 초과 신호', () => {
  it('AbortSignal.timeout이 없는 브라우저(구형 Safari)에서도 시간이 지나면 끊긴다', async () => {
    const { timeoutSignal } = await import('./inquiry')
    vi.useFakeTimers()
    const original = AbortSignal.timeout
    // @ts-expect-error — 구형 브라우저 흉내
    AbortSignal.timeout = undefined
    try {
      const signal = timeoutSignal(9000)
      expect(signal.aborted).toBe(false)
      vi.advanceTimersByTime(9000)
      expect(signal.aborted).toBe(true)
    } finally {
      AbortSignal.timeout = original
      vi.useRealTimers()
    }
  })
})
