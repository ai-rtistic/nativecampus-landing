import { useState } from 'react'
import { teamOf } from '../content/blog/team'
import { copyByTextarea } from './PostToc'

/** 교육 담당자에게 보낼 글 복사 — 실습하러 온 사람이 회사에 건의할 때 (2026-12-31). 주소의 utm으로 이 길로 온 문의를 알아본다 */
function TeamShare({ slug, href, text }: { slug: string; href: string; text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    const all = `${text}\n${location.origin}${href}?utm_source=share&utm_medium=blog&utm_campaign=${slug}`
    let ok = false
    try {
      await navigator.clipboard.writeText(all)
      ok = true
    } catch {
      ok = copyByTextarea(all)
    }
    if (!ok) return // 복사가 막힌 브라우저 — 버튼 글자를 바꾸지 않는다
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <p className="post-team__share">
      회사에 건의해 보고 싶다면{' '}
      <button type="button" onClick={copy} aria-live="polite">
        {copied ? '복사했습니다' : '교육 담당자에게 보낼 글 복사'}
      </button>
    </p>
  )
}

/** 첫 내려받기 바로 아래 한 줄 — 실습을 받으러 온 회사 담당자에게 교육이 있다는 것만 알린다 */
export function TeamLine({ slug }: { slug: string }) {
  const t = teamOf(slug)
  return (
    <p className="post-team-line">
      {t.line ?? '회사 팀이 함께 배우려면'}{' '}
      <a href={t.href} data-cta={`blog-${slug}-line`}>
        {t.course} 보기
      </a>
    </p>
  )
}

/** 긴 글 중간, 업무 실습이 끝난 자리 — 방금 한 실습과 이어지는 말로 한 번 */
export function TeamMid({ slug }: { slug: string }) {
  const t = teamOf(slug)
  if (!t.mid) return null
  return (
    <aside className="post-team-mid" aria-label="기업 교육 안내">
      <p>{t.mid.text}</p>
      <a className="arrow" href={t.href} data-cta={`blog-${slug}-mid`}>
        {t.course} 보기
      </a>
    </aside>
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
      {t.share ? <TeamShare slug={slug} href={t.href} text={t.share} /> : null}
    </aside>
  )
}
