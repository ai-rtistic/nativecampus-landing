/**
 * 커서 타이핑 — 로고의 커서가 문구를 썼다 지웠다 한다. 순서만 정하는 순수 함수(화면은 TypedWord가 그린다).
 * 멈춤 → 한 글자씩 지움 → 다음 문구를 한 글자씩 씀 → 멈춤. once면 한 바퀴 돌고 첫 문구에서 멈춘다(done).
 */
export type TypingState = { word: number; length: number; phase: 'hold' | 'delete' | 'type' | 'done' }

/**
 * 시간(ms) — 너무 자주 바뀌면 산만하다(오너 2026-12-03).
 * 문구 하나를 읽고 아래 숫자·버튼까지 볼 시간을 준다. 첫 문구(기본 제목)는 더 오래.
 */
export const TYPING_MS = { holdFirst: 4800, hold: 3600, type: 100, delete: 40, gap: 420 } as const

export const shownText = (s: TypingState, words: readonly string[]) => [...words[s.word]].slice(0, s.length).join('')

/** 지금 글자를 치거나 지우는 중인가 — 그동안 커서는 깜빡이지 않는다 */
export const isTyping = (s: TypingState) => s.phase === 'delete' || s.phase === 'type'

export function stepTyping(
  s: TypingState,
  words: readonly string[],
  opts: { once?: boolean } = {},
): { state: TypingState; delay: number | null } {
  if (s.phase === 'done') return { state: s, delay: null }
  if (words.length < 2) return { state: s, delay: TYPING_MS.hold }
  const full = [...words[s.word]].length
  if (s.phase === 'hold') return { state: { ...s, phase: 'delete' }, delay: s.word === 0 ? TYPING_MS.holdFirst : TYPING_MS.hold }
  if (s.phase === 'delete') {
    if (s.length > 0) return { state: { ...s, length: s.length - 1 }, delay: TYPING_MS.delete }
    return { state: { word: (s.word + 1) % words.length, length: 0, phase: 'type' }, delay: TYPING_MS.gap }
  }
  if (s.length < full) return { state: { ...s, length: s.length + 1 }, delay: TYPING_MS.type }
  // 다 썼다 — 한 바퀴를 돌아 첫 문구로 돌아왔으면 멈춘다
  return { state: { ...s, phase: opts.once && s.word === 0 ? 'done' : 'hold' }, delay: 0 }
}
