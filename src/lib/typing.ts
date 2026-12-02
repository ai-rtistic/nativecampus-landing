/**
 * 커서 타이핑 — 로고의 커서가 문구를 썼다 지웠다 한다. 순서만 정하는 순수 함수(화면은 TypedWord가 그린다).
 * 멈춤 → 한 글자씩 지움 → 다음 문구를 한 글자씩 씀 → 멈춤.
 */
export type TypingState = { word: number; length: number; phase: 'hold' | 'delete' | 'type' }

export const TYPING_MS = { hold: 2400, type: 95, delete: 45, gap: 320 } as const

export const shownText = (s: TypingState, words: readonly string[]) => [...words[s.word]].slice(0, s.length).join('')

export function stepTyping(s: TypingState, words: readonly string[]): { state: TypingState; delay: number } {
  if (words.length < 2) return { state: s, delay: TYPING_MS.hold }
  const full = [...words[s.word]].length
  if (s.phase === 'hold') return { state: { ...s, phase: 'delete' }, delay: TYPING_MS.hold }
  if (s.phase === 'delete') {
    if (s.length > 0) return { state: { ...s, length: s.length - 1 }, delay: TYPING_MS.delete }
    return { state: { word: (s.word + 1) % words.length, length: 0, phase: 'type' }, delay: TYPING_MS.gap }
  }
  if (s.length < full) return { state: { ...s, length: s.length + 1 }, delay: TYPING_MS.type }
  return { state: { ...s, phase: 'hold' }, delay: 0 }
}
