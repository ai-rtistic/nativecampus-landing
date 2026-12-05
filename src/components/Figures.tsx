/**
 * 상세 페이지 도표 — 본문 사이에 끼워 내용을 설명한다 (2026-12-03 오너: 시각화를 많이, 신경 써서 쓴 글처럼).
 * 데이터는 content/cases/*.ts의 Figure. 숫자는 원본에 적힌 것만 그린다. 그림은 HTML·CSS로만(차트 라이브러리 없음) 그려
 * 프리렌더 HTML에 그대로 남고, 화면 읽기 프로그램도 글로 읽는다.
 */
import type { Figure } from '../content/cases/types'

const day = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 86_400_000
const md = (iso: string) => `${+iso.slice(5, 7)}/${+iso.slice(8, 10)}`

function Frame({ title, caption, wide = true, children }: { title?: string; caption?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <figure className={`fig${wide ? ' fig--wide' : ''}`}>
      {title ? <p className="fig__title">{title}</p> : null}
      {children}
      {caption ? <figcaption className="fig__cap">{caption}</figcaption> : null}
    </figure>
  )
}

/** 실제 날짜 흐름 — 기간 막대(사전학습)와 날짜 점(피드백·오프라인) */
function Gantt({ f }: { f: Extract<Figure, { fig: 'gantt' }> }) {
  const a = day(f.from)
  const span = day(f.to) - a + 1
  const at = (iso: string) => ((day(iso) - a) / span) * 100
  const months: string[] = []
  for (let d = a; d < a + span; d++) {
    const iso = new Date(d * 86_400_000).toISOString().slice(0, 10)
    if (iso.endsWith('-01') || d === a) months.push(iso)
  }
  return (
    <Frame title={f.title} caption={f.caption}>
      <div className="gantt">
        <div className="gantt__axis" aria-hidden="true">
          <span />
          <div className="gantt__track">
            {months.map((m) => (
              <span key={m} className="gantt__tick" style={{ left: `${at(m)}%` }}>
                {+m.slice(5, 7)}월
              </span>
            ))}
          </div>
        </div>
        {f.rows.map((r) => (
          <div key={r.label} className="gantt__row">
            <span className="gantt__label">{r.label}</span>
            <div className="gantt__track">
              {r.marks.map((m) =>
                m.to ? (
                  <span key={m.at} className={`gantt__bar gantt__bar--${m.kind ?? 'on'}`} style={{ left: `${at(m.from)}%`, width: `${((day(m.to) - day(m.from) + 1) / span) * 100}%` }}>
                    {m.at}
                  </span>
                ) : (
                  <span key={m.at} className={`gantt__dot gantt__dot--${m.kind ?? 'on'}`} style={{ left: `${at(m.from)}%` }}>
                    <span className="gantt__at">{m.at}</span>
                    <span className="sr-only">{md(m.from)}</span>
                  </span>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/** 하루씩 시간 배분 — 분이 있으면 그 비율로, 없으면 하루를 고르게 나눈다 */
function Schedule({ f }: { f: Extract<Figure, { fig: 'schedule' }> }) {
  return (
    <Frame title={f.title} caption={f.caption}>
      <div className="sched">
        {f.days.map((d) => (
          <div key={d.day} className="sched__day">
            <span className="sched__name">{d.day}</span>
            <ol className="sched__blocks">
              {d.blocks.map((b) => (
                <li key={b.label} className={`sched__b sched__b--${b.kind}`} style={{ flexGrow: b.min ?? 1 }}>
                  <span>{b.label}</span>
                  {b.min ? <small>{b.min}분</small> : null}
                </li>
              ))}
            </ol>
          </div>
        ))}
        <p className="sched__key" aria-hidden="true">
          <i className="sched__k sched__k--learn" />
          이론·시연 <i className="sched__k sched__k--build" />
          각자 만들기 <i className="sched__k sched__k--show" />
          시연
        </p>
      </div>
    </Frame>
  )
}

/** 전후 작업 순서 — 왼쪽은 손으로 하던 일, 오른쪽은 지금 프로그램이 하는 일 */
function Process({ f }: { f: Extract<Figure, { fig: 'process' }> }) {
  return (
    <Frame title={f.title} caption={f.caption}>
      <div className="proc">
        <div className="proc__col proc__col--before">
          <p className="proc__head">
            <span>
              {f.before.label ?? '전'} · {f.before.by ?? '손으로'}
            </span>
            {f.before.time ? <b>{f.before.time}</b> : null}
          </p>
          <ol className="proc__steps">
            {f.before.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <span className="proc__arrow" aria-hidden="true">→</span>
        <div className={`proc__col proc__col--after${f.after.label === '목표' ? ' proc__col--goal' : ''}`}>
          <p className="proc__head">
            <span>
              {f.after.label ?? '후'} · {f.after.by}
            </span>
            {f.after.time ? <b>{f.after.time}</b> : null}
          </p>
          {f.after.input ? (
            <p className="proc__io">
              <span>넣는 것</span>
              {f.after.input}
            </p>
          ) : null}
          <ol className="proc__steps">
            {f.after.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {f.after.output ? (
            <p className="proc__io proc__io--out">
              <span>나오는 것</span>
              {f.after.output}
            </p>
          ) : null}
        </div>
      </div>
    </Frame>
  )
}

/** 전후 시간 막대 — 가장 긴 값을 꽉 찬 폭으로 */
function Bars({ f }: { f: Extract<Figure, { fig: 'bars' }> }) {
  const max = Math.max(...f.rows.map((r) => r.before))
  return (
    <Frame title={f.title} caption={f.caption}>
      <div className="bars">
        {f.rows.map((r) => (
          <div key={r.label} className="bars__row">
            <p className="bars__label">{r.label}</p>
            <div className="bars__line">
              <span className="bars__bar bars__bar--before" style={{ '--w': r.before / max } as React.CSSProperties} />
              <span className="bars__v">전 {r.beforeText}</span>
            </div>
            <div className="bars__line">
              <span className="bars__bar bars__bar--after" style={{ '--w': r.after / max } as React.CSSProperties} />
              <span className="bars__v bars__v--after">후 {r.afterText}</span>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

/** 항목 하나가 몇 건인지 — '댓글 모니터링 요약 (2건)'은 2건 */
export const itemCount = (item: string) => Number(item.match(/\((\d+)건\)$/)?.[1] ?? 1)
export const groupCount = (items: string[]) => items.reduce((n, it) => n + itemCount(it), 0)

/** 결과물 지도 — 업무 묶음별 개수와 이름 */
function Groups({ f }: { f: Extract<Figure, { fig: 'groups' }> }) {
  const total = f.groups.reduce((n, g) => n + groupCount(g.items), 0)
  return (
    <Frame title={f.title} caption={f.caption}>
      <div className="groups">
        {!f.noTotal && (
          <p className="groups__total">
            <b>{total}</b>
            <span>건</span>
          </p>
        )}
        <div className="groups__grid">
          {f.groups.map((g) => (
            <section key={g.name} className="groups__g">
              <p className="groups__name">
                {g.name}
                <span>{groupCount(g.items)}</span>
              </p>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Frame>
  )
}

/** top: 제목 바로 아래 사진 — 첫 화면의 가장 큰 요소(LCP)라 늦게 받지 않는다. 본문 사진은 lazy */
export function Photo({ src, alt, caption, w, h, className = '', top = false }: { src: string; alt: string; caption: string; w: number; h: number; className?: string; top?: boolean }) {
  return (
    <figure className={`fig fig--wide fig--photo ${className}`}>
      <img src={src} alt={alt} width={w} height={h} loading={top ? 'eager' : 'lazy'} decoding={top ? 'auto' : 'async'} />
      <figcaption className="fig__cap">{caption}</figcaption>
    </figure>
  )
}

export function FigureBlock({ f }: { f: Figure }) {
  switch (f.fig) {
    case 'gantt':
      return <Gantt f={f} />
    case 'schedule':
      return <Schedule f={f} />
    case 'process':
      return <Process f={f} />
    case 'bars':
      return <Bars f={f} />
    case 'groups':
      return <Groups f={f} />
    case 'photo':
      return <Photo {...f} />
    case 'pull':
      return (
        <blockquote className="pull">
          <p>{f.text}</p>
          <cite>{f.who}</cite>
        </blockquote>
      )
  }
}
