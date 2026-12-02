import { useEffect, useState } from 'react'
import { quote as copy } from '../content/home'
import { won } from '../lib/estimate'
import { RollingNumber } from '../components/RollingNumber'
import { quoteFor, LIMITS, type QuoteInput } from '../lib/quote'
import { availabilityState, timeoutSignal, type AvailabilityState } from '../lib/inquiry'
import { dayStatus, firstOpenDay, formatDay, monthCells, monthOf, shiftMonth, type Availability } from '../lib/availability'

export type Carry = { quote: QuoteInput | null; days: string[]; manual: string }

const MAX_DAYS = 3
const WEEK = ['일', '월', '화', '수', '목', '금', '토']

export function QuoteCalendar({ onSend }: { onSend: (carry: Carry) => void }) {
  const [form, setForm] = useState({ headcount: '30', days: '1', hoursPerDay: '7' })
  const [mode, setMode] = useState<QuoteInput['mode']>('onsite')
  const [cohorts, setCohorts] = useState<number | null>(null)
  const input: QuoteInput = { headcount: Number(form.headcount), days: Number(form.days), hoursPerDay: Number(form.hoursPerDay), mode, cohorts }
  const q = quoteFor(input)

  const [cal, setCal] = useState<AvailabilityState>({ kind: 'loading' })
  const [picked, setPicked] = useState<string[]>([])
  const [manual, setManual] = useState('')

  useEffect(() => {
    let alive = true
    fetch('/api/availability', { signal: timeoutSignal(9000) })
      .then((res) => availabilityState(res), () => availabilityState(null))
      .then((s) => alive && setCal(s))
    return () => {
      alive = false
    }
  }, [])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [k]: e.target.value })
    if (k === 'headcount') setCohorts(null)
  }

  return (
    <section id="quote" className="section section--soft" aria-labelledby="quote-title">
      <div className="wrap spec">
        <div className="spec__head">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="quote-title" className="title">
            {copy.title}
          </h2>
          <p className="subtitle muted">{copy.sub}</p>
          <p className="caption muted">{copy.rules}</p>
        </div>
        <div className="spec__body quote">
          <div className="quote__inputs">
            <NumberField label={copy.fields.headcount} unit="명" value={form.headcount} max={LIMITS.headcount} onChange={set('headcount')} />
            <NumberField label={copy.fields.days} unit="일" value={form.days} max={LIMITS.days} onChange={set('days')} />
            <NumberField label={copy.fields.hoursPerDay} unit="시간" value={form.hoursPerDay} max={LIMITS.hoursPerDay} onChange={set('hoursPerDay')} />
            <div className="field">
              <span>{copy.fields.mode}</span>
              <div className="seg" role="group" aria-label={copy.fields.mode}>
                {(['onsite', 'remote'] as const).map((m) => (
                  <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
                    {copy.modes[m]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="quote__result" aria-live="polite">
            {q.ok ? (
              <>
                {q.cohortChoices.length > 0 ? (
                  <div className="field">
                    <span>{q.cohortChoices[0].cohorts === 1 ? copy.cohortQuestion : copy.cohortSplit}</span>
                    <div className="chips">
                      {q.cohortChoices.map((c) => (
                        <button
                          key={c.cohorts}
                          type="button"
                          className={`nc-chip${q.cohorts === c.cohorts ? ' nc-chip--on' : ''}`}
                          aria-pressed={q.cohorts === c.cohorts}
                          onClick={() => setCohorts(c.cohorts)}
                        >
                          {c.cohorts === 1 ? '한 번에' : `${c.cohorts}차수`} · {c.size}명씩
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
                <p className="caption muted">VAT 별도</p>
                <p className="quote__total">
                  <RollingNumber text={won(q.total)} />
                </p>
                <p className="body-sm muted">VAT 포함 {won(q.withVat)}</p>
                <ul className="nc-facts quote__facts">
                  <li>
                    <span>구성</span>
                    <span>
                      {mode === 'onsite'
                        ? `강사 1명 + 기술 튜터 ${q.tutors}명${q.cohorts > 1 ? ` · ${q.cohorts}차수` : ''}`
                        : `강사 1명 · 비대면${q.cohorts > 1 ? ` · ${q.cohorts}회차` : ''}`}
                    </span>
                  </li>
                  <li>
                    <span>1인당</span>
                    <span>{won(q.perPerson)} (VAT 별도)</span>
                  </li>
                  <li>
                    <span>계산 시간</span>
                    <span>
                      {q.billableHours}시간{q.minCharged ? ' (출강은 하루 최소 4시간으로 셉니다)' : ''}
                    </span>
                  </li>
                </ul>
                <p className="caption muted">{copy.extras}</p>
                <p className="caption muted">{copy.adjust}</p>
              </>
            ) : (
              <p className="muted">{q.reason === 'empty' ? copy.empty : copy.range}</p>
            )}
          </div>

          <div className="quote__calendar">
            <p className="heading">{copy.calendarTitle}</p>
            {cal.kind === 'calendar' ? (
              <>
                <p className="body-sm muted">{copy.calendarNote}</p>
                <Calendar availability={cal.availability} picked={picked} onPick={setPicked} />
              </>
            ) : cal.kind === 'manual' ? (
              <label className="field">
                <span>{copy.manualLabel}</span>
                <input className="input" value={manual} onChange={(e) => setManual(e.target.value)} placeholder="예: 1월 둘째 주 화·목" />
                <span className="caption muted">{copy.manualNote}</span>
              </label>
            ) : (
              <p className="body-sm muted">일정표를 불러오는 중입니다.</p>
            )}
            {picked.length > 0 ? <p className="body-sm">고른 날짜: {picked.map(formatDay).join(', ')}</p> : null}
          </div>

          <p>
            <a
              className="nc-btn nc-btn--primary"
              href="#contact"
              data-cta="quote"
              onClick={() => onSend({ quote: q.ok ? input : null, days: picked, manual })}
            >
              {copy.send}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

function NumberField(props: { label: string; unit: string; value: string; max: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <label className="field">
      <span>{props.label}</span>
      <span className="unit-input">
        <input className="input" type="number" inputMode="numeric" min={1} max={props.max} step={1} value={props.value} onChange={props.onChange} />
        <span className="unit-input__unit">{props.unit}</span>
      </span>
    </label>
  )
}

function Calendar({ availability, picked, onPick }: { availability: Availability; picked: string[]; onPick: (days: string[]) => void }) {
  const first = firstOpenDay(availability) ?? availability.from
  const [month, setMonth] = useState(monthOf(first))
  const minMonth = monthOf(availability.from)
  const maxMonth = monthOf(availability.to)
  const toggle = (day: string) => {
    if (picked.includes(day)) onPick(picked.filter((d) => d !== day))
    else if (picked.length < MAX_DAYS) onPick([...picked, day].sort())
  }
  const [y, m] = month.split('-').map(Number)
  return (
    <div className="cal">
      <div className="cal__head">
        <button type="button" className="nc-btn cal__nav" disabled={month <= minMonth} onClick={() => setMonth(shiftMonth(month, -1))} aria-label="이전 달">
          ‹
        </button>
        <p className="cal__month">
          {y}년 {m}월
        </p>
        <button type="button" className="nc-btn cal__nav" disabled={month >= maxMonth} onClick={() => setMonth(shiftMonth(month, 1))} aria-label="다음 달">
          ›
        </button>
      </div>
      <div className="cal__grid" role="grid">
        {WEEK.map((w) => (
          <span key={w} className="cal__w caption muted">
            {w}
          </span>
        ))}
        {monthCells(month).map((day, i) => {
          if (!day) return <span key={`b${i}`} />
          const status = dayStatus(day, availability)
          const on = picked.includes(day)
          return (
            <button
              key={day}
              type="button"
              className={`cal__d cal__d--${status}${on ? ' is-on' : ''}`}
              disabled={status !== 'open'}
              aria-pressed={on}
              aria-label={`${formatDay(day)}${status === 'closed' ? ' 마감' : status === 'soon' ? ' 준비 기간' : status === 'open' ? '' : ' 선택 불가'}`}
              onClick={() => toggle(day)}
            >
              {Number(day.slice(8))}
            </button>
          )
        })}
      </div>
    </div>
  )
}
