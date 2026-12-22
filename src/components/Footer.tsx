import { BRAND_DEF, COMPANY } from '../data/site'
import { POSTS } from '../content/blog'

const COLUMNS = [
  {
    title: '과정',
    links: [
      { href: '/courses/all-employees', label: '전 직원' },
      { href: '/courses/new-hire', label: '신입' },
      { href: '/courses/job-specific', label: '직무별' },
      { href: '/courses/leaders', label: '리더' },
      { href: '/courses/project', label: '프로젝트형' },
      { href: '/courses/modules', label: '모듈 전체' },
    ],
  },
  {
    title: '주제',
    links: [
      { href: '/courses/ai-agent', label: 'AI 에이전트' },
      { href: '/courses/claude', label: '클로드' },
      { href: '/courses/chatgpt', label: '챗GPT' },
      { href: '/courses/vibe-coding', label: '바이브코딩' },
      { href: '/courses/codex', label: '코덱스' },
    ],
  },
  {
    title: '업종 · 지역',
    links: [
      { href: '/courses/manufacturing', label: '제조업' },
      { href: '/courses/finance', label: '금융권' },
      { href: '/courses/busan-gyeongnam', label: '부산 · 경남' },
      { href: '/courses/daejeon-chungcheong', label: '대전 · 충청' },
    ],
  },
  {
    title: '네이티브캠퍼스',
    links: [
      { href: '/cases', label: '고객 사례' },
      { href: '/about', label: '강사 소개' },
      // 블로그는 글이 있을 때만 (2026-12-09)
      ...(POSTS.length ? [{ href: '/blog', label: '블로그' }] : []),
      { href: '/pricing', label: '교육 비용' },
      { href: '/#quote', label: '견적 · 일정' },
      { href: '/#contact', label: '문의' },
    ],
  },
]

/** 브랜드 정의 문장은 한 곳(BRAND_DEF)에 두고, 회사 이름에만 링크를 건다 */
const [ABOUT_BEFORE, ABOUT_AFTER] = BRAND_DEF.split(COMPANY.name)

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <img src="/logos/native-campus-kr.svg" alt="네이티브캠퍼스" width={170} height={44} className="footer__logo" />
          <div className="footer__cols">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="caption footer__title">{c.title}</p>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="footer__about caption">
          {ABOUT_BEFORE}
          <a href={COMPANY.url} target="_blank" rel="noopener">{COMPANY.name}</a>
          {ABOUT_AFTER}
        </p>
        <p className="footer__biz caption">
          {COMPANY.nameWithFormer} · 대표 {COMPANY.ceo} · 사업자등록번호 {COMPANY.bizId} · {COMPANY.address} · <a href={`tel:${COMPANY.tel}`}>{COMPANY.tel}</a> · {COMPANY.email}
        </p>
        <p className="footer__legal caption">
          <a href="/privacy">개인정보처리방침</a>
          <span>© 2026 네이티브컴퍼니</span>
        </p>
      </div>
    </footer>
  )
}
