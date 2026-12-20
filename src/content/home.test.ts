import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { audiences, faq, hero, how, proof, why } from './home'
import { PhotoScene } from '../sections/PhotoScene'
import { createElement } from 'react'
import { ROUTES } from '../routes'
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
  it('읽는 사람 목소리로 "우리 회사 업무" — "귀사"는 쓰지 않는다 (2026-12-03 오너: 그래야 내 것 같다)', () => {
    for (const s of [how.title, how.capAfter, how.aria]) {
      expect(s.replace(/ /g, ' ')).toContain('우리 회사 업무')
      expect(s).not.toContain('귀사')
    }
  })
  it('제목은 휴대폰에서 "우리 회사 / 업무로"로 갈라지지 않는다 — 셋을 붙는 공백으로 묶는다', () => {
    expect(how.title).toContain('우리 회사 업무로')
  })
})

describe('교육 현장 갤러리', () => {
  it('스크롤 효과 없이 첫 렌더에 사진 세 장과 원본 링크를 모두 담는다', () => {
    const html = renderToString(createElement(PhotoScene))
    expect(html).not.toContain('data-fx')
    expect(html.match(/<img /g)).toHaveLength(3)
    for (const photo of why.scenes) expect(html).toContain(`href="${photo.src}"`)
    expect(html).toContain(why.headline.count)
    expect(html).toContain(why.sceneNote)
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

describe('함께한 기업·기관 띠 (2026-12-03 오너: 고정 말고 흐르게, 이름 말고 회사 로고를 회색으로)', () => {
  it('로고 파일이 다 있고, 이름은 겹치지 않는다', async () => {
    const { existsSync } = await import('node:fs')
    for (const l of proof.logos) expect(existsSync(`public/images/logos/${l.file}`), l.file).toBe(true)
    expect(new Set(proof.logos.map((l) => l.name)).size).toBe(proof.logos.length)
  })
  it('새로 넣은 로고(logo-15부터)는 강사 이력이나 사례·과정 글에 나온 곳만', async () => {
    const { about } = await import('./about')
    const { CASES } = await import('./cases')
    const corpus = JSON.stringify([about, CASES, COURSES])
    for (const l of proof.logos.filter((x) => Number(x.file.slice(5, 7)) >= 15)) expect(corpus, l.name).toContain(l.name)
  })
  it('글자 줄 없이 로고만 25곳 이상', () => {
    expect('names' in proof).toBe(false)
    expect(proof.logos.length).toBeGreaterThanOrEqual(25)
  })
})

describe('자주 묻는 질문 — 오너가 직접 답한 사실 (2026-12-06)', () => {
  const a = (q: string) => faq.items.find((f) => f.q === q)?.a ?? ''
  it('질문 11개, 순서 그대로', () => {
    expect(faq.items.map((f) => f.q)).toEqual([
      '커리큘럼은 어떻게 짜나요?', '강사는 언제 정해지나요?', '사내 데이터를 외부 AI에 넣어야 하나요?', 'AI 도구 계정은 누가 준비하나요?',
      '인원 제한이 있나요?', '온라인이나 지방 출강도 되나요?', '교육 장소와 결제 조건은 어떻게 정하나요?', '수강생은 무엇을 준비하면 되나요?',
      '품의와 정산 서류를 받을 수 있나요?', '고용보험 환급이 되나요?', '문의 후 교육까지 얼마나 걸리나요?',
    ])
  })
  it('강사는 제안서에 여러 강사의 이력을 담아 고르게 한다', () => {
    expect(a('강사는 언제 정해지나요?')).toContain('여러 강사의 이력')
  })
  it('AI 도구 계정 — 회사 준비가 기본, 어려우면 교육용 계정에 비용 추가', () => {
    expect(a('AI 도구 계정은 누가 준비하나요?')).toContain('ChatGPT, Gemini, Claude 유료 계정 등')
    expect(a('AI 도구 계정은 누가 준비하나요?')).toContain('비용이 추가됩니다')
  })
  it('서류에 결과 보고서와 세금계산서가 있다', () => {
    expect(a('품의와 정산 서류를 받을 수 있나요?')).toContain('결과 보고서와 세금계산서')
  })
  it.each(ROUTES.map((r) => [r.path, r] as const))('%s — 계정 비용을 실비·구독비로 쓰지 않는다', (_p, r) => {
    expect(renderToString(r.render())).not.toMatch(/실비|구독비|AI 도구 구독/)
  })
})
