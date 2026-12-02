import { SITE, BRAND } from '../data/site'

export type HeadInfo = { path: string; title: string; description: string; jsonLd: object[]; noindex?: boolean }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** 주소 → 정식 URL. 첫 화면은 끝 슬래시 없이 */
export const urlOf = (path: string) => (path === '/' ? SITE : `${SITE}${path}`)

/** 페이지 머리 — 제목·설명·canonical·공유 카드·구조화 데이터. 프리렌더가 <!--head--> 자리에 넣는다 */
export function headFor(h: HeadInfo): string {
  const url = urlOf(h.path)
  const ld = h.jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    '<meta property="og:locale" content="ko_KR" />',
    '<meta name="twitter:card" content="summary" />',
    ...ld,
  ].join('\n    ')
}
