import { renderToString } from 'react-dom/server'
import { ROUTES, NOT_FOUND, findRoute } from './routes'
import { headFor } from './lib/head'

import { BRAND_DEF, BRAND_PITCH, COMPANY, SITE } from './data/site'
import { faq } from './content/home'
import type { PageDates } from './lib/ld'
import { setPageDates } from './lib/pageDates'

export { SITE }

/** 페이지 내용이 사는 파일 — 프리렌더가 git 날짜를 읽는다 */
export const sourcesOf = (path: string): string[] => findRoute(path)?.sources ?? []

/** 검색에 내보내는 주소 — sitemap과 프리렌더 목록 */
export const paths = (): string[] => ROUTES.map((r) => r.path)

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
    `> ${BRAND_DEF} ${BRAND_PITCH} 전 직원·신입·직무·리더 교육과 프로젝트형 과정, AI 에이전트·클로드·챗GPT·바이브코딩 과정을 운영합니다. 어학 교육은 하지 않습니다. native는 AI 네이티브를 뜻합니다.`,
    '',
    `- 운영: ${COMPANY.name} · 대표 ${COMPANY.ceo} · ${COMPANY.address}`,
    '- 견적 기준: 강사 시간당 30만 원, 기술 튜터 1명당 시간당 10만 원(VAT 별도), 출강은 하루 최소 4시간',
    '- 과정표는 고르는 메뉴가 아니라 출발점이며, 대상과 업무에 맞춰 다시 짭니다.',
    '',
    '## 처음',
    ...ROUTES.filter((r) => ['/', '/pricing', '/about', '/brief', '/privacy'].includes(r.path)).map(link),
    '',
    '## 과정',
    ...group('/courses'),
    '',
    '## 고객 사례',
    ...group('/cases'),
    '',
    '## 자주 묻는 질문',
    ...faq.items.flatMap((f) => [`### ${f.q}`, f.a, '']),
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
