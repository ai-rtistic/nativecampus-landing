import { audiences } from '../content/home'
import { CATALOG } from '../data/catalog'
import { COURSES } from '../content/courses'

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
            <span className="nc-tile__tag">{audiences.ops.tag}</span>
            <p className="nc-tile__big">{audiences.ops.big}</p>
            <p className="nc-tile__note">{audiences.ops.note}</p>
          </div>
          {rest.map(tile)}
          <a className="nc-tile nc-tile--stage nc-span-4" href="/courses">
            <span className="nc-tile__tag">{audiences.all.tag}</span>
            <p className="nc-tile__big">
              과정 {COURSES.length}개, 모듈 {CATALOG.length}개.
            </p>
            <p className="nc-tile__note">{audiences.all.note}</p>
          </a>
        </div>
      </div>
    </section>
  )
}
