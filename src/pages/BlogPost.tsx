import { Page } from '../components/Page'
import { Crumbs } from '../components/Crumbs'
import { CtaBand } from '../components/CtaBand'
import { Markdown } from '../components/Markdown'
import { TeamBox, TeamLine, TeamMid } from '../components/TeamCourse'
import { PostToc, PostTocBox } from '../components/PostToc'
import { Updated } from '../components/PageMeta'
import { koreanDate } from '../lib/pageDates'
import { tocOf } from '../lib/toc'
import { plain, type Block } from '../lib/markdown'
import { FAQ_HEADING, POSTS, type Post } from '../content/blog'
import { teamOf } from '../content/blog/team'

/** 본문을 교육 안내가 들어갈 자리에서 나눈다: 첫 내려받기 뒤, (정해 둔 글만) 중간 소제목 앞, '자주 묻는 질문' 앞(없으면 맨 끝) */
function splitBody(blocks: Block[], midBefore?: string) {
  const file = blocks.findIndex((b) => b.t === 'file') + 1
  const faq = blocks.findIndex((b) => b.t === 'h2' && plain(b.text) === FAQ_HEADING)
  const end = faq < 0 ? blocks.length : faq
  const mid = midBefore ? blocks.findIndex((b, i) => i >= file && i < end && b.t === 'h2' && plain(b.text).startsWith(midBefore)) : -1
  return { top: blocks.slice(0, file), main: blocks.slice(file, mid < 0 ? end : mid), after: mid < 0 ? [] : blocks.slice(mid, end), rest: blocks.slice(end) }
}

/**
 * 블로그 글 한 편 — 가운데 본문 하나(2026-12-13: 왼쪽 최근 글·주제 열을 뺐다. 읽는 동안 다른 글을 들이밀지 않는다).
 * 넓은 화면은 오른쪽 여백에 이 글의 목차, 좁으면 접는 목차 상자. 이 글의 주제는 글 끝에, 다른 글은 문의 버튼 아래에.
 */
export function BlogPost({ p, others = POSTS }: { p: Post; others?: Post[] }) {
  const more = others.filter((o) => o.slug !== p.slug).slice(0, 3)
  const toc = tocOf(p.blocks)
  const downloadFirst = Boolean(p.ogImage && p.blocks[0]?.t === 'file')
  const { top, main, after, rest } = splitBody(p.blocks, teamOf(p.slug).mid?.before)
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
          {downloadFirst && (
            <>
              <Markdown blocks={top} />
              <TeamLine slug={p.slug} />
            </>
          )}
          {p.ogImage ? (
            <figure className="post-cover">
              <img src={p.ogImage} alt="" width={1200} height={630} decoding="async" />
            </figure>
          ) : null}
          <PostTocBox items={toc} />
          <div className="post">
            {!downloadFirst && top.length > 0 && (
              <>
                <Markdown blocks={top} />
                <TeamLine slug={p.slug} />
              </>
            )}
            <Markdown blocks={main} />
            {after.length > 0 && (
              <>
                <TeamMid slug={p.slug} />
                <Markdown blocks={after} />
              </>
            )}
            <TeamBox slug={p.slug} />
            <Markdown blocks={rest} />
          </div>
          {p.tags.length ? (
            <ul className="chips post-tags" aria-label="이 글의 주제">
              {p.tags.map((t) => (
                <li key={t}>
                  <a className="nc-chip" href={`/blog?tag=${encodeURIComponent(t)}`}>
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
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
