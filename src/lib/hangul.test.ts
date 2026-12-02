import { describe, expect, it } from 'vitest'
import { typeFrames } from './hangul'

describe('한글 타이핑 단계 — 두벌식으로 칠 때 화면에 보이는 순서', () => {
  it('초성 → 중성 → 종성', () => {
    expect(typeFrames('검')).toEqual(['ㄱ', '거', '검'])
    expect(typeFrames('가')).toEqual(['ㄱ', '가'])
    expect(typeFrames('딱')).toEqual(['ㄸ', '따', '딱'])
  })

  it('겹모음은 두 번에 나눠 친다 (ㅗ+ㅏ, ㅜ+ㅓ, ㅜ+ㅣ, ㅗ+ㅣ)', () => {
    expect(typeFrames('과')).toEqual(['ㄱ', '고', '과'])
    expect(typeFrames('원')).toEqual(['ㅇ', '우', '워', '원'])
    expect(typeFrames('위')).toEqual(['ㅇ', '우', '위'])
    expect(typeFrames('된')).toEqual(['ㄷ', '도', '되', '된'])
  })

  it('겹받침은 두 번에 나눠 친다', () => {
    expect(typeFrames('없')).toEqual(['ㅇ', '어', '업', '없'])
  })

  it('앞 글자는 그대로 두고 뒤에 이어 친다', () => {
    expect(typeFrames('검증')).toEqual(['ㄱ', '거', '검', '검ㅈ', '검즈', '검증'])
  })

  it('한글이 아닌 글자(띄어쓰기·영문·숫자)는 한 번에 나온다', () => {
    expect(typeFrames('AI 교')).toEqual(['A', 'AI', 'AI ', 'AI ㄱ', 'AI 교'])
  })

  it('마지막 단계는 언제나 원래 글 그대로다', () => {
    for (const w of ['검증된', '우리 업무에 딱 맞는', '실제 성과로 남는', '전 직원을 위한', '신입사원을 위한', '리더를 위한']) {
      const f = typeFrames(w)
      expect(f[f.length - 1]).toBe(w)
    }
  })
})
