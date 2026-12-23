/**
 * 장면 떠오르기 — 브랜드의 움직임 하나 (duration-reveal). .reveal이 화면에 들어오면 .is-in을 붙인다.
 * .draw(다시 부른 기록의 줄)도 같은 신호로 막대를 그린다 — 스크롤 양에 매이지 않아 어디서 멈춰도 다 보인다 (2026-12-24 오너).
 * JS가 없거나 움직임 줄이기면 처음부터 보인다 (CSS가 html.js일 때만 숨긴다).
 */
export function startReveal(): () => void {
  const root = document.documentElement
  const targets = document.querySelectorAll('.reveal, .draw')
  // 화면이 그려진 뒤(Page의 useEffect)에 부른다 — 관찰할 것이 없으면 숨기지 않는다
  if (targets.length === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {}
  // 이미 화면 안에 있는 장면은 그대로 보인 채로 둔다 (프리렌더 HTML이 깜빡이지 않게)
  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in')
  })
  root.classList.add('js')
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  targets.forEach((el) => io.observe(el))
  return () => io.disconnect()
}
