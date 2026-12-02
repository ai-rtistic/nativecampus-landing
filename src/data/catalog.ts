/**
 * 모듈 카탈로그 — 타입·조회·검색 (유쳐 catalog.ts에서 옮김, 옛 id 호환 표는 뺐다).
 * 모듈 데이터는 catalog.gen.ts(생성 파일). 교안 상태 같은 내부 정보는 화면용 데이터에 넣지 않는다.
 */
import { CATALOG, TRACKS } from './catalog.gen'
export type Mode = 'lecture' | 'practice' | 'coaching' | 'workshop' | 'presentation'

export { CATALOG, TRACKS }

export type Track = (typeof TRACKS)[number]
export type Level = '입문' | '중급' | '심화'

export type CatalogModule = {
  id: string
  track: Track
  title: string
  /** 정수 시간 (1·2·3) */
  hours: number
  level: Level
  mode: Mode
  learn: string
  practice: string
  output: string
  /** 필수 선수 — 없으면 함께 넣는다 */
  requires: string[]
  /** 권장 선수 — 표시만 */
  recommends: string[]
  /** 내용이 겹치는 모듈 — 둘 다 있으면 표시만 */
  overlaps: string[]
  /** 검색어 (공백 구분) */
  tags: string
  /** 사전 환경 — 회사 쪽에서 미리 준비할 것 */
  prep?: string
  /** 여러 번 넣을 수 있는가 (제작 실습) */
  repeatable?: boolean
}

const BY_ID = new Map(CATALOG.map((m) => [m.id, m]))

export const findModule = (id: string): CatalogModule | undefined => BY_ID.get(id)
const norm = (s: string) => s.toLowerCase().replace(/[\s·—\-_/().,]+/g, '')

/** 검색 대상 문자열 — 제목·트랙·태그·배우는 것·결과물 */
const HAYSTACK = new Map(CATALOG.map((m) => [m.id, norm([m.title, m.track, m.tags, m.learn, m.output, m.id].join(' '))]))

/**
 * 검색 — 공백으로 나눈 낱말이 모두 들어 있는 모듈. 제목에 걸린 것을 앞에 둔다.
 * "rag", "위키", "엑셀 자동화"처럼 짧게 쳐도 찾히게 태그를 같이 본다.
 */
export function searchModules(query: string, pool: readonly CatalogModule[] = CATALOG): CatalogModule[] {
  const words = query.split(/\s+/).map(norm).filter(Boolean)
  if (words.length === 0) return [...pool]
  const hits = pool.filter((m) => words.every((w) => HAYSTACK.get(m.id)!.includes(w)))
  const inTitle = (m: CatalogModule) => words.some((w) => norm(m.title).includes(w))
  return [...hits.filter(inTitle), ...hits.filter((m) => !inTitle(m))]
}

export const modulesInTrack = (track: Track) => CATALOG.filter((m) => m.track === track)
