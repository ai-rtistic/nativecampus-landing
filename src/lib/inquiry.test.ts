import { describe, expect, it, vi } from 'vitest'
import { availabilityState, buildNote, submitInquiry, type Inquiry } from './inquiry'

const fields: Inquiry = { company: '가나다', name: '홍길동', email: 'hong@example.com', size: '30명', when: '1월', note: '교육 문의', source: '/ · hero' }

describe('문의 전송', () => {
  it('구글폼 주소가 비어 있으면 아무 데도 보내지 않고 not-connected', async () => {
    const fetcher = vi.fn()
    await expect(submitInquiry(fields, { action: '', fields: { company: 'e.1', name: 'e.2', email: 'e.3', size: 'e.4', when: 'e.5', note: 'e.6', source: 'e.7' } }, fetcher)).resolves.toBe('not-connected')
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('주소가 있으면 no-cors POST 한 번, entry id로 값을 담는다', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 200 }))
    const form = { action: 'https://docs.google.com/forms/d/e/x/formResponse', fields: { company: 'entry.1', name: 'entry.2', email: 'entry.3', size: 'entry.4', when: 'entry.5', note: 'entry.6', source: 'entry.7' } }
    await expect(submitInquiry(fields, form, fetcher)).resolves.toBe('sent')
    expect(fetcher).toHaveBeenCalledTimes(1)
    const [url, init] = fetcher.mock.calls[0]
    expect(url).toBe(form.action)
    expect(init.method).toBe('POST')
    expect(init.mode).toBe('no-cors')
    const body = init.body as URLSearchParams
    expect(body.get('entry.1')).toBe('가나다')
    expect(body.get('entry.7')).toBe('/ · hero')
  })

  it('전송이 실패하면 failed', async () => {
    const fetcher = vi.fn().mockRejectedValue(new TypeError('network'))
    const form = { action: 'https://docs.google.com/forms/d/e/x/formResponse', fields: { company: 'a', name: 'b', email: 'c', size: 'd', when: 'e', note: 'f', source: 'g' } }
    await expect(submitInquiry(fields, form, fetcher)).resolves.toBe('failed')
  })
})

describe('문의 내용 묶기', () => {
  it('하고 싶은 일 + 견적 조건 + 고른 날짜를 한 글로', () => {
    const note = buildNote('신입 교육 문의', { headcount: 30, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null }, ['2027-01-12', '2027-01-14'])
    expect(note).toContain('신입 교육 문의')
    expect(note).toContain('견적 조건: 30명 · 1일 · 하루 7시간 · 출강')
    expect(note).toContain('VAT 별도 3,500,000원')
    expect(note).toContain('희망 날짜: 1월 12일(화), 1월 14일(목)')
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
