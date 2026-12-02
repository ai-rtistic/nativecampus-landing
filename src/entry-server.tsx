import { renderToString } from 'react-dom/server'
import { ROUTES, NOT_FOUND, findRoute } from './routes'
import { headFor } from './lib/head'

export { SITE } from './data/site'

/** 검색에 내보내는 주소 — sitemap과 프리렌더 목록 */
export const paths = (): string[] => ROUTES.map((r) => r.path)

export function render(path: string): { html: string; head: string } {
  const route = path === '/404' ? NOT_FOUND : findRoute(path)
  if (!route) throw new Error(`unknown route ${path}`)
  return { html: renderToString(route.render()), head: headFor(route) }
}
