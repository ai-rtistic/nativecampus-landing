/**
 * 법정 고지 검사 — 문의 동의 문구(개인정보보호법 15조 2항 항목)와, 구글폼을 연결할 때 처리방침을 함께 고치게 하는 잠금.
 */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { contact } from '../src/content/home'
import { FORM, INTAKE } from '../src/data/site'

describe('문의 동의 문구', () => {
  it('목적·항목·보유 기간·거부 권리와 불이익을 모두 적는다', () => {
    expect(contact.consent).toContain('문의에 답하려고')
    expect(contact.consent).toContain('회사, 이름, 업무 메일, 문의 내용')
    expect(contact.consent).toContain('1년')
    expect(contact.consent).toContain('거부')
    expect(contact.consent).toContain('답할 수 없습니다')
  })
})

describe('개인정보처리방침 잠금 — 문의가 가는 곳은 모두 처리방침에 적는다', () => {
  const privacy = readFileSync('src/pages/Privacy.tsx', 'utf8')
  it('native office 입구(INTAKE)로 보내면 Supabase 위탁을 적는다', () => {
    if (INTAKE) {
      expect(privacy).toContain('Supabase, Inc.')
      expect(privacy).not.toContain('위탁하지 않습니다')
    }
  })
  it('구글폼을 연결하면(FORM.action) Google 위탁·국외 이전도 적어야 한다', () => {
    if (FORM.action) expect(privacy).toContain('Google')
  })
  it('어디로도 보내지 않을 때만 "위탁하지 않습니다"', () => {
    if (!INTAKE && !FORM.action) expect(privacy).toContain('외부에 처리를 위탁하지 않습니다')
  })
})

describe('사실과 다른 묶음 표현', () => {
  it('사례 목록은 9곳을 대기업이라 부르지 않는다 (한국은행·한세실업 포함)', async () => {
    const { caseListCopy } = await import('../src/pages/CaseList')
    expect(`${caseListCopy.title} ${caseListCopy.description}`).not.toContain('대기업')
  })
  it('강사 이력 안내는 공공기관이 섞인 목록을 대기업만이라 하지 않는다', () => {
    expect(readFileSync('src/pages/About.tsx', 'utf8')).not.toContain('대기업만 이름을 적습니다')
  })
})
