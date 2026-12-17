/// <reference types="vite/client" />
/**
 * 블로그 (2026-12-09) — posts/<주소>.md 하나가 글 하나, 그림은 public/blog/<주소>/. 쓰는 법은 README.md.
 * 글이 하나도 없으면 /blog 주소도 만들지 않는다(routes.tsx).
 */
import { parseFrontmatter, parseMarkdown, plain, type Block } from '../../lib/markdown'
import imageSizes from './image-sizes.gen.json'
import fileSizes from './file-sizes.gen.json'

/** 내려받을 파일 주소 → 바이트 수 — npm run build가 public/downloads에서 만든다 */
export type FileSizes = Record<string, number>

/** 그림 주소 → [가로, 세로] — npm run build가 public/blog에서 만든다(scripts/blog-image-sizes.mjs) */
export type ImageSizes = Record<string, number[]>

export type Post = {
  slug: string
  /** 화면 제목(h1) */
  title: string
  /** 검색 결과·공유 카드·목록에 쓰는 한두 문장 */
  description: string
  /** 발행일 YYYY-MM-DD */
  date: string
  tags: string[]
  /** 탭·검색 제목을 화면 제목과 다르게 할 때 */
  seoTitle?: string
  /** 공유 카드 그림(1200×630) — public 기준 주소. 없으면 사이트 기본 그림 */
  ogImage?: string
  blocks: Block[]
  /** '자주 묻는 질문' 소제목 아래의 ### 질문과 답 — FAQ 구조화 데이터 */
  faq: { q: string; a: string }[]
}

export const FAQ_HEADING = '자주 묻는 질문'
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

/** 그림 주소 — 파일 이름만 적으면 public/blog/<주소>/ 아래 */
const imgSrc = (slug: string, src: string) => (/^(https?:)?\/\//.test(src) || src.startsWith('/') ? src : `/blog/${slug}/${src.replace(/^\.\//, '')}`)

/** 내려받을 파일 주소 — 파일 이름만 적으면 public/downloads/ 아래 */
const fileSrc = (src: string) => (/^(https?:)?\/\//.test(src) || src.startsWith('/') ? src : `/downloads/${src.replace(/^\.\//, '')}`)

function faqOf(blocks: Block[]): Post['faq'] {
  const start = blocks.findIndex((b) => b.t === 'h2' && plain(b.text) === FAQ_HEADING)
  if (start < 0) return []
  const faq: Post['faq'] = []
  for (const b of blocks.slice(start + 1)) {
    if (b.t === 'h2') break
    if (b.t === 'h3') faq.push({ q: plain(b.text), a: '' })
    else if (faq.length) {
      const last = faq[faq.length - 1]
      const text = b.t === 'p' ? plain(b.text) : b.t === 'quote' ? b.lines.map(plain).join(' ') : b.t === 'ul' || b.t === 'ol' ? b.items.map(plain).join(' ') : ''
      if (text) last.a = last.a ? `${last.a} ${text}` : text
    }
  }
  return faq.filter((f) => f.a)
}

export function loadPosts(files: Record<string, string>, sizes: ImageSizes = {}, fileSizes: FileSizes = {}): Post[] {
  return Object.entries(files)
    .map(([file, raw]) => {
      const slug = file.split('/').pop()!.replace(/\.md$/, '')
      const name = `${slug}.md`
      if (!SLUG.test(slug)) throw new Error(`${name}: 파일 이름이 글 주소가 됩니다 — 영문 소문자·숫자·하이픈만 (예: ai-agent-documentation.md)`)
      const { meta, body } = parseFrontmatter(raw)
      const str = (k: string) => (typeof meta[k] === 'string' ? (meta[k] as string) : undefined)
      const title = str('title')
      const description = str('description')
      const date = str('date')
      if (!title) throw new Error(`${name}: 머리말에 title이 없습니다`)
      if (!description) throw new Error(`${name}: 머리말에 description이 없습니다`)
      if (!date || !DATE.test(date)) throw new Error(`${name}: 머리말 date는 YYYY-MM-DD로 적습니다`)
      const tags = Array.isArray(meta.tags) ? meta.tags : meta.tags ? [meta.tags] : []
      const blocks = parseMarkdown(body).map((b) => {
        if (b.t === 'file') {
          const src = fileSrc(b.src)
          if (/^(https?:)?\/\//.test(src)) return { ...b, src }
          const bytes = fileSizes[src]
          if (bytes === undefined) throw new Error(`${name}: 내려받을 파일 ${src}이 없습니다 — public/downloads/에 넣고 npm run build를 다시 돌립니다`)
          return { ...b, src, bytes }
        }
        if (b.t !== 'img') return b
        const src = imgSrc(slug, b.src)
        const wh = sizes[src]
        return { ...b, src, ...(wh ? { width: wh[0], height: wh[1] } : {}) }
      })
      const og = str('ogImage')
      return {
        slug,
        title,
        description,
        date,
        tags,
        ...(str('seoTitle') ? { seoTitle: str('seoTitle') } : {}),
        ...(og ? { ogImage: imgSrc(slug, og) } : {}),
        blocks,
        faq: faqOf(blocks),
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

export const POSTS: Post[] = loadPosts(import.meta.glob('./posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>, imageSizes, fileSizes)

export const findPost = (slug: string) => POSTS.find((p) => p.slug === slug)

/** 주제(태그) — 글이 많은 주제부터, 같으면 새 글 머리말에 먼저 나온 순 */
export function tagsOf(posts: Post[]): string[] {
  const n = new Map<string, number>()
  for (const p of posts) for (const t of p.tags) n.set(t, (n.get(t) ?? 0) + 1)
  return [...n].sort((a, b) => b[1] - a[1]).map(([t]) => t)
}

/** 그 주제의 글만 — 빈 주제면 전부 */
export const withTag = (posts: Post[], tag: string) => (tag ? posts.filter((p) => p.tags.includes(tag)) : posts)
