import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// native company 파비콘은 검은 판(#0B0B0C)에 흰 n. native campus는 흰 판에 검은 n으로 뒤집어
// 탭에서 두 사이트가 구별되게 한다 (2026-12-03 오너). 커서는 둘 다 파란색
const read = (f: string) => readFileSync(join(__dirname, '..', 'public', f), 'utf8')

describe('파비콘', () => {
  for (const f of ['favicon.svg', 'app-icon.svg']) {
    it(`${f}: 흰 판에 검은 n, 파란 커서`, () => {
      const svg = read(f)
      const [plate, n, cursor] = [...svg.matchAll(/fill="(#[0-9A-Fa-f]{6})"/g)].map((m) => m[1].toUpperCase())
      expect(plate).toBe('#FFFFFF')
      expect(n).toBe('#0B0B0C')
      expect(cursor).toBe('#2B5BFF')
    })
  }
})
