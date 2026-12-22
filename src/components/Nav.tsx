// '견적'은 '상담하기'와 가는 곳이 비슷해 뺐다 (2026-12-13). '비용'은 비용이 어떻게 정해지는지 알려 주는 /pricing — 담당자가 먼저 찾는 정보라 넣었다 (2026-12-22)
export const LINKS = [
  { href: '/courses', label: '과정' },
  { href: '/cases', label: '사례' },
  { href: '/pricing', label: '비용' },
  { href: '/about', label: '강사' },
  { href: '/blog', label: '블로그' },
]

/** 머리줄 — 무대 위(검정)와 종이 위(흰색) 두 가지. 파란 버튼은 섹션이 갖고, 여기는 테두리 버튼 하나 */
/** contact: 문의 양식이 있는 곳. 양식이 붙은 페이지에서는 메인으로 보내지 않고 그 페이지 아래로 */
export function Nav({ tone, current, contact = '/#contact' }: { tone: 'stage' | 'paper'; current?: string; contact?: string }) {
  const logo = tone === 'stage' ? '/logos/native-campus-white.svg' : '/logos/native-campus.svg'
  return (
    <header className={`nav nav--${tone}`}>
      <div className="wrap nav__in">
        <a className="nav__logo" href="/" aria-label="네이티브캠퍼스 처음으로">
          <img src={logo} alt="네이티브캠퍼스" width={132} height={22} />
        </a>
        <nav className="nav__links" aria-label="주요 메뉴">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} aria-current={current === l.href ? 'page' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className={`nc-btn nav__cta${tone === 'stage' ? ' nc-btn--stage' : ''}`} href={contact} data-cta="nav">
          상담하기
        </a>
      </div>
    </header>
  )
}
