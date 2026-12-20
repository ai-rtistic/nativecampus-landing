import { CODE } from './sync'

export type Page = { page: 'home' | 'admin' | 'create' | 'logout' | 'none' } | { page: 'board'; code: string }

/** /<열 글자> = 화이트보드(전에 나눠 준 /whiteboard/<열 글자>도 같다), /whiteboard = 관리, /whiteboard/new = 만들기 */
export function pageOf(path: string): Page {
  const p = path.replace(/\/+$/, '')
  if (!p) return { page: 'home' }
  if (p === '/whiteboard') return { page: 'admin' }
  if (p === '/whiteboard/new') return { page: 'create' }
  if (p === '/whiteboard/logout') return { page: 'logout' }
  const code = p.match(/^(?:\/whiteboard)?\/([^/]+)$/)?.[1] ?? ''
  return CODE.test(code) ? { page: 'board', code } : { page: 'none' }
}

/** 나눠 줄 주소. 한 번 쓰는 강사 입장권은 # 뒤에 둬서 서버 기록에 남지 않는다 */
export const linkTo = (origin: string, code: string, ticket = '') => `${origin}/${code}${ticket ? `#${ticket}` : ''}`
