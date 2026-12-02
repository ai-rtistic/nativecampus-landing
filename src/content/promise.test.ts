import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

/**
 * 누가 커리큘럼을 짜는지 약속하지 않는다 — 회사가 커지면 대표가 직접 짜지 않을 수 있다 (2026-12-03 오너).
 * 지난 사례(content/cases)의 '강사가 미리 준비했습니다' 같은 사실 기록은 괜찮다. 앞으로를 약속하는 말만 막는다.
 */
const PROMISES = [
  /(가르칠|강의할|코칭할|상담한|설계한|상담하는|들은) (현업 )?강사/,
  /강사가 (직접|담당자와)/,
  /커리큘럼은 누가 짜나요/,
  /같은 사람입니다/,
  /상담하는 사람이/,
]

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) return p.endsWith(join('content', 'cases')) ? [] : files(p)
    return /\.(ts|tsx)$/.test(n) && !/\.test\./.test(n) ? [p] : []
  })
}

describe('커리큘럼을 누가 짜는지 약속하지 않는다', () => {
  it.each(files('src'))('%s', (f) => {
    const text = readFileSync(f, 'utf8')
    for (const re of PROMISES) expect(text, `${f}: ${re}`).not.toMatch(re)
  })
})
