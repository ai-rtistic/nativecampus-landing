import { describe, expect, it } from 'vitest'
import { glanceText, withExample } from './glance'

describe('glanceText', () => {
  const rows = [
    { k: '견적 기준', v: '강사 시간당 30만 원.' },
    { k: '일정', v: '문의 후 보통 2~3주.' },
  ]
  it('제목, 항목 한 줄씩, 출처 주소를 붙여 품의서에 바로 옮길 수 있는 글로 만든다', () => {
    expect(glanceText('native campus AI 기업교육', rows, 'https://nativecampus.com')).toBe(
      ['native campus AI 기업교육', '', '- 견적 기준: 강사 시간당 30만 원.', '- 일정: 문의 후 보통 2~3주.', '', '출처: https://nativecampus.com'].join('\n'),
    )
  })
})

describe('withExample', () => {
  it('견적 기준 바로 다음 줄에 계산기로 낸 예시를 끼운다', () => {
    const rows = [
      { k: '견적 기준', v: '강사 시간당 30만 원.' },
      { k: '일정', v: '보통 2~3주.' },
    ]
    const out = withExample(rows, { k: '견적 예시', headcount: 30, days: 1, hoursPerDay: 7 })
    expect(out.map((r) => r.k)).toEqual(['견적 기준', '견적 예시', '일정'])
    expect(out[1].v).toBe('30명, 하루 7시간 출강 1일이면 3,500,000원. 1인당 116,667원. VAT 별도.')
  })
})
