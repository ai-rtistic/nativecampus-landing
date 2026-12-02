import { useEffect, useRef } from 'react'
import { frameText, parseStat } from '../lib/countup'

/**
 * 숫자 올라가기 — 서버가 그린 글자(최종 값)는 그대로 두고, 아직 화면 아래에 있는 숫자만 0에서 올린다.
 * 이미 보이는 숫자, 움직임 줄이기, 숫자가 없는 글자는 건드리지 않는다.
 */
export function CountUp({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    const stat = parseStat(text)
    if (!el || !stat || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < innerHeight) return
    el.textContent = frameText(stat, 0)
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1100)
          el.textContent = t < 1 ? frameText(stat, t) : text
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      el.textContent = text
    }
  }, [text])
  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  )
}
