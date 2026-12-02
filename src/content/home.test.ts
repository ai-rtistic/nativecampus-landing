import { describe, expect, it } from 'vitest'
import { hero, how } from './home'
import { glyphsFor } from '../lib/hangul'

describe('첫 화면 타이핑 문구', () => {
  it('조합 중간에 잠깐 보이는 글자(ㄱ, 거 …)가 typedGlyphs에 다 있다 — 부분 글꼴에 들어가야 한다', () => {
    // 문구를 바꾸면 이 값이 달라진다. 실패 메시지의 기대값을 home.ts의 typedGlyphs에 붙여 넣고 npm run fonts를 돌린다
    expect(hero.typedGlyphs).toBe(glyphsFor(hero.typed))
  })
})

describe('설계 방식 — 커서가 쳐 넣는 마지막 문장', () => {
  it('조합 중간 글자까지 typedGlyphs에 있다 — 부분 글꼴에 들어가야 한다', () => {
    expect(how.typedGlyphs).toBe(glyphsFor([how.capAfter]))
  })
})
