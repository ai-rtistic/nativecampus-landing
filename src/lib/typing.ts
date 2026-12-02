/**
 * 커서 타이핑 — 로고의 커서가 문구를 썼다 지웠다 한다. 순서와 리듬만 정하는 순수 함수(화면은 TypedWord가 그린다).
 * 멈춤 → 글자 단위로 지움(백스페이스) → 다음 문구를 자모 단위로 침(두벌식) → 멈춤.
 * once면 한 바퀴 돌고 첫 문구에서 멈춘다(done).
 */
import { typeFrames } from './hangul'

/**
 * pos — delete: 지금까지 지운 글자 수 · type: 지금까지 누른 키 수 · hold/done: 쓰지 않는다(0)
 */
export type TypingState = { word: number; phase: 'hold' | 'delete' | 'type' | 'done'; pos: number }

/**
 * 시간(ms).
 * - 멈춤: 너무 자주 바뀌면 산만하다(오너 2026-12-03). 문구를 읽고 아래 숫자·버튼까지 볼 시간. 첫 문구(기본 제목)는 더 오래.
 * - 치기: 키마다 기준 시간의 0.6~1.5배로 달라지고, 띄어쓰기 뒤에는 조금 더 쉰다.
 * - 지우기: 백스페이스를 누르고 있는 것처럼 — 한 글자 지우고, 잠깐 멈췄다가(repeatDelay), 빠르게 이어 지운다(repeat).
 */
export const TYPING_MS = { holdFirst: 4800, hold: 3600, key: 90, space: 130, repeatDelay: 300, repeat: 36, gap: 480 } as const

const chars = (word: string) => [...word]

export function shownText(s: TypingState, words: readonly string[]): string {
  const word = words[s.word]
  if (s.phase === 'delete') return chars(word).slice(0, Math.max(0, chars(word).length - s.pos)).join('')
  if (s.phase === 'type') return s.pos === 0 ? '' : typeFrames(word)[s.pos - 1]
  return word
}

export function stepTyping(
  s: TypingState,
  words: readonly string[],
  opts: { once?: boolean; rand?: () => number } = {},
): { state: TypingState; delay: number | null } {
  if (s.phase === 'done') return { state: s, delay: null }
  if (words.length < 2) return { state: s, delay: TYPING_MS.hold }
  const word = words[s.word]

  if (s.phase === 'hold') return { state: { ...s, phase: 'delete', pos: 0 }, delay: s.word === 0 ? TYPING_MS.holdFirst : TYPING_MS.hold }

  if (s.phase === 'delete') {
    if (s.pos < chars(word).length) {
      const delay = s.pos === 0 ? 0 : s.pos === 1 ? TYPING_MS.repeatDelay : TYPING_MS.repeat
      return { state: { ...s, pos: s.pos + 1 }, delay }
    }
    return { state: { word: (s.word + 1) % words.length, phase: 'type', pos: 0 }, delay: TYPING_MS.gap }
  }

  const frames = typeFrames(word)
  if (s.pos < frames.length) {
    const rand = (opts.rand ?? Math.random)()
    const afterSpace = s.pos > 0 && frames[s.pos - 1].endsWith(' ')
    return { state: { ...s, pos: s.pos + 1 }, delay: TYPING_MS.key * (0.6 + 0.9 * rand) + (afterSpace ? TYPING_MS.space : 0) }
  }
  // 다 쳤다 — 한 바퀴를 돌아 첫 문구로 돌아왔으면 멈춘다
  return { state: { word: s.word, phase: opts.once && s.word === 0 ? 'done' : 'hold', pos: 0 }, delay: 0 }
}
