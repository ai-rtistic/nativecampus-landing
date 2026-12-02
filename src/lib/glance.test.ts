import { describe, expect, it } from 'vitest'
import { glanceText } from './glance'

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
