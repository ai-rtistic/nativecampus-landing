import { useEffect, useRef, useState } from 'react'
import { contact as copy } from '../content/home'
import { afterSubmit, buildNote, INPUT_MAX, submitInquiry, type Inquiry } from '../lib/inquiry'
import { formatDays } from '../lib/availability'
import { visitSourceLine } from '../lib/visit'
import type { Carry } from './QuoteCalendar'

type Status = 'idle' | 'sending' | 'sent' | 'not-connected' | 'failed'

/** 마지막으로 누른 data-cta 버튼 — 어느 버튼에서 문의가 왔는지 숨은 칸에 남긴다 */
function useLastCta() {
  const ref = useRef('direct')
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('[data-cta]')
      if (el) ref.current = el.getAttribute('data-cta') ?? 'direct'
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return ref
}

type Props = {
  carry?: Carry | null
  /** 과정 · 사례 페이지에 붙을 때 — 무엇을 보다가 문의했는지. 양식 위에 보여 주고 문의 내용 첫 줄로 같이 보낸다 */
  topic?: string
  title?: string
  sub?: string
}

export function Contact({ carry = null, topic, title = copy.title, sub = copy.sub }: Props) {
  const [f, setF] = useState({ company: '', name: '', email: '', size: '', when: '', note: '' })
  const [agree, setAgree] = useState(false)
  const [hp, setHp] = useState('') // 허니팟 — 사람은 못 보는 칸. 채워져 오면 입구가 스팸으로 거른다
  const [status, setStatus] = useState<Status>('idle')
  const cta = useLastCta()

  useEffect(() => {
    if (!carry) return
    setF((prev) => ({
      ...prev,
      size: carry.quote ? `${carry.quote.headcount}명` : prev.size,
      when: carry.days.length > 0 ? formatDays(carry.days) : prev.when,
    }))
  }, [carry])

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    const data: Inquiry = {
      ...f,
      // 끝에 [유입 경로] 한 줄 — 검색·블로그·AI·광고 중 어디서 온 문의인지
      note: [topic ? `${copy.topicNote}: ${topic}` : '', buildNote(f.note, carry?.quote ?? null, carry?.days ?? []), visitSourceLine()].filter(Boolean).join('\n'),
      source: `${location.pathname} · ${cta.current}`,
    }
    // 받았으면 /thanks로 옮긴다 — 옮겨 가는 동안은 '받았습니다' 안내가 보인다
    setStatus(afterSubmit(await submitInquiry(data, { page: location.href, hp }), hp, (path) => location.assign(path)))
  }

  const message = status === 'sent' ? copy.sent : status === 'not-connected' ? copy.notConnected : status === 'failed' ? copy.failed : ''

  return (
    <section id="contact" className="stage section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="stage-scene__in reveal contact__head">
          <h2 id="contact-title" className="stage-title">
            {title}
          </h2>
          <p className="stage-sub">{sub}</p>
        </div>
        <form className="contact__form" onSubmit={onSubmit}>
          {topic ? (
            <p className="body-sm contact__carried">
              {copy.topicLabel} · <b>{topic}</b>
            </p>
          ) : null}
          {carry?.quote ? <p className="body-sm contact__carried">{copy.carried}</p> : null}
          <div className="contact__grid">
            <Field label={copy.fields.company} placeholder={copy.placeholders.company} value={f.company} onChange={set('company')} maxLength={INPUT_MAX.company} required autoComplete="organization" />
            <Field label={copy.fields.name} placeholder={copy.placeholders.name} value={f.name} onChange={set('name')} maxLength={INPUT_MAX.name} required autoComplete="name" />
            <Field label={copy.fields.email} placeholder={copy.placeholders.email} value={f.email} onChange={set('email')} maxLength={INPUT_MAX.email} required type="email" autoComplete="email" />
            <Field label={copy.fields.size} placeholder={copy.placeholders.size} value={f.size} onChange={set('size')} maxLength={INPUT_MAX.size} />
            <Field label={copy.fields.when} placeholder={copy.placeholders.when} value={f.when} onChange={set('when')} maxLength={INPUT_MAX.when} />
          </div>
          <div className="contact__hp" aria-hidden="true">
            <label>
              웹사이트
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
            </label>
          </div>
          <label className="field">
            <span>{copy.fields.note}</span>
            <textarea className="input" value={f.note} onChange={set('note')} maxLength={INPUT_MAX.note} placeholder={copy.placeholders.note} required />
          </label>
          <label className="consent body-sm">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required />
            <span>
              {copy.consent} <a href="/privacy">{copy.privacy}</a>
            </span>
          </label>
          <div className="contact__actions">
            <button className="nc-btn nc-btn--primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? copy.sending : copy.submit}
            </button>
            <p className={`body-sm contact__status contact__status--${status}`} role="status">
              {message}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

function Field(props: { label: string; value: string; maxLength?: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; required?: boolean; type?: string; autoComplete?: string }) {
  const { label, ...rest } = props
  return (
    <label className="field">
      <span>
        {label}
        {props.required ? '' : ' (선택)'}
      </span>
      <input className="input" type={props.type ?? 'text'} {...rest} />
    </label>
  )
}
