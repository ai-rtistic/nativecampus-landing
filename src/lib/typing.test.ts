import { describe, expect, it } from 'vitest'
import { stepTyping, shownText, TYPING_MS, type TypingState } from './typing'

const WORDS = ['검증된', '도구']
const mid = () => 0.5
const START: TypingState = { word: 0, phase: 'hold', pos: 0 }

/** 상태를 n번 진행하며 화면에 보이는 글자와 기다린 시간을 모은다 */
function run(n: number, start: TypingState = START, opts: { once?: boolean } = {}) {
  const seen: string[] = []
  const delays: (number | null)[] = []
  let s = start
  for (let i = 0; i < n && s.phase !== 'done'; i++) {
    const next = stepTyping(s, WORDS, { ...opts, rand: mid })
    delays.push(next.delay)
    s = next.state
    seen.push(shownText(s, WORDS))
  }
  return { seen, delays, state: s }
}

describe('커서 타이핑 순서', () => {
  it('처음에는 첫 문구가 다 써진 채 멈춰 있다', () => {
    expect(shownText(START, WORDS)).toBe('검증된')
  })

  it('멈춤 → 글자 단위로 지움 → 다음 문구를 자모 단위로 침 → 멈춤', () => {
    const { seen } = run(10)
    expect(seen).toEqual(['검증된', '검증', '검', '', '', 'ㄷ', '도', '도ㄱ', '도구', '도구'])
  })

  it('마지막 문구 다음에는 첫 문구로 돌아온다', () => {
    const { state } = run(1, { word: 1, phase: 'delete', pos: 2 })
    expect(state).toEqual({ word: 0, phase: 'type', pos: 0 })
  })

  it('문구가 하나뿐이면 움직이지 않는다', () => {
    expect(stepTyping(START, ['검증된']).state).toEqual(START)
  })
})

describe('리듬 — 사람이 치는 것처럼', () => {
  it('지우기는 백스페이스를 누르고 있는 것처럼: 한 글자 지우고, 잠깐 멈췄다가, 빠르게 이어 지운다', () => {
    const { delays } = run(4)
    expect(delays).toEqual([TYPING_MS.holdFirst, 0, TYPING_MS.repeatDelay, TYPING_MS.repeat])
    expect(TYPING_MS.repeatDelay).toBeGreaterThan(TYPING_MS.repeat * 4)
  })

  it('키 간격은 일정하지 않다 — 기준의 0.6배에서 1.5배 사이', () => {
    const at = (rand: () => number) => stepTyping({ word: 1, phase: 'type', pos: 1 }, WORDS, { rand }).delay!
    expect(at(() => 0)).toBeCloseTo(TYPING_MS.key * 0.6)
    expect(at(() => 1)).toBeCloseTo(TYPING_MS.key * 1.5)
    expect(at(mid)).toBeCloseTo(TYPING_MS.key * 1.05)
  })

  it('띄어쓰기 뒤에는 조금 더 쉰다', () => {
    const words = ['가', '가 나']
    // '가 나' 단계: ㄱ, 가, '가 ', '가 ㄴ', '가 나' — pos 3은 띄어쓰기를 친 직후
    const afterSpace = stepTyping({ word: 1, phase: 'type', pos: 3 }, words, { rand: mid }).delay!
    const normal = stepTyping({ word: 1, phase: 'type', pos: 1 }, words, { rand: mid }).delay!
    expect(afterSpace).toBeGreaterThan(normal)
  })

  it('첫 문구는 더 오래 보여 주고, 나머지도 3초 넘게 멈춘다', () => {
    const first = stepTyping(START, WORDS).delay!
    const other = stepTyping({ word: 1, phase: 'hold', pos: 0 }, WORDS).delay!
    expect(first).toBeGreaterThan(other)
    expect(other).toBeGreaterThanOrEqual(3000)
  })
})

describe('한 바퀴만 돌고 멈춘다 (once)', () => {
  it('마지막 문구 다음에 첫 문구를 다시 치고 나면 done — 더는 바뀌지 않는다', () => {
    const { seen, state } = run(80, START, { once: true })
    expect(state.phase).toBe('done')
    expect(shownText(state, WORDS)).toBe('검증된')
    expect(seen).toContain('도구')
    expect(seen).toContain('거')
    expect(stepTyping(state, WORDS, { once: true })).toEqual({ state, delay: null })
  })

  it('once가 아니면 계속 돈다', () => {
    expect(run(80).state.phase).not.toBe('done')
  })
})
