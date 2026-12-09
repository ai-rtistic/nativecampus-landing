/** 블로그 글 목차 (2026-12-09) — h2만 목차에. 지금 읽는 장은 화면 위 기준선을 지난 마지막 소제목 */
import { plain, type Block } from './markdown'

export type TocItem = { id: string; text: string }

export const tocOf = (blocks: Block[]): TocItem[] => blocks.flatMap((b) => (b.t === 'h2' ? [{ id: b.id, text: plain(b.text) }] : []))

/** tops: 소제목마다 화면 맨 위에서 잰 거리(getBoundingClientRect().top) */
export function activeHeading(tops: { id: string; top: number }[], offset: number): string {
  if (!tops.length) return ''
  let id = tops[0].id
  for (const t of tops) if (t.top <= offset) id = t.id
  return id
}
