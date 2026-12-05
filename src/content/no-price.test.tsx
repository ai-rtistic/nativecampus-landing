/**
 * 견적 금액 비공개 (2026-12-05 오너: "견적은 홈페이지에 비공개로 하는걸로 하자 앞으로").
 * 화면·제목·설명·구조화 데이터·llms.txt 어디에도 금액과 단가가 나오지 않는다. 빌드 산출물은 scripts/prerender.test.ts가 본다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ROUTES } from '../routes'
import { llmsTxt } from '../entry-server'
import { buildNote } from '../lib/inquiry'
import { glance } from './home'
import { glanceText } from '../lib/glance'

/** 금액으로 읽히는 글 — '3,500,000원' '30만 원' '만원' 'VAT 포함 ...' '시간당 30' 그리고 구조화 데이터의 가격 칸 */
export const MONEY = /\d[\d,]*\s?원(?![가-힣])|\d+\s?만\s?원|만원|VAT 포함|시간당\s?\d|KRW|priceSpecification|"price"/

describe('사이트에 금액이 나오지 않는다', () => {
  it('금액 무늬가 실제 금액을 잡는다', () => {
    for (const s of ['3,500,000원', '30만 원', '10만원', '시간당 30만', '"price":300000']) expect(s).toMatch(MONEY)
    for (const s of ['원효로 115', '29건', '원본과 건수', '6,000명 이상']) expect(s).not.toMatch(MONEY)
  })

  it.each(ROUTES.map((r) => [r.path, r] as const))('%s — 본문·제목·설명·구조화 데이터', (_path, r) => {
    const text = [renderToString(r.render()), r.title, r.description, JSON.stringify(r.jsonLd)].join('\n')
    expect(text.match(MONEY)?.[0] ?? null).toBeNull()
  })

  it('llms.txt', () => {
    expect(llmsTxt().match(MONEY)?.[0] ?? null).toBeNull()
  })

  it('문의에 실리는 조건 줄과 품의서 복사 글', () => {
    const note = buildNote('문의', { headcount: 30, days: 1, hoursPerDay: 7, mode: 'onsite', cohorts: null }, [])
    expect(note).not.toMatch(MONEY)
    expect(glanceText(glance.copyTitle, glance.rows, 'https://nativecampus.com')).not.toMatch(MONEY)
  })
})
