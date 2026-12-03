import { describe, expect, it } from 'vitest'
import { audiences, hero, how } from './home'
import { COURSES } from './courses'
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

describe('교육 대상 — 과정 소개로 읽혀야 한다 (2026-12-03 오너)', () => {
  it('대상별 과정 5개를 빠짐없이, 과정 페이지로 잇는다', () => {
    const audienceSlugs = COURSES.filter((c) => c.kind === 'audience').map((c) => c.slug).sort()
    expect(audiences.courses.map((c) => c.slug).sort()).toEqual(audienceSlugs)
  })
  it('카드마다 과정 이름·한 줄 설명·시간·인원이 있다', () => {
    for (const c of audiences.courses) {
      expect(c.name).toMatch(/AI 교육$/)
      expect(c.line.length).toBeGreaterThan(10)
      expect(c.time).toBeTruthy()
      expect(c.size).toBeTruthy()
    }
  })
})

describe('첫 화면 받침', () => {
  it('누가 커리큘럼을 짜는지 약속하지 않는다 — 회사가 커지면 바뀔 수 있다 (2026-12-03 오너)', () => {
    expect(hero.sub).not.toMatch(/강사|설계/)
  })
})

describe('첫 화면 결과물 사진 (2026-12-03 오너: 대시보드만 보이면 안 된다)', () => {
  it('세 장이 서로 다른 종류의 결과물이다', () => {
    const kinds = hero.shots.map((s) => s.kind)
    expect(new Set(kinds).size).toBe(hero.shots.length)
    expect(kinds).toContain('멀티에이전트')
  })
  it('설명은 도구가 아니라 결과물이라고 쓴다', () => {
    expect(hero.shotNote).toBe('수강생이 교육에서 만든 결과물의 예시 화면입니다. 이름과 숫자는 가상입니다.')
  })
})
