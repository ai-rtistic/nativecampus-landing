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
    const hold = stepTyping({ word: 0, length: 3, phase: 'hold' }, WORDS).delay!
    const del = stepTyping({ word: 0, length: 2, phase: 'delete' }, WORDS).delay!
    const type = stepTyping({ word: 1, length: 1, phase: 'type' }, WORDS).delay!
    expect(hold).toBeGreaterThan(type)
    expect(type).toBeGreaterThan(del)
  })

  it('문구가 하나뿐이면 움직이지 않는다', () => {
    const s: TypingState = { word: 0, length: 3, phase: 'hold' }
    expect(stepTyping(s, ['검증된']).state).toEqual(s)
  })
})

describe('한 바퀴만 돌고 멈춘다 (once)', () => {
  const start: TypingState = { word: 0, length: 3, phase: 'hold' }

  it('마지막 문구 다음에 첫 문구를 다시 쓰고 나면 done — 더는 바뀌지 않는다', () => {
    let s = start
    const seen: string[] = []
    for (let i = 0; i < 60 && s.phase !== 'done'; i++) {
      s = stepTyping(s, WORDS, { once: true }).state
      seen.push(shownText(s, WORDS))
    }
    expect(s).toEqual({ word: 0, length: 3, phase: 'done' })
    expect(seen).toContain('도구가 남는')
    expect(seen[seen.length - 1]).toBe('검증된')
    expect(stepTyping(s, WORDS, { once: true })).toEqual({ state: s, delay: null })
  })

  it('once가 아니면 계속 돈다', () => {
    let s = start
    for (let i = 0; i < 60; i++) s = stepTyping(s, WORDS).state
    expect(s.phase).not.toBe('done')
  })
})

describe('멈춤 시간', () => {
  it('첫 문구는 더 오래 보여 준다', () => {
    const first = stepTyping({ word: 0, length: 3, phase: 'hold' }, WORDS).delay!
    const other = stepTyping({ word: 1, length: 6, phase: 'hold' }, WORDS).delay!
    expect(first).toBeGreaterThan(other)
    expect(other).toBeGreaterThanOrEqual(3000)
  })
})
