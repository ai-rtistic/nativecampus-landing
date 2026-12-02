/**
 * 스크롤 움직임 — [data-fx] 구역마다 진행률(0~1)을 CSS 변수 --p로 준다. 움직임 자체는 CSS가 --p로 계산한다.
 * 애플 제품 페이지 방식: 움직임은 장식이 아니라 내용을 설명한다(벌어지는 화면, 지워지는 중간 단계, 채워지는 진행 선).
 * JS가 없거나 '움직임 줄이기'면 CSS 기본값(완성된 상태)으로 보인다.
 */
export type FxMode = 'exit' | 'through' | 'pin'

const clamp01 = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0)

/**
 * exit: 구역 맨 위가 화면 맨 위에 닿은 뒤 구역이 지나가는 만큼 (첫 화면)
 * through: 화면 아래에서 들어와 위로 나갈 때까지
 * pin: 구역 안에서 화면이 고정돼 있는 동안. 고정하지 않는 화면(폰)에서는 구역 맨 위가 화면 75% → 25% 지점을 지나는 동안
 */
export function progressOf(mode: FxMode, rect: { top: number; height: number }, vh: number, pinned = false): number {
  if (mode === 'exit') return clamp01(-rect.top / rect.height)
  if (mode === 'through') return clamp01((vh - rect.top) / (vh + rect.height))
  if (pinned) return clamp01(-rect.top / (rect.height - vh))
  return clamp01((vh * 0.75 - rect.top) / (vh * 0.5))
}

/**
 * 고정하지 않는 화면(폰)에서 구역 대신 그 안의 움직이는 부분([data-fx-target])을 잰다 — 대상의 가운데가 화면 85% → 35% 지점을 지나는 동안.
 * 구역 맨 위로 재면 움직임이 화면 아래에서 끝나 버린다 (2026-12-03 디자인 검토).
 */
export function targetProgress(rect: { top: number; height: number }, vh: number): number {
  const center = rect.top + rect.height / 2
  return clamp01((vh * 0.85 - center) / (vh * 0.5))
}

/** 구역 안 첫 칸이 실제로 화면에 고정(sticky)되는가 — 폰과 낮은 화면에서는 고정하지 않는다 */
const isPinned = (el: HTMLElement) => {
  const inner = el.firstElementChild
  return inner ? getComputedStyle(inner).position === 'sticky' : false
}

export function startScrollFx(): () => void {
  const els = [...document.querySelectorAll<HTMLElement>('[data-fx]')]
  if (els.length === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  document.documentElement.classList.add('fx')
  let raf = 0
  let pinned = new Map(els.map((el) => [el, isPinned(el)]))
  const update = () => {
    raf = 0
    const vh = innerHeight
    for (const el of els) {
      const r = el.getBoundingClientRect()
      // 화면에서 멀리 떨어진 구역은 건너뛴다
      if (r.bottom < -vh || r.top > vh * 2) continue
      const isPin = pinned.get(el)
      const target = !isPin && el.dataset.fxTarget ? el.querySelector<HTMLElement>(el.dataset.fxTarget) : null
      const p = target ? targetProgress(target.getBoundingClientRect(), vh) : progressOf(el.dataset.fx as FxMode, r, vh, isPin)
      el.style.setProperty('--p', p.toFixed(4))
    }
  }
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update)
  }
  const onResize = () => {
    pinned = new Map(els.map((el) => [el, isPinned(el)]))
    schedule()
  }
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', onResize)
  update()
  return () => {
    removeEventListener('scroll', schedule)
    removeEventListener('resize', onResize)
    cancelAnimationFrame(raf)
    document.documentElement.classList.remove('fx')
  }
}
