import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { Markdown } from '../components/Markdown'
import { PostToc, PostTocBox } from '../components/PostToc'
import { Updated } from '../components/PageMeta'
import { koreanDate } from '../lib/pageDates'
import { tocOf } from '../lib/toc'
import { POSTS, tagsOf, type Post } from '../content/blog'

const RECENT = 6

/**
 * 블로그 글 한 편 (2026-12-09) — 넓은 화면은 3단: 왼쪽 블로그 홈·최근 글·주제, 가운데 본문, 오른쪽 이 글의 목차.
 * 좁으면 왼쪽을 숨기고, 휴대폰은 1단 + 접는 목차 상자. 끝에 기업 교육 문의 버튼 하나, 다른 글이 있으면 아래에.
 */
export function BlogPost({ p, others = POSTS }: { p: Post; others?: Post[] }) {
  const all = others.some((o) => o.slug === p.slug) ? others : [p, ...others]
  const more = all.filter((o) => o.slug !== p.slug).slice(0, 3)
  const toc = tocOf(p.blocks)
  return (
    <Page tone="paper" current="/blog">
      <div className="wrap">
        <Crumbs
          items={[
            { name: '블로그', path: '/blog' },
            { name: p.title, path: `/blog/${p.slug}` },
          ]}
        />
      </div>
      <div className="wrap post-layout">
        <PostRail posts={all} current={p.slug} />
        <article className="post-main">
          <header className="post-head">
            <p className="eyebrow">
              <time dateTime={p.date}>{koreanDate(p.date)}</time>
              {p.tags[0] ? ` · ${p.tags[0]}` : ''}
            </p>
            <h1 className="title post-head__title">{p.title}</h1>
            <p className="subtitle muted post-head__sub">{p.description}</p>
            <p className="caption muted post-head__by">글 네이티브캠퍼스</p>
            <Updated />
          </header>
          {p.ogImage ? (
            <figure className="post-cover">
              <img src={p.ogImage} alt="" width={1200} height={630} decoding="async" />
            </figure>
          ) : null}
          <PostTocBox items={toc} />
          <div className="post">
            <Markdown blocks={p.blocks} />
          </div>
        </article>
        <PostToc items={toc} />
      </div>

      <CtaBand title="이 내용을 우리 회사 교육으로." sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다." cta={`blog-${p.slug}`} label="기업 교육 문의하기" />

      {more.length ? (
        <section className="section section--soft" aria-labelledby="more-posts">
          <div className="wrap">
            <h2 id="more-posts" className="heading">
              다른 글
            </h2>
            <PostCards posts={more} />
          </div>
        </section>
      ) : null}
    </Page>
  )
}

/** 왼쪽 열 — 블로그 홈, 최근 글(지금 글 표시), 주제(누르면 /blog에서 그 주제로 거름) */
function PostRail({ posts, current }: { posts: Post[]; current: string }) {
  const tags = tagsOf(posts)
  return (
    <aside className="post-rail" aria-label="블로그">
      <div className="post-rail__in">
        <a className="post-rail__home" href="/blog">
          블로그 홈
        </a>
        <p className="post-side__title">최근 글</p>
        <ul className="post-rail__list">
          {posts.slice(0, RECENT).map((o) => (
            <li key={o.slug}>
              <a href={`/blog/${o.slug}`} aria-current={o.slug === current ? 'page' : undefined}>
                {o.title}
              </a>
            </li>
          ))}
        </ul>
        {tags.length ? (
          <>
            <p className="post-side__title">주제</p>
            <ul className="post-rail__list">
              {tags.map((t) => (
                <li key={t}>
                  <a href={`/blog?tag=${encodeURIComponent(t)}`}>{t}</a>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </aside>
  )
}

export function PostCards({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-cards">
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={`/blog/${p.slug}`} className="post-card">
            <time className="caption muted" dateTime={p.date}>
              {koreanDate(p.date)}
            </time>
            <span className="post-card__title">{p.title}</span>
            <span className="body-sm muted">{p.description}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
