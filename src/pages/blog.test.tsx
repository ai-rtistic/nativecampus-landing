/**
 * 블로그 목록 /blog · 글 /blog/<주소> (2026-12-09) — 글이 있을 때만 주소가 생기고, 검색용 머리·구조화 데이터를 갖춘다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { loadPosts, POSTS, tagsOf, withTag } from '../content/blog'
import { DEFAULT_TEAM, TEAMS } from '../content/blog/team'
import { blogRoutes, ROUTES } from '../routes'
import { BlogList } from './BlogList'
import { BlogPost } from './BlogPost'

const posts = loadPosts({
  './posts/ai-agent-documentation.md': `---
title: AI 에이전트에게 일을 맡기기 전에, 문서부터
description: 에이전트가 일을 잘하게 만드는 건 프롬프트보다 문서입니다.
date: 2026-12-09
tags: [AI 에이전트, 문서화]
---

# AI 에이전트에게 일을 맡기기 전에, 문서부터

첫 문단에 **굵게**와 [과정](/courses/ai-agent) 링크.

## 왜 문서인가

![에이전트 고리](01-loop.png "에이전트는 읽고, 하고, 고친다")

| 항목 | 내용 |
| --- | --- |
| 목표 | 한 줄 |

## 자주 묻는 질문

### 문서는 얼마나 길어야 하나요?

한 쪽이면 됩니다.
`,
  './posts/second-post.md': `---
title: 두 번째 글
description: 두 번째 글 설명.
date: 2026-11-30
seoTitle: 두 번째 글 — 검색 제목
---

본문.
`,
})
const [p] = posts

describe('주소', () => {
  it('글이 없으면 블로그 주소를 만들지 않는다', () => {
    expect(blogRoutes([])).toEqual([])
  })
  it('목록 하나와 글마다 하나', () => {
    expect(blogRoutes(posts).map((r) => r.path)).toEqual(['/blog', '/blog/ai-agent-documentation', '/blog/second-post'])
  })
})

describe('글 머리와 구조화 데이터', () => {
  const r = blogRoutes(posts)[1]
  const ld = r.ldFor!({ published: '2026-12-10T10:00:00+09:00', modified: '2026-12-11T10:00:00+09:00' })
  const types = ld.map((o) => (o as { '@type': string })['@type'])

  it('제목은 글 제목 | 네이티브캠퍼스, 설명은 머리말 설명, og:type은 article', () => {
    expect(r.title).toBe('AI 에이전트에게 일을 맡기기 전에, 문서부터 | 네이티브캠퍼스')
    expect(r.description).toBe(p.description)
    expect(r.ogType).toBe('article')
  })
  it('seoTitle이 있으면 탭 제목은 그것으로', () => {
    expect(blogRoutes(posts)[2].title).toBe('두 번째 글 — 검색 제목 | 네이티브캠퍼스')
  })
  it('발행일은 머리말 날짜(한국 시각), 수정일은 git', () => {
    expect(r.published).toBe('2026-12-09T09:00:00+09:00')
    const art = ld.find((o) => (o as { '@type': string })['@type'] === 'BlogPosting') as Record<string, unknown>
    expect(art.datePublished).toBe('2026-12-10T10:00:00+09:00')
    expect(art.dateModified).toBe('2026-12-11T10:00:00+09:00')
    expect(art.headline).toBe(p.title)
    expect(art.image).toBe('https://nativecampus.com/blog/ai-agent-documentation/01-loop.png')
    expect(art.keywords).toEqual(['AI 에이전트', '문서화'])
  })
  it('경로와 FAQ 구조화 데이터 — FAQ 없는 글은 FAQ가 없다', () => {
    expect(types).toEqual(expect.arrayContaining(['BlogPosting', 'BreadcrumbList', 'FAQPage']))
    expect(blogRoutes(posts)[2].ldFor!({}).map((o) => (o as { '@type': string })['@type'])).not.toContain('FAQPage')
  })
  it('목록은 글 목록(ItemList)을 갖는다', () => {
    const list = blogRoutes(posts)[0]
    expect(list.jsonLd.map((o) => (o as { '@type': string })['@type'])).toContain('ItemList')
  })
})

describe('글 화면', () => {
  const html = renderToString(<BlogPost p={p} />)
  it('제목은 h1 하나, 본문의 # 제목은 다시 나오지 않는다', () => {
    expect(html.match(/<h1/g)?.length).toBe(1)
  })
  it('소제목에 바로가기 id, 그림은 figure와 설명, 표는 table', () => {
    expect(html).toContain('id="왜-문서인가"')
    expect(html).toMatch(/<figure[^>]*>.*<img[^>]*src="\/blog\/ai-agent-documentation\/01-loop.png"/s)
    expect(html).toContain('에이전트는 읽고, 하고, 고친다')
    expect(html).toContain('loading="lazy"')
    expect(html).toContain('<table')
  })
  it('발행일을 보여 준다', () => {
    expect(html).toContain('2026년 12월 9일')
  })
  it('끝에 기업 교육 문의로 가는 버튼 하나 — 어느 글에서 왔는지 data-cta로', () => {
    expect(html).toContain('href="/#contact"')
    expect(html).toContain('data-cta="blog-ai-agent-documentation"')
  })
  it('바깥 링크는 새 창, 사이트 안 링크는 그대로', () => {
    const ext = renderToString(<BlogPost p={loadPosts({ './posts/x.md': '---\ntitle: t\ndescription: d\ndate: 2026-12-09\n---\n\n[바깥](https://example.com)' })[0]} />)
    expect(ext).toMatch(/href="https:\/\/example.com"[^>]*target="_blank"[^>]*rel="noopener"/)
    expect(html).toMatch(/href="\/courses\/ai-agent"(?![^>]*target)/)
    const own = renderToString(<BlogPost p={loadPosts({ './posts/x.md': '---\ntitle: t\ndescription: d\ndate: 2026-12-09\n---\n\n[과정](https://nativecampus.com/courses/ai-agent)' })[0]} />)
    expect(own).toMatch(/href="https:\/\/nativecampus.com\/courses\/ai-agent"(?![^>]*target)/)
  })
})

describe('교육 담당자에게 보낼 글 (2026-12-31)', () => {
  it('바이브코딩 글에만 복사 버튼이 있다', () => {
    const real = (slug: string) => renderToString(<BlogPost p={POSTS.find((x) => x.slug === slug)!} />)
    expect(real('vibe-coding-practice')).toContain('교육 담당자에게 보낼 글 복사')
    expect(real('kartrider-ai-reinforcement-learning')).not.toContain('교육 담당자에게 보낼 글 복사')
  })
})

describe('목록 화면', () => {
  const html = renderToString(<BlogList posts={posts} />)
  it('글마다 제목·설명·날짜와 글 주소 링크, 새 글이 위', () => {
    expect(html).toContain('href="/blog/ai-agent-documentation"')
    expect(html.indexOf('ai-agent-documentation')).toBeLessThan(html.indexOf('second-post'))
    expect(html).toContain(p.description)
    expect(html).toContain('2026년 12월 9일')
  })
})

describe('글 화면 — 본문 하나와 목차', () => {
  const html = renderToString(<BlogPost p={p} others={posts} />)
  it('왼쪽 열은 없다 — 이 글의 주제만 글 끝에 /blog?tag= 링크로', () => {
    expect(html).not.toContain('post-rail')
    expect(html).not.toContain('최근 글')
    expect(html).toMatch(/<ul[^>]*class="chips post-tags"/)
    expect(html).toContain(`href="/blog?tag=${encodeURIComponent('AI 에이전트')}"`)
    expect(html.indexOf('post-tags')).toBeGreaterThan(html.indexOf('id="왜-문서인가"'))
  })
  it('다른 글은 문의 버튼 아래에', () => {
    expect(html.indexOf('href="/blog/second-post"')).toBeGreaterThan(html.indexOf('data-cta="blog-ai-agent-documentation"'))
  })
  it('오른쪽: 이 글의 목차 — h2마다 #앵커, 링크 복사 버튼', () => {
    expect(html).toContain('이 글의 목차')
    expect(html).toContain('href="#왜-문서인가"')
    expect(html).toContain('href="#자주-묻는-질문"')
    expect(html).toMatch(/<button[^>]*>링크 복사<\/button>/)
  })
  it('좁은 화면용 접는 목차 상자', () => {
    expect(html).toMatch(/<details[^>]*class="post-toc-box"[^>]*><summary[^>]*>목차<\/summary>/)
  })
  it('글쓴이는 브랜드 이름만', () => {
    expect(html).toMatch(/글 <!-- -->?네이티브캠퍼스|글 네이티브캠퍼스/)
  })
  it('대표 그림은 공유 카드 그림, 없으면 넣지 않는다', () => {
    const og = renderToString(<BlogPost p={{ ...p, ogImage: '/blog/ai-agent-documentation/01-og.png' }} others={posts} />)
    expect(og).toMatch(/class="post-cover"[^>]*>.*<img[^>]*src="\/blog\/ai-agent-documentation\/01-og.png"/s)
    expect(html).not.toContain('post-cover')
  })
})

describe('목록 주제 거르기', () => {
  it('주제는 글 수가 많은 순, 같으면 머리말에 먼저 나온 순', () => {
    expect(tagsOf(posts)).toEqual(['AI 에이전트', '문서화'])
    expect(tagsOf([...posts, { ...posts[1], slug: 'x', tags: ['문서화'] }])).toEqual(['문서화', 'AI 에이전트'])
  })
  it('주제로 거르면 그 주제 글만, 빈 주제면 전부', () => {
    expect(withTag(posts, '문서화').map((x) => x.slug)).toEqual(['ai-agent-documentation'])
    expect(withTag(posts, '')).toHaveLength(2)
  })
  it('주제 버튼은 글이 두 편 이상 모인 주제만 — 처음엔 전체', () => {
    const html = renderToString(<BlogList posts={[...posts, { ...posts[1], slug: 'x', tags: ['문서화'] }]} />)
    expect(html).toMatch(/<button[^>]*aria-pressed="true"[^>]*>전체<\/button>/)
    expect(html).toMatch(/<button[^>]*aria-pressed="false"[^>]*>문서화<\/button>/)
    expect(html).not.toMatch(/<button[^>]*>AI 에이전트<\/button>/)
  })
  it('모인 주제가 없으면 버튼 줄을 통째로 뺀다', () => {
    expect(renderToString(<BlogList posts={posts} />)).not.toContain('blog-tags')
  })
})

describe('글 안 기업 교육 안내 (2026-12-17)', () => {
  it('자주 묻는 질문 앞에 상자 하나, 내려받기가 없는 글엔 한 줄 안내가 없다', () => {
    const html = renderToString(<BlogPost p={p} others={posts} />)
    expect(html.match(/class="post-team"/g)?.length).toBe(1)
    expect(html.indexOf('class="post-team"')).toBeGreaterThan(html.indexOf('id="왜-문서인가"'))
    expect(html.indexOf('class="post-team"')).toBeLessThan(html.indexOf('id="자주-묻는-질문"'))
    expect(html).not.toContain('post-team-line')
  })
  it('자주 묻는 질문이 없으면 본문 끝에', () => {
    const html = renderToString(<BlogPost p={posts[1]} others={posts} />)
    expect(html.indexOf('class="post-team"')).toBeGreaterThan(html.indexOf('본문.'))
  })
  it('내려받기 바로 아래에 한 줄, 본문은 빠지거나 두 번 나오지 않는다', () => {
    const md = (og: string, body: string) => `---\ntitle: t\ndescription: d\ndate: 2026-12-09\n${og}---\n\n${body}`
    const load = (raw: string) => loadPosts({ './posts/x.md': raw }, {}, { '/downloads/x.zip': 1000 })[0]
    for (const post of [load(md('ogImage: og.jpg\n', '@[받기](x.zip)\n\n여는 글.')), load(md('', '여는 글.\n\n@[받기](x.zip)\n\n이어지는 글.'))]) {
      const html = renderToString(<BlogPost p={post} others={[]} />)
      expect(html.match(/class="post-team-line"/g)?.length).toBe(1)
      expect(html.indexOf('post-team-line')).toBeGreaterThan(html.indexOf('class="post__file"'))
      expect(html.match(/class="post__file"/g)?.length).toBe(1)
      expect(html.match(/여는 글\./g)?.length).toBe(1)
    }
  })
  it('중간 안내는 정한 소제목 바로 앞에 한 번, 본문은 그대로 이어진다', () => {
    const withMid = POSTS.filter((x) => TEAMS[x.slug]?.mid)
    expect(withMid.length).toBeGreaterThan(0)
    for (const post of withMid) {
      const html = renderToString(<BlogPost p={post} others={[]} />)
      expect(html.match(/class="post-team-mid"/g)?.length, `${post.slug}: '${TEAMS[post.slug].mid!.before}' 소제목이 없다`).toBe(1)
      const next = html.slice(html.indexOf('class="post-team-mid"')).match(/<h2[^>]*>(.*?)<\/h2>/)![1]
      expect(next.replace(/<[^>]+>/g, '').startsWith(TEAMS[post.slug].mid!.before)).toBe(true)
      expect(html.match(/class="post__h2"/g)?.length).toBe(post.blocks.filter((b) => b.t === 'h2').length)
    }
  })
  it('올린 글마다 안내를 따로 적었고, 링크는 있는 과정 주소다', () => {
    const paths = ROUTES.map((r) => r.path)
    for (const post of POSTS) expect(Object.keys(TEAMS), post.slug).toContain(post.slug)
    for (const t of [...Object.values(TEAMS), DEFAULT_TEAM]) expect(paths).toContain(t.href)
  })
})
