import { describe, expect, it } from 'vitest'
import { stepTyping, shownText, type TypingState } from './typing'

const WORDS = ['검증된', '도구가 남는']

/** 상태를 n번 진행하며 화면에 보이는 글자를 모은다 */
function run(n: number, start: TypingState = { word: 0, length: WORDS[0].length, phase: 'hold' }) {
  const seen: string[] = []
  let s = start
  for (let i = 0; i < n; i++) {
    s = stepTyping(s, WORDS).state
    seen.push(shownText(s, WORDS))
  }
  return { seen, state: s }
}

describe('커서 타이핑 순서', () => {
  it('처음에는 첫 문구가 다 써진 채 멈춰 있다', () => {
    expect(shownText({ word: 0, length: 3, phase: 'hold' }, WORDS)).toBe('검증된')
  })

  it('멈춤 → 한 글자씩 지움 → 다음 문구를 한 글자씩 씀 → 멈춤', () => {
    const { seen } = run(12)
    expect(seen).toEqual(['검증된', '검증', '검', '', '', '도', '도구', '도구가', '도구가 ', '도구가 남', '도구가 남는', '도구가 남는'])
  })

  it('마지막 문구 다음에는 첫 문구로 돌아온다', () => {
    const { state } = run(1, { word: 1, length: 0, phase: 'delete' })
    expect(state).toEqual({ word: 0, length: 0, phase: 'type' })
  })

  it('멈춤이 가장 길고, 지우기가 쓰기보다 빠르다', () => {
    const hold = stepTyping({ word: 0, length: 3, phase: 'hold' }, WORDS).delay
    const del = stepTyping({ word: 0, length: 2, phase: 'delete' }, WORDS).delay
    const type = stepTyping({ word: 1, length: 1, phase: 'type' }, WORDS).delay
    expect(hold).toBeGreaterThan(type)
    expect(type).toBeGreaterThan(del)
  })

  it('문구가 하나뿐이면 움직이지 않는다', () => {
    const s: TypingState = { word: 0, length: 3, phase: 'hold' }
    expect(stepTyping(s, ['검증된']).state).toEqual(s)
  })
})
