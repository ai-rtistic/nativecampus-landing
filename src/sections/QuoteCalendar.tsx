import { useEffect, useState } from 'react'
import { quote as copy } from '../content/home'
import { quoteFor, LIMITS, type QuoteInput } from '../lib/quote'
import { dayStatus, firstOpenDay, formatDay, leadFrom, monthCells, monthOf, shiftMonth, todayInKorea, windowFrom, type Availability } from '../lib/availability'

export type Carry = { quote: QuoteInput | null; days: string[] }

const MAX_DAYS = 3
const WEEK = ['일', '월', '화', '수', '목', '금', '토']

export function QuoteCalendar({ onSend }: { onSend: (carry: Carry) => void }) {
  const [form, setForm] = useState({ headcount: '30', days: '1', hoursPerDay: '7' })
  const [mode, setMode] = useState<QuoteInput['mode']>('onsite')
  const input: QuoteInput = { headcount: Number(form.headcount), days: Number(form.days), hoursPerDay: Number(form.hoursPerDay), mode, cohorts: null }
  const q = quoteFor(input)

  // 오늘은 브라우저에서 센다 — 미리 그린 HTML에 빌드한 날의 달력이 박히지 않게
  const [range, setRange] = useState<Availability | null>(null)
  const [picked, setPicked] = useState<string[]>([])

  useEffect(() => setRange(windowFrom(todayInKorea())), [])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [k]: e.target.value })
  }

  return (
    <section id="quote" className="section qh" aria-labelledby="quote-title">
      <div className="wrap">
        <div className="qh__head">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="quote-title" className="title">
            {copy.title}
          </h2>
          <p className="subtitle muted">{copy.sub}</p>
        </div>

        <div className="qh__grid">
          <div className="qh__calc" aria-live="polite">
            <p className="qh__sentence">
              <span className="qh__nw">
                <InlineNumber label={copy.fields.headcount} value={form.headcount} max={LIMITS.headcount} onChange={set('headcount')} />
                명이
              </span>{' '}
              <span className="qh__nw">
                <InlineNumber label={copy.fields.days} value={form.days} max={LIMITS.days} onChange={set('days')} />일 동안,
              </span>{' '}
              <span className="qh__nw">
                하루 <InlineNumber label={copy.fields.hoursPerDay} value={form.hoursPerDay} max={LIMITS.hoursPerDay} onChange={set('hoursPerDay')} />
                시간
              </span>
            </p>
            <div className="seg qh__seg" role="group" aria-label={copy.fields.mode}>
              {(['onsite', 'remote'] as const).map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
                  {copy.modes[m]}
                </button>
              ))}
            </div>
            {q.ok ? (
              <>
                {q.overCap ? (
                  <p className="qh__fine">{copy.overCap}</p>
                ) : (
                  <ul className="qh__parts">
                    <li>{mode === 'onsite' ? `강사 1명 + 기술 튜터 ${q.tutors}명` : `강사 1명 · 비대면${q.cohorts > 1 ? ` · ${q.cohorts}회차` : ''}`}</li>
                    <li>
                      {q.billableHours}시간으로 계산{q.minCharged ? ' (출강은 하루 최소 4시간)' : ''}
                    </li>
                  </ul>
                )}
                <p className="qh__meta">{copy.priceNote}</p>
              </>
            ) : (
              <p className="muted qh__empty">{q.reason === 'empty' ? copy.empty : copy.range}</p>
            )}
            <p className="qh__fine">
              {copy.rules} {copy.extras}
            </p>
          </div>

          <div className="qh__cal">
            <p className="qh__cal-title">{copy.calendarTitle}</p>
            <p className="caption muted">{copy.calendarNote}</p>
            {range ? <Calendar availability={range} picked={picked} onPick={setPicked} /> : <div className="cal cal--wait" aria-hidden="true" />}
            <div className="qh__send">
              <p className="caption muted">{picked.length > 0 ? `고른 날짜: ${picked.map(formatDay).join(', ')}` : '날짜는 골라도, 비워 둬도 됩니다.'}</p>
              <a
                className="nc-btn nc-btn--primary"
                href="#contact"
                data-cta="quote"
                onClick={() => onSend({ quote: q.ok ? input : null, days: picked })}
              >
                {copy.send}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** 문장 속 숫자 칸 — 글자 수만큼 넓어진다 */
function InlineNumber(props: { label: string; value: string; max: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <label className="qh__num">
      <span className="sr-only">{props.label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={props.max}
        step={1}
        value={props.value}
        onChange={props.onChange}
        style={{ width: `${Math.max(1, props.value.length) + 0.9}ch` }}
      />
    </label>
  )
}

function Calendar({ availability, picked, onPick }: { availability: Availability; picked: string[]; onPick: (days: string[]) => void }) {
  // 준비에 보통 2주 넘게 걸려, 2주 뒤가 든 달부터 보여 준다. 그 앞의 날도 이전 달로 가면 고를 수 있다 (2026-12-22)
  const [month, setMonth] = useState(monthOf(firstOpenDay(leadFrom(availability)) ?? availability.from))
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
              aria-label={`${formatDay(day)}${status === 'open' ? '' : ' 선택 불가'}`}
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
