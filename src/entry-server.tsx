import { renderToString } from 'react-dom/server'
import { ROUTES, NOT_FOUND, findRoute } from './routes'
import { headFor } from './lib/head'

import { COMPANY, SITE } from './data/site'

export { SITE }

/** 검색에 내보내는 주소 — sitemap과 프리렌더 목록 */
export const paths = (): string[] => ROUTES.map((r) => r.path)

export function render(path: string): { html: string; head: string } {
  const route = path === '/404' ? NOT_FOUND : findRoute(path)
  if (!route) throw new Error(`unknown route ${path}`)
  return { html: renderToString(route.render()), head: headFor(route) }
}

/** llms.txt — AI 답변(ChatGPT·Perplexity 등)이 사이트를 한 번에 읽도록 회사 소개와 페이지 목록 */
export function llmsTxt(): string {
  const link = (r: (typeof ROUTES)[number]) => `- [${r.title.replace(/ \| native campus$/, '')}](${r.path === '/' ? `${SITE}/` : SITE + r.path}): ${r.description}`
  const group = (prefix: string) => ROUTES.filter((r) => r.path.startsWith(prefix)).map(link)
  return [
    '# native campus (네이티브캠퍼스)',
    '',
    '> 기업 맞춤 AI 교육 브랜드. 가르칠 현업 강사가 기업 담당자와 직접 커리큘럼을 짜고, 수강생은 귀사 업무로 실습해 각자 쓸 도구를 만들어 갑니다. 전 직원·신입·직무·리더 교육과 프로젝트형 과정을 운영합니다. 어학 교육은 하지 않습니다. native는 AI 네이티브를 뜻합니다.',
    '',
    `- 운영: ${COMPANY.name} · 대표 ${COMPANY.ceo} · ${COMPANY.address}`,
    '- 견적 기준: 강사 시간당 30만 원, 기술 튜터 1명당 시간당 10만 원(VAT 별도), 출강은 하루 최소 4시간',
    '- 과정표는 고르는 메뉴가 아니라 출발점이며, 대상과 업무에 맞춰 다시 짭니다.',
    '',
    '## 처음',
    ...ROUTES.filter((r) => ['/', '/about', '/brief', '/privacy'].includes(r.path)).map(link),
    '',
    '## 과정',
    ...group('/courses'),
    '',
    '## 고객 사례',
    ...group('/cases'),
    '',
  ].join('\n')
}
