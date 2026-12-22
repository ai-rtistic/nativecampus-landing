/**
 * 상호 정정 (2026-12-07 오너) — 사업자등록 상호가 '네이티브컴퍼니'가 됐다.
 * 법적 상호가 들어가는 곳(개인정보처리방침·llms.txt)은 '네이티브컴퍼니'만 쓰고,
 * 푸터 사업자 줄은 예전 거래처가 알아보도록 '(구 아이솔)'을 당분간 남긴다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { COMPANY } from './site'
import { llmsTxt } from '../entry-server'
import { Privacy } from '../pages/Privacy'
import { Footer } from '../components/Footer'

const text = (html: string) => html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/\s+/g, ' ')

describe('상호 — 법적 상호는 네이티브컴퍼니', () => {
  it('COMPANY.name은 정정된 상호 그대로다', () => {
    expect(COMPANY.name).toBe('네이티브컴퍼니')
  })
  it('개인정보처리방침의 처리자는 네이티브컴퍼니이고 아이솔이 없다', () => {
    // 페이지에 딸린 푸터(구 아이솔 표기)는 빼고 방침 본문만 본다
    const all = text(renderToString(<Privacy />))
    const t = all.slice(0, all.indexOf('9. 방침의 변경'))
    expect(t).toContain('개인정보 보호책임자')
    expect(t).toContain('네이티브컴퍼니(이하 "회사")')
    expect(t).not.toContain('아이솔')
  })
  it('llms.txt 운영 줄에 아이솔이 없다', () => {
    const t = llmsTxt()
    expect(t).toContain('- 운영: 네이티브컴퍼니 · 대표')
    expect(t).not.toContain('아이솔')
  })
  it('푸터 사업자 줄은 (구 아이솔)을 남긴다', () => {
    expect(text(renderToString(<Footer />))).toContain('네이티브컴퍼니(구 아이솔) · 대표')
  })
  it('푸터 소개 문장의 네이티브컴퍼니는 회사 사이트로 간다 — 푸터에 한 번만 (2026-12-22 오너)', () => {
    const html = renderToString(<Footer />).replace(/<!-- -->/g, '')
    expect(html).toContain('네이티브캠퍼스는 <a href="https://nativecompany.kr" target="_blank" rel="noopener">네이티브컴퍼니</a>의 기업 AI 교육 브랜드입니다.')
    expect(html.match(/https:\/\/nativecompany\.kr/g)).toHaveLength(1)
  })
})
