import { audiences } from '../content/home'

const SPAN: Record<string, string> = {
  project: 'nc-tile--blue nc-span-4 nc-rows-2',
  'all-employees': 'nc-span-2',
  'new-hire': 'nc-span-2',
  'job-specific': 'nc-span-2',
  leaders: 'nc-span-2',
}

export function AudienceBento() {
  const [project, ...rest] = audiences.tiles
  const tile = (t: (typeof audiences.tiles)[number]) => (
    <a key={t.id} href={t.href} className={`nc-tile ${SPAN[t.id]}`}>
      <span className="nc-tile__tag">{t.tag}</span>
      <p className={`nc-tile__big${t.id === 'project' ? ' nc-tile__big--xl' : ''}`}>{t.big}</p>
      <p className="nc-tile__note">{t.note}</p>
    </a>
  )
  return (
    <section id="audience" className="section section--soft" aria-labelledby="audience-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{audiences.eyebrow}</p>
          <h2 id="audience-title" className="title">
            {audiences.title}
          </h2>
        </div>
        <div className="nc-bento">
          {tile(project)}
          <div className="nc-tile nc-tile--stage nc-span-2 nc-rows-2">
            <span className="nc-tile__tag">숫자 하나</span>
            <p className="nc-tile__big nc-tile__big--xl">{audiences.number.big}</p>
            <p className="nc-tile__note">{audiences.number.note}</p>
          </div>
          {rest.map(tile)}
          <div className="nc-tile nc-span-4">
            <span className="nc-tile__tag">{audiences.clientsTag}</span>
            <p className="clients">{audiences.clients.join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
