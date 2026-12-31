import { useEffect, useState } from 'react'
import { activeHeading, type TocItem } from '../lib/toc'

/** 화면 위에서 4분의 1쯤 내려온 곳(최소 120px — 머리줄 60px 아래)을 '지금 읽는 곳'으로 본다 */
const offset = () => Math.max(120, window.innerHeight * 0.25)

/** 지금 읽는 장 — 스크롤에 따라 바뀐다. 서버에서는 첫 장 */
function useActive(items: TocItem[]) {
  const [active, setActive] = useState(items[0]?.id ?? '')
  useEffect(() => {
    if (!items.length) return
    let raf = 0
    const update = () => {
      raf = 0
      const tops = items.flatMap((it) => {
        const el = document.getElementById(it.id)
        return el ? [{ id: it.id, top: el.getBoundingClientRect().top }] : []
      })
      setActive(activeHeading(tops, offset()))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [items])
  return active
}

function TocList({ items, active, onPick }: { items: TocItem[]; active: string; onPick?: () => void }) {
  return (
    <ol className="toc-list">
      {items.map((it) => (
        <li key={it.id}>
          <a href={`#${it.id}`} aria-current={it.id === active ? 'location' : undefined} onClick={onPick}>
            {it.text}
          </a>
        </li>
      ))}
    </ol>
  )
}

/** 클립보드 API가 막힌 브라우저(카카오톡 안 브라우저 등)용 예전 방식 */
export function copyByTextarea(text: string): boolean {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.appendChild(ta)
  ta.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  ta.remove()
  return ok
}

/** 오른쪽 열 — 이 글의 목차 + 링크 복사 */
export function PostToc({ items }: { items: TocItem[] }) {
  const active = useActive(items)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    const url = location.origin + location.pathname
    let ok = false
    try {
      await navigator.clipboard.writeText(url)
      ok = true
    } catch {
      ok = copyByTextarea(url)
    }
    if (!ok) return // 복사가 막힌 브라우저 — 버튼 글자를 바꾸지 않는다
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <aside className="post-toc" aria-label="이 글의 목차">
      <div className="post-toc__in">
        {items.length ? (
          <>
            <p className="post-side__title">이 글의 목차</p>
            <TocList items={items} active={active} />
          </>
        ) : null}
        <button type="button" className="post-copy" onClick={copy} aria-live="polite">
          {copied ? '복사했습니다' : '링크 복사'}
        </button>
      </div>
    </aside>
  )
}

/** 좁은 화면 — 본문 위에서 접고 펴는 목차 상자. 장을 고르면 닫힌다 */
export function PostTocBox({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false)
  if (!items.length) return null
  return (
    <details className="post-toc-box" open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary>목차</summary>
      <TocList items={items} active="" onPick={() => setOpen(false)} />
    </details>
  )
}
