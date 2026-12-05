/**
 * 견적 · 일정 — 한눈에 보기를 합쳐 한 화면에 조건·날짜·문의 (2026-12-03 오너: 비효율적인 화면을 애플처럼). 2026-12-05부터 금액은 내지 않는다.
 * 계산기·달력에 없는 품의서 항목만 따로 남기고, '항목 복사'는 예전 표 전체를 담는다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { findRoute } from '../routes'
import { glance, hero, quote } from '../content/home'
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
  it('품의서에 옮길 것 — 서류·장소·보안·고용보험 환급만, 복사·PDF 버튼', () => {
    for (const k of ['서류', '장소', '보안', '고용보험 환급']) expect(home).toContain(`<dt>${k}</dt>`)
    expect(home).toContain(glance.copy)
    expect(home).toContain(glance.brief.href)
  })
  it('금액 대신 견적서로 보낸다는 안내가 있다 (2026-12-05)', () => {
    expect(home).toContain(quote.priceNote)
    expect(home).not.toContain('qh__total')
  })
  it('차수 고르기 버튼은 없다 — 40명이 넘으면 따로 문의 (2026-12-06)', () => {
    expect(home).not.toContain('qh__cohorts')
    expect(quote.overCap).toContain('40명')
  })
  it('첫 화면 버튼과 메뉴의 견적은 이 구역으로 온다', () => {
    expect(hero.secondary.href).toBe('#quote')
    expect(LINKS.find((n) => n.label === '견적')?.href).toBe('/#quote')
  })
})
