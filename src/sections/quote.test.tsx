/**
 * 견적 · 일정 — 한눈에 보기를 합쳐 한 화면에 조건·날짜·문의 (2026-12-03 오너: 비효율적인 화면을 애플처럼). 2026-12-05부터 금액은 내지 않는다.
 * '품의서에 옮길 것' 블록과 달력의 마감 날짜는 2026-12-06 오너 결정으로 뺐다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { findRoute } from '../routes'
import { hero, quote } from '../content/home'
import { LINKS } from '../components/Nav'

const home = renderToString(findRoute('/')!.render())

describe('견적 · 일정 한 구역', () => {
  it('한눈에 보기 구역은 따로 없고 견적 구역 하나다', () => {
    expect(home).toContain('id="quote"')
    expect(home).not.toContain('id="glance"')
  })
  it('숫자 칸 셋은 문장 속에 있고 화면 읽기용 이름이 있다', () => {
    for (const label of ['인원', '일수', '하루 시간']) expect(home).toContain(`<span class="sr-only">${label}</span>`)
  })
  it('품의서에 옮길 것 블록은 없다 — 복사·PDF 버튼도 없다 (2026-12-06)', () => {
    expect(home).not.toContain('품의서에 옮길 것')
    expect(home).not.toContain('qh__memo')
    expect(home).not.toContain('항목 복사하기')
  })
  it('달력 안내는 날짜 고르기와 준비 기간 — 닫힌 날은 없다 (2026-12-06, 준비 기간은 2026-12-22)', () => {
    expect(quote.calendarNote).toContain('날짜를 3개까지 고르세요.')
    expect(quote.calendarNote).toContain('2~3주')
  })
  it('금액 대신 견적서로 보낸다는 안내가 있다 (2026-12-05)', () => {
    expect(home).toContain(quote.priceNote)
    expect(home).not.toContain('qh__total')
  })
  it('차수 고르기 버튼은 없다 — 40명이 넘으면 따로 문의 (2026-12-06)', () => {
    expect(home).not.toContain('qh__cohorts')
    expect(quote.overCap).toContain('40명')
  })
  it('첫 화면 버튼은 이 구역으로 온다 — 위 메뉴에는 견적 대신 비용 설명 페이지 (2026-12-22)', () => {
    expect(hero.secondary.href).toBe('#quote')
    expect(LINKS.map((n) => n.label)).toEqual(['과정', '사례', '비용', '강사', '블로그'])
  })
})
