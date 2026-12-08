import { renderToString } from 'react-dom/server'
import { ROUTES, NOT_FOUND, UNLISTED, findRoute } from './routes'
import { headFor } from './lib/head'

import { BRAND_DEF, COMPANY, SITE } from './data/site'
import { faq } from './content/home'
import type { PageDates } from './lib/ld'
import { setPageDates } from './lib/pageDates'

export { SITE }

/** 페이지 내용이 사는 파일 — 프리렌더가 git 날짜를 읽는다 */
export const sourcesOf = (path: string): string[] => findRoute(path)?.sources ?? []

/** 글에 적힌 발행일 — 있으면 프리렌더가 git 첫 커밋 날짜 대신 쓴다 (블로그) */
export const publishedOf = (path: string): string | undefined => findRoute(path)?.published

/** 검색에 내보내는 주소 — sitemap과 프리렌더 목록 */
export const paths = (): string[] => ROUTES.map((r) => r.path)

/** 프리렌더만 하고 sitemap·rss·llms.txt에는 넣지 않는 주소 (noindex) — /thanks */
export const unlistedPaths = (): string[] => UNLISTED.map((r) => r.path)

export function render(path: string, dates?: PageDates): { html: string; head: string } {
  const route = path === '/404' ? NOT_FOUND : findRoute(path)
  if (!route) throw new Error(`unknown route ${path}`)
  const jsonLd = dates && route.ldFor ? route.ldFor(dates) : route.jsonLd
  setPageDates(route.noindex ? undefined : dates)
  const html = renderToString(route.render())
  return { html, head: headFor({ ...route, jsonLd, modified: route.noindex ? undefined : dates?.modified }) }
}

/** llms.txt — AI 답변(ChatGPT·Perplexity 등)이 사이트를 한 번에 읽도록 회사 소개와 페이지 목록 */
export function llmsTxt(): string {
  const link = (r: (typeof ROUTES)[number]) => `- [${r.title.replace(/ \| 네이티브캠퍼스$/, '')}](${r.path === '/' ? `${SITE}/` : SITE + r.path}): ${r.description}`
  const group = (prefix: string) => ROUTES.filter((r) => r.path.startsWith(prefix)).map(link)
  return [
    '# 네이티브캠퍼스 (native campus)',
    '',
    `> ${BRAND_DEF} 전 직원·신입·직무·리더 교육과 프로젝트형 과정, AI 에이전트·클로드·챗GPT·바이브코딩 과정을 운영합니다. 어학 교육은 하지 않습니다. '네이티브'는 AI 네이티브를 뜻합니다.`,
    '',
    `- 운영: ${COMPANY.name} · 대표 ${COMPANY.ceo} · ${COMPANY.address}`,
    '- 비용: 교육 시간과 인원에 따라 붙는 기술 튜터 수, 출강 여부로 정합니다. 금액은 문의 후 견적서로 드립니다.',
    '- 과정표는 출발점이며 대상과 업무에 맞춰 다시 짭니다.',
    '',
    '## 처음',
    ...ROUTES.filter((r) => ['/', '/pricing', '/about', '/privacy'].includes(r.path)).map(link),
    '',
    '## 과정',
    ...group('/courses'),
    '',
    '## 고객 사례',
    ...group('/cases'),
    ...(group('/blog').length ? ['', '## 블로그', ...group('/blog')] : []),
    '',
    '## 자주 묻는 질문',
    ...faq.items.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ].join('\n')
}

const xmlEsc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** ISO 8601 → RSS 날짜(RFC 822). '2026-12-04T09:00:00+09:00' → 'Fri, 04 Dec 2026 00:00:00 GMT' */
const rfc822 = (iso: string) => new Date(iso).toUTCString()

/**
 * rss.xml — 네이버 서치어드바이저가 사이트맵과 함께 제출하라고 권하는 피드(2026-12-06 SEO). 수집 로봇이 주기적으로 다시 읽는다.
 * 사례·과정·비용·소개처럼 내용이 있는 페이지를 최근 수정한 순서로. 첫 화면과 개인정보처리방침은 뺀다.
 */
export function rssXml(dates: Map<string, PageDates>): string {
  const items = ROUTES.filter((r) => r.path !== '/' && r.path !== '/privacy' && !r.noindex)
    .map((r) => ({ r, d: dates.get(r.path) ?? {} }))
    .sort((a, b) => Date.parse(b.d.modified ?? '') - Date.parse(a.d.modified ?? '') || a.r.path.localeCompare(b.r.path))
  const latest = items.map((i) => i.d.modified).filter(Boolean).sort().pop()
  const item = ({ r, d }: (typeof items)[number]) =>
    [
      '    <item>',
      `      <title>${xmlEsc(r.title.replace(/ \| 네이티브캠퍼스$/, ''))}</title>`,
      `      <link>${SITE}${r.path}</link>`,
      `      <guid isPermaLink="true">${SITE}${r.path}</guid>`,
      `      <description>${xmlEsc(r.description)}</description>`,
      ...(d.published ? [`      <pubDate>${rfc822(d.published)}</pubDate>`] : []),
      '    </item>',
    ].join('\n')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>네이티브캠퍼스 — AI 기업교육 과정과 고객 사례</title>',
    `    <link>${SITE}</link>`,
    `    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />`,
    `    <description>${xmlEsc(BRAND_DEF)} 대상별·주제별 AI 교육 과정과 기업·기관 교육 사례.</description>`,
    '    <language>ko</language>',
    ...(latest ? [`    <lastBuildDate>${rfc822(latest)}</lastBuildDate>`] : []),
    ...items.map(item),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n')
}

/**
 * 검색·AI 답변 로봇 — 이름을 적은 로봇은 `*` 묶음을 보지 않으므로(RFC 9309) 막을 곳(/api/)을 묶음마다 다시 적는다 (2026-12-04).
 * 검색: Googlebot·Bingbot·Yeti(네이버)·Daum. AI 답변·학습: OpenAI·Perplexity·Anthropic·Google-Extended·Applebot-Extended.
 */
export const ROBOTS = [
  'Googlebot',
  'Bingbot',
  'Yeti',
  'Daum',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
] as const

export function robotsTxt(): string {
  const rules = ['Allow: /', 'Disallow: /api/']
  return [
    'User-agent: *',
    ...rules,
    '',
    '# 검색엔진과 AI 답변 엔진 — 인용·수집 모두 허용',
    ...ROBOTS.map((r) => `User-agent: ${r}`),
    ...rules,
    '',
    `Sitemap: ${SITE}/sitemap.xml`,
    '',
  ].join('\n')
}
