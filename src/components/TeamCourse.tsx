import { teamOf } from '../content/blog/team'

/** 첫 내려받기 바로 아래 한 줄 — 실습을 받으러 온 회사 담당자에게 교육이 있다는 것만 알린다 */
export function TeamLine({ slug }: { slug: string }) {
  const t = teamOf(slug)
  return (
    <p className="post-team-line">
      회사 팀이 함께 배우려면{' '}
      <a href={t.href} data-cta={`blog-${slug}-line`}>
        {t.course} 보기
      </a>
    </p>
  )
}

/** 본문이 끝나고 '자주 묻는 질문' 앞 — 글마다 맞는 과정 하나와 문의 */
export function TeamBox({ slug }: { slug: string }) {
  const t = teamOf(slug)
  return (
    <aside className="post-team" aria-label="기업 교육 안내">
      <p className="post-team__title">{t.title}</p>
      <p className="post-team__text">{t.text}</p>
      <p className="post-team__links">
        <a className="nc-btn nc-btn--primary" href={t.href} data-cta={`blog-${slug}-course`}>
          {t.course} 보기
        </a>
        <a href="/#contact" data-cta={`blog-${slug}-box`}>
          교육 문의하기
        </a>
      </p>
    </aside>
  )
}
