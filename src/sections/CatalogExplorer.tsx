import { useMemo, useState } from 'react'
import { catalog } from '../content/home'
import { CATALOG, TRACKS, searchModules, type CatalogModule, type Track } from '../data/catalog'

export function ModuleCard({ m }: { m: CatalogModule }) {
  return (
    <article className="module">
      <p className="caption muted">
        {m.track} · {m.level} · {m.hours}시간
      </p>
      <h3 className="module__title">{m.title}</h3>
      <p className="body-sm">{m.learn}</p>
      <p className="body-sm muted">실습: {m.practice}</p>
      <p className="body-sm">
        <span className="blue">결과물</span> {m.output}
      </p>
    </article>
  )
}

/** 트랙 칩 + 검색 → 모듈 카드. limit이 있으면 그만큼만 보여 주고 전체 보기로 넘긴다 */
export function ModuleBrowser({ limit }: { limit?: number }) {
  const [track, setTrack] = useState<Track | null>(null)
  const [query, setQuery] = useState('')
  const list = useMemo(() => searchModules(query, track ? CATALOG.filter((m) => m.track === track) : CATALOG), [query, track])
  const shown = limit ? list.slice(0, limit) : list
  return (
    <div className="browser">
      <div className="chips" role="group" aria-label="트랙">
        <button type="button" className={`nc-chip${track === null ? ' nc-chip--on' : ''}`} aria-pressed={track === null} onClick={() => setTrack(null)}>
          {catalog.all}
        </button>
        {TRACKS.map((t) => (
          <button key={t} type="button" className={`nc-chip${track === t ? ' nc-chip--on' : ''}`} aria-pressed={track === t} onClick={() => setTrack(t)}>
            {t}
          </button>
        ))}
      </div>
      <label className="field browser__search">
        <span>{catalog.searchLabel}</span>
        <input className="input" type="search" value={query} placeholder={catalog.searchPlaceholder} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <p className="caption muted" aria-live="polite">
        모듈 {list.length}개
      </p>
      <div className="modules">
        {shown.map((m) => (
          <ModuleCard key={m.id} m={m} />
        ))}
      </div>
      {list.length === 0 ? <p className="muted">맞는 모듈이 없습니다. 원하는 주제를 문의에 적어 주세요. 새로 짭니다.</p> : null}
    </div>
  )
}

export function CatalogExplorer() {
  return (
    <section id="courses" className="section" aria-labelledby="catalog-title">
      <div className="wrap spec">
        <div className="spec__head">
          <p className="eyebrow">{catalog.eyebrow}</p>
          <h2 id="catalog-title" className="title">
            {catalog.title}
          </h2>
          <p className="subtitle muted">{catalog.sub}</p>
          <p>
            <a className="arrow" href="/courses/modules">
              {catalog.more} ({CATALOG.length}개)
            </a>
          </p>
        </div>
        <div className="spec__body">
          <ModuleBrowser limit={6} />
        </div>
      </div>
    </section>
  )
}
