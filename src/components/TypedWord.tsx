import { useEffect, useRef, useState } from 'react'
import { shownText, stepTyping, type TypingState } from '../lib/typing'

/**
 * 커서 I가 문구를 썼다 지웠다 한다. 서버가 그리는 글자는 첫 문구(검색엔진이 읽는 제목)이고, 화면에서만 돌아간다.
 * - 한글은 자모가 조합되며 나온다(ㄱ → 거 → 검). 키 간격은 조금씩 다르다.
 * - 한 바퀴 돌고 첫 문구에서 멈춘다 (계속 돌면 아래 글을 읽을 때 산만하다).
 * - 커서는 키를 누를 때마다 깜빡임이 처음부터 다시 시작한다 — 치는 동안에는 보이고, 멈추면 깜빡인다(실제 입력 커서처럼).
 * - 화면 밖으로 나가거나 탭이 가려지면 쉬고, 움직임 줄이기면 첫 문구에서 멈춰 있다.
 */
export function TypedWord({ words }: { words: readonly string[] }) {
  const [state, setState] = useState<TypingState>({ word: 0, phase: 'hold', pos: 0 })
  const [active, setActive] = useState(true)
  const box = useRef<HTMLSpanElement>(null)

  // 화면에 보이고 탭이 앞에 있을 때만 돌아간다
  useEffect(() => {
    const el = box.current
    if (!el || !('IntersectionObserver' in window)) return
    let inView = true
    const sync = () => setActive(inView && !document.hidden)
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useEffect(() => {
    if (!active || words.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const next = stepTyping(state, words, { once: true })
    if (next.delay === null) return
    const timer = window.setTimeout(() => setState(next.state), next.delay)
    return () => window.clearTimeout(timer)
  }, [state, active, words])

  return (
    <span ref={box}>
      {shownText(state, words)}
      {/* key가 바뀌면 커서가 새로 그려져 깜빡임이 처음(보이는 상태)부터 다시 시작한다 */}
      <span key={`${state.word}-${state.phase}-${state.pos}`} className="cursor-i" />
    </span>
  )
}
