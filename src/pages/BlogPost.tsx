import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { Markdown } from '../components/Markdown'
import { Updated } from '../components/PageMeta'
import { koreanDate } from '../lib/pageDates'
import { POSTS, type Post } from '../content/blog'

/** 블로그 글 한 편 (2026-12-09) — 끝에 기업 교육 문의 버튼 하나, 다른 글이 있으면 아래에 */
export function BlogPost({ p, others = POSTS }: { p: Post; others?: Post[] }) {
  const more = others.filter((o) => o.slug !== p.slug).slice(0, 3)
  return (
    <Page tone="paper" current="/blog">
      <article>
        <div className="wrap">
          <Crumbs
            items={[
              { name: '블로그', path: '/blog' },
              { name: p.title, path: `/blog/${p.slug}` },
            ]}
          />
          <header className="spec-hero story-hero post-hero">
            <p className="eyebrow">
              블로그 · <time dateTime={p.date}>{koreanDate(p.date)}</time>
            </p>
            {p.tags.length ? (
              <p className="chips">
                {p.tags.map((t) => (
                  <span key={t} className="nc-chip">
                    {t}
                  </span>
                ))}
              </p>
            ) : null}
            <h1 className="title">{p.title}</h1>
            <p className="subtitle muted">{p.description}</p>
            <Updated />
          </header>
        </div>
        <div className="wrap">
          <div className="post">
            <Markdown blocks={p.blocks} />
          </div>
        </div>
      </article>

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
