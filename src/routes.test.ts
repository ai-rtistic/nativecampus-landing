import { describe, expect, it } from 'vitest'
import { findRoute } from './routes'

describe('주소로 페이지 찾기', () => {
  it('끝 슬래시와 .html이 붙어도 같은 페이지를 찾는다', () => {
    expect(findRoute('/cases/hanwha-solutions')?.path).toBe('/cases/hanwha-solutions')
    expect(findRoute('/cases/hanwha-solutions/')?.path).toBe('/cases/hanwha-solutions')
    expect(findRoute('/cases/hanwha-solutions.html')?.path).toBe('/cases/hanwha-solutions')
    expect(findRoute('/index.html')?.path).toBe('/')
    expect(findRoute('/')?.path).toBe('/')
  })
  it('없는 주소는 undefined', () => {
    expect(findRoute('/nope')).toBeUndefined()
  })
})
