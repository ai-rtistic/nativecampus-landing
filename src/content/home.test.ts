import { describe, expect, it } from 'vitest'
import { hero } from './home'
import { glyphsFor } from '../lib/hangul'

describe('첫 화면 타이핑 문구', () => {
  it('조합 중간에 잠깐 보이는 글자(ㄱ, 거 …)가 typedGlyphs에 다 있다 — 부분 글꼴에 들어가야 한다', () => {
    // 문구를 바꾸면 이 값이 달라진다. 실패 메시지의 기대값을 home.ts의 typedGlyphs에 붙여 넣고 npm run fonts를 돌린다
    expect(hero.typedGlyphs).toBe(glyphsFor(hero.typed))
  })
})
