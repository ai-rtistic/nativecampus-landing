import { useEffect, useState } from 'react'
import { shownText, stepTyping, type TypingState } from '../lib/typing'

/**
 * 커서가 문구를 썼다 지웠다 한다. 서버가 그리는 글자는 첫 문구(검색엔진이 읽는 제목)이고,
 * 화면에서만 돌아간다. 움직임 줄이기면 첫 문구에서 멈춰 있고, 탭이 가려지면 쉰다.
 */
export function TypedWord({ words }: { words: readonly string[] }) {
  const [state, setState] = useState<TypingState>({ word: 0, length: [...words[0]].length, phase: 'hold' })
  useEffect(() => {
    if (words.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (document.hidden) {
      const resume = () => setState((s) => ({ ...s }))
      document.addEventListener('visibilitychange', resume, { once: true })
      return () => document.removeEventListener('visibilitychange', resume)
    }
    const next = stepTyping(state, words)
    const timer = window.setTimeout(() => setState(next.state), next.delay)
    return () => window.clearTimeout(timer)
  }, [state, words])
  return <>{shownText(state, words)}</>
}
