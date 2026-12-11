/**
 * 블로그 마크다운 → 화면 블록 (2026-12-09). 라이브러리 없이 글에 쓰는 문법만 받는다 — 목록은 src/content/blog/README.md.
 * HTML 문자열이 아니라 블록 데이터를 돌려주고 React가 그린다(dangerouslySetInnerHTML 없음).
 */

export type Inline = string | { b: Inline[] } | { em: Inline[] } | { code: string } | { a: string; text: Inline[] }

export type Block =
  | { t: 'h2'; text: Inline[]; id: string }
  | { t: 'h3'; text: Inline[] }
  | { t: 'p'; text: Inline[] }
  | { t: 'ul' | 'ol'; items: Inline[][] }
  | { t: 'quote'; lines: Inline[][] }
  | { t: 'code'; lang: string; code: string }
  | { t: 'img'; src: string; alt: string; caption?: string; width?: number; height?: number }
  | { t: 'table'; head: Inline[][]; rows: Inline[][][] }
  | { t: 'hr' }
  /** 내려받기 — label은 버튼 글, name은 받을 때 파일 이름, bytes는 크기(글을 읽을 때 붙는다) */
  | { t: 'file'; label: string; src: string; name: string; bytes?: number }

export type Meta = Record<string, string | string[]>

/** 맨 앞 --- … --- 사이의 `키: 값`. 값이 [a, b]면 목록 */
export function parseFrontmatter(raw: string): { meta: Meta; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return { meta: {}, body: raw }
  const meta: Meta = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i < 1) continue
    const key = line.slice(0, i).trim()
    const v = line.slice(i + 1).trim()
    const unq = (s: string) => s.replace(/^(["'])(.*)\1$/, '$2')
    meta[key] = v.startsWith('[') && v.endsWith(']') ? v.slice(1, -1).split(',').map((s) => unq(s.trim())).filter(Boolean) : unq(v)
  }
  return { meta, body: raw.slice(m[0].length) }
}

/** **굵게** · *기울임* · `코드` · [글](주소) */
export function parseInline(s: string): Inline[] {
  const out: Inline[] = []
  const re = /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*([^*\s][^*]*?)\*/g
  let last = 0
  for (let m = re.exec(s); m; m = re.exec(s)) {
    if (m.index > last) out.push(s.slice(last, m.index))
    if (m[1] !== undefined) out.push({ code: m[1] })
    else if (m[2] !== undefined) out.push({ b: parseInline(m[2]) })
    else if (m[3] !== undefined) out.push({ a: m[4], text: parseInline(m[3]) })
    else out.push({ em: parseInline(m[5]) })
    last = m.index + m[0].length
  }
  if (last < s.length) out.push(s.slice(last))
  return out
}

/** 소제목 → 주소 조각(#id). 한글은 그대로, 공백은 -, 문장부호는 뺀다 */
export const slugify = (s: string) =>
  s
    .replace(/[*`[\]()]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => parseInline(c.trim()))

/** 설명(캡션)은 첫 " 부터 줄 끝 ") 앞까지 — 설명 안의 큰따옴표도 받는다 */
const IMG = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"(.*)")?\)$/
const LIST = /^(?:[-*]|\d+\.)\s+/
/** 내려받기 — @[버튼 글](파일 "받을 때 이름"). 한 줄에 하나 */
const FILE = /^@\[([^\]]+)\]\(([^)\s]+)(?:\s+"(.*)")?\)$/

/** 파일 크기 → 짧은 표기. 2400000 → '2.4MB' */
export const formatBytes = (n: number) =>
  n < 1000 ? `${n}B` : n < 1_000_000 ? `${Math.round(n / 1000)}KB` : n < 10_000_000 ? `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}MB` : `${Math.round(n / 1_000_000)}MB`

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  const seen = new Map<string, number>()
  let i = 0
  const startsBlock = (l: string) => /^(#{1,3}\s|>|```|\||!\[|---\s*$)/.test(l) || LIST.test(l) || FILE.test(l)

  while (i < lines.length) {
    const line = lines[i]
    const tl = line.trim()
    if (!tl) {
      i++
      continue
    }
    if (tl.startsWith('```')) {
      const lang = tl.slice(3).trim()
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++])
      i++
      blocks.push({ t: 'code', lang, code: code.join('\n') })
      continue
    }
    const h = tl.match(/^(#{1,3})\s+(.*)$/)
    if (h) {
      i++
      if (h[1] === '#') {
        // 본문 맨 앞의 # 제목은 버린다 — 제목은 머리말이 쓴다. 그 밖의 #은 소제목으로
        if (blocks.length === 0) continue
        h[1] = '##'
      }
      if (h[1] === '##') {
        const base = slugify(h[2]) || 'section'
        const n = (seen.get(base) ?? 0) + 1
        seen.set(base, n)
        blocks.push({ t: 'h2', text: parseInline(h[2]), id: n > 1 ? `${base}-${n}` : base })
      } else blocks.push({ t: 'h3', text: parseInline(h[2]) })
      continue
    }
    if (/^(-{3,}|\*{3,})$/.test(tl)) {
      blocks.push({ t: 'hr' })
      i++
      continue
    }
    const img = tl.match(IMG)
    if (img) {
      blocks.push({ t: 'img', alt: img[1], src: img[2], ...(img[3] ? { caption: img[3] } : {}) })
      i++
      continue
    }
    const file = tl.match(FILE)
    if (file) {
      blocks.push({ t: 'file', label: file[1], src: file[2], name: file[3] || file[2].split('/').pop()! })
      i++
      continue
    }
    if (tl.startsWith('|') && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const head = cells(tl)
      const rows: Inline[][][] = []
      i += 2
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]))
      blocks.push({ t: 'table', head, rows })
      continue
    }
    if (tl.startsWith('>')) {
      const q: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) q.push(lines[i++].trim().replace(/^>\s?/, ''))
      // 줄을 살린다 — 요약 상자와 할 일 목록은 줄마다 한 항목
      blocks.push({ t: 'quote', lines: q.filter((l) => l.trim()).map((l) => parseInline(l.trim())) })
      continue
    }
    if (LIST.test(tl)) {
      const ordered = /^\d+\./.test(tl)
      const items: string[] = []
      while (i < lines.length && lines[i].trim()) {
        const l = lines[i].trim()
        if (LIST.test(l)) items.push(l.replace(LIST, ''))
        else if (startsBlock(l)) break
        else items[items.length - 1] += ` ${l}`
        i++
      }
      blocks.push({ t: ordered ? 'ol' : 'ul', items: items.map(parseInline) })
      continue
    }
    // 첫 줄은 무조건 문단에 넣는다 — 블록처럼 시작하지만 맞는 블록이 없는 줄(깨진 그림 문법 등)에서 멈추지 않게
    const para: string[] = [tl]
    i++
    while (i < lines.length && lines[i].trim() && !startsBlock(lines[i].trim())) para.push(lines[i++].trim())
    blocks.push({ t: 'p', text: parseInline(para.join(' ')) })
  }
  return blocks
}

/** 블록 → 맨 글자 (FAQ 답·설명 문장·검사용) */
export const plain = (xs: Inline[]): string => xs.map((x) => (typeof x === 'string' ? x : 'code' in x ? x.code : 'b' in x ? plain(x.b) : 'em' in x ? plain(x.em) : plain(x.text))).join('')
