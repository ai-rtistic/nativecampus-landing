import { useEffect, useState } from 'react'
import { glance, quote as copy } from '../content/home'
import { glanceText, withExample } from '../lib/glance'
import { SITE } from '../data/site'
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
                {q.cohortChoices.length > 0 ? (
                  <div className="qh__cohorts">
                    <span className="caption muted">{q.cohortChoices[0].cohorts === 1 ? copy.cohortQuestion : copy.cohortSplit}</span>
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
                <p className="qh__total">
                  <RollingNumber text={won(q.total)} />
                </p>
                <p className="qh__meta">
                  VAT 별도 · VAT 포함 {won(q.withVat)} · 1인당 {won(q.perPerson)}
                </p>
                <ul className="qh__parts">
                  <li>
                    {mode === 'onsite'
                      ? `강사 1명 + 기술 튜터 ${q.tutors}명${q.cohorts > 1 ? ` · ${q.cohorts}차수` : ''}`
                      : `강사 1명 · 비대면${q.cohorts > 1 ? ` · ${q.cohorts}회차` : ''}`}
                  </li>
                  <li>
                    {q.billableHours}시간으로 계산{q.minCharged ? ' (출강은 하루 최소 4시간)' : ''}
                  </li>
                </ul>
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
            {cal.kind === 'calendar' ? (
              <>
                <p className="caption muted">{copy.calendarNote}</p>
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
            <div className="qh__send">
              <p className="caption muted">{picked.length > 0 ? `고른 날짜: ${picked.map(formatDay).join(', ')}` : '날짜는 골라도, 비워 둬도 됩니다.'}</p>
              <a
                className="nc-btn nc-btn--primary"
                href="#contact"
                data-cta="quote"
                onClick={() => onSend({ quote: q.ok ? input : null, days: picked, manual })}
              >
                {copy.send}
              </a>
            </div>
          </div>
        </div>

        <Memo />
      </div>
    </section>
  )
}

/** 품의서에 옮길 것 — 계산기·달력에 없는 항목만 한 줄로. '항목 복사'는 예전 한눈에 보기 전체를 평문으로 넣는다 */
function Memo() {
  const rows = withExample(glance.rows, glance.example)
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copyRows = () => {
    const text = glanceText(glance.copyTitle, rows, SITE)
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => setState('done'), () => setState('failed'))
    else setState('failed')
  }
  const shown = glance.rows.filter((r) => MEMO_KEYS.includes(r.k))
  return (
    <div className="qh__memo">
      <p className="qh__memo-title">품의서에 옮길 것</p>
      <dl className="qh__memo-list">
        {shown.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="qh__memo-actions">
        <a className="nc-btn" href={glance.brief.href}>
          {glance.brief.label}
        </a>
        <button type="button" className="nc-btn" onClick={copyRows}>
          {glance.copy}
        </button>
        <span className="caption muted" aria-live="polite">
          {state === 'done' ? glance.copied : state === 'failed' ? glance.failed : ''}
        </span>
      </div>
    </div>
  )
}

const MEMO_KEYS = ['서류', '장소', '보안', '고용보험 환급']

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
              aria-label={`${formatDay(day)}${status === 'closed' ? ' 마감' : status === 'open' ? '' : ' 선택 불가'}`}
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
