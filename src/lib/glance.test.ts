import { describe, expect, it } from 'vitest'
import { glanceText } from './glance'

describe('glanceText', () => {
  const rows = [
    { k: '견적', v: '문의 후 견적서로 드립니다.' },
    { k: '일정', v: '문의 후 보통 2~3주.' },
  ]
  it('제목, 항목 한 줄씩, 출처 주소를 붙여 품의서에 바로 옮길 수 있는 글로 만든다', () => {
    expect(glanceText('네이티브캠퍼스 AI 기업교육', rows, 'https://nativecampus.com')).toBe(
      ['네이티브캠퍼스 AI 기업교육', '', '- 견적: 문의 후 견적서로 드립니다.', '- 일정: 문의 후 보통 2~3주.', '', '출처: https://nativecampus.com'].join('\n'),
    )
  })
})
