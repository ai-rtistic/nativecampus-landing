import { describe, expect, it } from 'vitest'
import { progressOf, targetProgress } from './scrollfx'

const VH = 800

describe('스크롤 진행률 (0~1)', () => {
  it('exit — 구역 맨 위가 화면 맨 위에 있을 때 0, 구역이 다 지나가면 1', () => {
    expect(progressOf('exit', { top: 0, height: 1000 }, VH)).toBe(0)
    expect(progressOf('exit', { top: -500, height: 1000 }, VH)).toBe(0.5)
    expect(progressOf('exit', { top: -1000, height: 1000 }, VH)).toBe(1)
    expect(progressOf('exit', { top: 300, height: 1000 }, VH)).toBe(0)
  })

  it('through — 화면 가운데 기준: 맨 위가 화면 70% 지점에 오면 0, 가운데가 화면 가운데면 0.5, 맨 아래가 30% 지점이면 1 (2026-12-06 오너: 사람은 화면 가운데를 본다)', () => {
    expect(progressOf('through', { top: 0.7 * VH, height: 400 }, VH)).toBe(0)
    expect(progressOf('through', { top: 0.5 * VH - 200, height: 400 }, VH)).toBeCloseTo(0.5)
    expect(progressOf('through', { top: 0.3 * VH - 400, height: 400 }, VH)).toBe(1)
    expect(progressOf('through', { top: VH, height: 400 }, VH)).toBe(0)
  })

  it('pin(고정됨) — 고정이 시작될 때 0, 고정이 풀릴 때 1', () => {
    expect(progressOf('pin', { top: 0, height: 2400 }, VH, true)).toBe(0)
    expect(progressOf('pin', { top: -800, height: 2400 }, VH, true)).toBe(0.5)
    expect(progressOf('pin', { top: -1600, height: 2400 }, VH, true)).toBe(1)
    expect(progressOf('pin', { top: 500, height: 2400 }, VH, true)).toBe(0)
  })

  it('pin(고정 안 됨, 폰) — 구역의 가운데가 화면 70% 지점이면 0, 가운데면 0.5, 30% 지점이면 1 (2026-12-06: 긴 구역은 화면 아래에서 움직임이 끝나 버렸다)', () => {
    expect(progressOf('pin', { top: 0.7 * VH - 350, height: 700 }, VH, false)).toBe(0)
    expect(progressOf('pin', { top: 0.5 * VH - 350, height: 700 }, VH, false)).toBeCloseTo(0.5)
    expect(progressOf('pin', { top: 0.3 * VH - 350, height: 700 }, VH, false)).toBe(1)
  })

  it('높이가 0이어도 NaN을 내지 않는다', () => {
    for (const mode of ['exit', 'through', 'pin'] as const) {
      const p = progressOf(mode, { top: 0, height: 0 }, VH, true)
      expect(Number.isFinite(p)).toBe(true)
    }
  })
})

describe('targetProgress — 고정하지 않는 화면(폰)에서 움직이는 부분 자체가 화면 가운데를 지날 때', () => {
  const vh = 800
  it('대상의 가운데가 화면 70% 지점에 오면 0, 30% 지점에 오면 1 — 움직임의 한가운데가 화면 가운데', () => {
    expect(targetProgress({ top: 0.7 * vh - 50, height: 100 }, vh)).toBe(0)
    expect(targetProgress({ top: 0.3 * vh - 50, height: 100 }, vh)).toBe(1)
    expect(targetProgress({ top: 0.5 * vh - 50, height: 100 }, vh)).toBeCloseTo(0.5)
  })
  it('범위 밖은 0과 1로 자른다', () => {
    expect(targetProgress({ top: 2000, height: 100 }, vh)).toBe(0)
    expect(targetProgress({ top: -2000, height: 100 }, vh)).toBe(1)
  })
})
