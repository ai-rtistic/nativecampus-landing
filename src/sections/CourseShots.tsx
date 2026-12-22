import { made } from '../content/home'
import { CASE_CARDS } from '../content/cases'
import type { Course } from '../content/courses'

/** 관련 사례가 적은 주제 — 그 과정에서 만드는 결과물의 예시 화면 */
const SAMPLE: Record<string, { src: string; alt: string; label: string; line: string }> = {
  'ai-agent': { src: '/images/made/multi-agent.webp', alt: '조사·분석·작성·검토 에이전트가 보고서 하나를 만드는 멀티에이전트 예시 화면', label: '실습 예시', line: '에이전트 여럿이 나눠서 보고서 하나를 만듭니다.' },
  'llm-wiki': { src: '/images/made/doc-chat.webp', alt: '사내 규정 문서에서 출처를 달아 답하는 챗봇 예시 화면', label: '실습 예시', line: '사내 규정에서 찾아 출처를 달아 답합니다.' },
}
const MAX = 3

/** 과정 페이지의 결과물 화면 — 관련 사례에서 만든 도구. 사례가 없는 과정(지역)은 그리지 않는다 */
export function CourseShots({ c }: { c: Course }) {
  const slugs = [...new Set(c.cases.flatMap((k) => (k.href?.startsWith('/cases/') ? [k.href.slice(7)] : [])))]
  const sample = SAMPLE[c.slug]
  const cards = slugs.flatMap((s) => CASE_CARDS.find((x) => x.slug === s) ?? []).slice(0, sample ? MAX - 1 : MAX)
  if (!cards.length && !sample) return null
  return (
    <section className="cd-sec" aria-labelledby="shots-title">
      <div className="cd-sec__head">
        <h2 id="shots-title" className="cd-sec__h">교육에서 만드는 것</h2>
        <p className="cd-sec__sub">{made.note}</p>
      </div>
      <div className="made-grid">
        {sample ? (
          <div className="made-card">
            <img src={sample.src} alt={sample.alt} width={1020} height={714} loading="lazy" />
            <span className="caption muted">{sample.label}</span>
            <span className="made-card__line">{sample.line}</span>
          </div>
        ) : null}
        {cards.map((k) => (
          <a key={k.slug} className="made-card" href={`/cases/${k.slug}`}>
            <img src={`/images/made/${k.slug}.webp`} alt={`${k.company} 사례 — 수강생이 만든 도구의 예시 화면`} width={1020} height={714} loading="lazy" />
            <span className="caption muted">
              {k.company} · {k.industry}
            </span>
            <span className="made-card__line">{k.line}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
