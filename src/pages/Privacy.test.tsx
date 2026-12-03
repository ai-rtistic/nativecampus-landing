import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Privacy } from './Privacy'
import { contact } from '../content/home'

// 문의는 사내 시스템 native office(Supabase, 서울)에 저장된다 — 처리방침 4절과 동의 문구가 그 사실과 맞아야 한다 (2026-12-03 오너 승인 문구)
describe('개인정보처리방침 — 처리 위탁', () => {
  const html = renderToString(<Privacy />)

  it('4절은 Supabase, Inc.에 문의 보관을 위탁한다고 적는다', () => {
    expect(html).toContain('4. 개인정보의 제3자 제공 및 처리 위탁')
    expect(html).toContain('Supabase, Inc.: 문의 내용 보관(데이터베이스, 서버 위치: 대한민국 서울)')
    expect(html).toContain('위탁 업무나 수탁자가 바뀌면 이 방침으로 알립니다.')
  })

  it('예전 문장 "위탁하지 않습니다"는 남지 않는다', () => {
    expect(html).not.toContain('위탁하지 않습니다')
  })

  it('문의 폼 동의 문구도 Supabase 서울 서버 보관을 말한다', () => {
    expect(contact.consent).toContain('Supabase')
    expect(contact.consent).toContain('서울')
  })
})
