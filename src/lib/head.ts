import { SITE, BRAND } from '../data/site'

/** 공유 그림 — 1200×630. 없으면 사이트 기본 그림 */
export type OgImage = { src: string; w: number; h: number; alt: string }
export const DEFAULT_OG: OgImage = { src: '/og/default.png', w: 1200, h: 630, alt: '네이티브캠퍼스 — 검증된 AI 기업교육' }

export type HeadInfo = {
  path: string
  title: string
  description: string
  jsonLd: object[]
  noindex?: boolean
  /** 공유 카드 그림 — 사례는 사례 사진 */
  image?: OgImage
  /** 사례 글은 article */
  ogType?: 'website' | 'article'
  /** 수정 시각(ISO) — 프리렌더가 git 기록에서 넣는다. 화면의 '최종 업데이트'가 이 값을 읽어 hydrate한다 */
  modified?: string
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** 주소 → 정식 URL. 첫 화면은 끝 슬래시 없이 */
export const urlOf = (path: string) => (path === '/' ? SITE : `${SITE}${path}`)

/** 페이지 머리 — 제목·설명·canonical·공유 카드·구조화 데이터. 프리렌더가 <!--head--> 자리에 넣는다 */
export function headFor(h: HeadInfo): string {
  const url = urlOf(h.path)
  const img = h.image ?? DEFAULT_OG
  const ld = h.jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
  return [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${h.ogType ?? 'website'}" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    '<meta property="og:locale" content="ko_KR" />',
    ...(h.modified ? [`<meta property="article:modified_time" content="${h.modified}" />`] : []),
    `<meta property="og:image" content="${SITE}${img.src}" />`,
    `<meta property="og:image:width" content="${img.w}" />`,
    `<meta property="og:image:height" content="${img.h}" />`,
    `<meta property="og:image:alt" content="${esc(img.alt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${SITE}${img.src}" />`,
    ...ld,
  ].join('\n    ')
}
