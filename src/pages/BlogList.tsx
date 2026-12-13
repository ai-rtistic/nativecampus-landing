import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { POSTS, tagsOf, withTag, type Post } from '../content/blog'
import { PostCards } from './BlogPost'

export const blogListCopy = {
  title: 'AI 기업교육 블로그 — 현업에서 쓰는 AI 이야기 | 네이티브캠퍼스',
  description: '네이티브캠퍼스 블로그. AI 에이전트, 클로드, 챗GPT, 업무 자동화를 회사 일에 쓰는 방법을 교육 현장에서 본 대로 정리합니다.',
  h1: '현업에서 쓰는 AI 이야기.',
  lede: 'AI를 회사 일에 쓰는 방법을 교육 현장에서 본 대로 정리합니다.',
}

/** 글이 이만큼 모인 주제만 버튼으로 — 한 편짜리 주제까지 늘어놓으면 글보다 버튼이 많아진다 (2026-12-13) */
const MIN_POSTS = 2

/** 블로그 목록 (2026-12-09) — 새 글이 위. 주제 버튼으로 거르고, /blog?tag=주제 로 들어오면 그 주제부터(한 편짜리 주제도 그때는 버튼이 보인다) */
export function BlogList({ posts = POSTS }: { posts?: Post[] }) {
  const tags = tagsOf(posts)
  const [tag, setTag] = useState('')
  // 서버 그림은 '전체' — 주소의 주제는 화면이 뜬 뒤에 읽는다
  useEffect(() => {
    const t = new URLSearchParams(location.search).get('tag') ?? ''
    if (tags.includes(t)) setTag(t)
  }, [])
  const shown = tags.filter((t) => t === tag || withTag(posts, t).length >= MIN_POSTS)
  const pick = (t: string) => {
    setTag(t)
    const url = t ? `/blog?tag=${encodeURIComponent(t)}` : '/blog'
    history.replaceState(null, '', url)
  }
  return (
    <Page tone="paper" current="/blog">
      <div className="wrap">
        <Crumbs items={[{ name: '블로그', path: '/blog' }]} />
        <header className="spec-hero">
          <p className="eyebrow">블로그</p>
          <h1 className="title">{blogListCopy.h1}</h1>
          <p className="subtitle muted">{blogListCopy.lede}</p>
        </header>
      </div>
      <section className="section section--soft">
        <div className="wrap">
          {shown.length ? (
            <div className="chips blog-tags" role="group" aria-label="주제">
              {['', ...shown].map((t) => (
                <button key={t || 'all'} type="button" className={`nc-chip${tag === t ? ' nc-chip--on' : ''}`} aria-pressed={tag === t} onClick={() => pick(t)}>
                  {t || '전체'}
                </button>
              ))}
            </div>
          ) : null}
          <PostCards posts={withTag(posts, tag)} />
        </div>
      </section>
      <CtaBand title="우리 회사에도 이렇게 가르쳐 주세요." sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다." cta="blog-list" label="기업 교육 문의하기" />
    </Page>
  )
}
