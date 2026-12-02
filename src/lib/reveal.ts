/**
 * 장면 떠오르기 — 브랜드의 움직임 하나 (duration-reveal). .reveal이 화면에 들어오면 .is-in을 붙인다.
 * JS가 없거나 움직임 줄이기면 처음부터 보인다 (CSS가 html.js일 때만 숨긴다).
 */
export function startReveal() {
  const root = document.documentElement
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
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
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
}
