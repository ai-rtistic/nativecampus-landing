import { useEffect, type ReactNode } from 'react'
import { startReveal } from '../lib/reveal'
import { startScrollFx } from '../lib/scrollfx'
import { Nav } from './Nav'
import { Footer } from './Footer'

/** 모든 페이지의 틀 — 본문 바로가기, 머리줄, 본문, 푸터 */
export function Page({ tone, current, contact, children }: { tone: 'stage' | 'paper'; current?: string; contact?: string; children: ReactNode }) {
  useEffect(() => {
    const stopReveal = startReveal()
    const stopFx = startScrollFx()
    return () => {
      stopReveal()
      stopFx()
    }
  }, [])
  return (
    <>
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <Nav tone={tone} current={current} contact={contact} />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
