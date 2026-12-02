import { useEffect, useRef, useState } from 'react'
import { typeFrames } from '../lib/hangul'

/** 한 프레임(자모 하나) 사이 시간 — 첫 화면보다 조금 빠르게. 띄어쓰기 뒤에는 조금 더 쉰다 */
const KEY_MS = 52
const SPACE_MS = 110

/**
 * 구역의 스크롤 진행률(--p, scrollfx가 씀)이 at을 넘으면 커서 I가 문장을 한 번 쳐 넣는다 (2026-12-03 디자인 검토: 로고의 커서가 페이지의 목소리가 된다).
 * 서버 렌더·JS 없음·움직임 줄이기에서는 문장이 처음부터 다 보인다. 한 번 쓴 뒤에는 다시 지우지 않는다.
 */
export function TypeOnScroll({ text, at, className }: { text: string; at: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(text)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    const el = ref.current
    const section = el?.closest<HTMLElement>('[data-fx]')
    if (!el || !section || !document.documentElement.classList.contains('fx')) return
    const frames = typeFrames(text)
    let started = false
    let timer = 0
    const progress = () => Number(section.style.getPropertyValue('--p') || '0')
    const run = (i: number) => {
      setShown(frames[i])
      if (i === frames.length - 1) {
        timer = window.setTimeout(() => setTyping(false), 1800)
        return
      }
      const nextIsSpace = frames[i + 1].endsWith(' ')
      timer = window.setTimeout(() => run(i + 1), (nextIsSpace ? SPACE_MS : KEY_MS) * (0.75 + Math.random() * 0.5))
    }
    const check = () => {
      if (started || progress() < at) return
      started = true
      setTyping(true)
      run(0)
    }
    if (progress() < at) setShown('')
    const mo = new MutationObserver(check)
    mo.observe(section, { attributes: true, attributeFilter: ['style'] })
    check()
    return () => {
      mo.disconnect()
      window.clearTimeout(timer)
    }
  }, [text, at])

  return (
    <span ref={ref} className={className}>
      {shown}
      {typing ? <span key={shown.length} className="cursor-i" aria-hidden="true" /> : null}
    </span>
  )
}
