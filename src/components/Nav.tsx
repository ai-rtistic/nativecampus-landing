const LINKS = [
  { href: '/courses', label: '과정' },
  { href: '/cases', label: '사례' },
  { href: '/about', label: '강사' },
  { href: '/#glance', label: '견적' },
]

/** 머리줄 — 무대 위(검정)와 종이 위(흰색) 두 가지. 파란 버튼은 섹션이 갖고, 여기는 테두리 버튼 하나 */
export function Nav({ tone, current }: { tone: 'stage' | 'paper'; current?: string }) {
  const logo = tone === 'stage' ? '/logos/native-campus-white.svg' : '/logos/native-campus.svg'
  return (
    <header className={`nav nav--${tone}`}>
      <div className="wrap nav__in">
        <a className="nav__logo" href="/" aria-label="native campus 처음으로">
          <img src={logo} alt="native campus" width={132} height={22} />
        </a>
        <nav className="nav__links" aria-label="주요 메뉴">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={current === l.href ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className={`nc-btn nav__cta${tone === 'stage' ? ' nc-btn--stage' : ''}`} href="/#contact">
          상담하기
        </a>
      </div>
    </header>
  )
}
