import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { POSTS, type Post } from '../content/blog'
import { PostCards } from './BlogPost'

export const blogListCopy = {
  title: 'AI 기업교육 블로그 — 현업에서 쓰는 AI 이야기 | 네이티브캠퍼스',
  description: '네이티브캠퍼스 블로그. AI 에이전트, 클로드, 챗GPT, 업무 자동화를 회사 일에 쓰는 방법을 교육 현장에서 본 대로 정리합니다.',
  h1: '현업에서 쓰는 AI 이야기.',
  lede: 'AI를 회사 일에 쓰는 방법을 교육 현장에서 본 대로 정리합니다.',
}

/** 블로그 목록 (2026-12-09) — 새 글이 위 */
export function BlogList({ posts = POSTS }: { posts?: Post[] }) {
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
          <PostCards posts={posts} />
        </div>
      </section>
      <CtaBand title="우리 회사에도 이렇게 가르쳐 주세요." sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다." cta="blog-list" label="기업 교육 문의하기" />
    </Page>
  )
}
