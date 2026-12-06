import { Page } from '../components/Page'
import { contact } from '../content/home'

/** 문의 접수 완료 — 폼을 보내면 이 주소로 옮겨 온다. Google Ads가 '견적 요청 후 표시되는 페이지'로 전환을 센다. 검색에는 내보내지 않는다 */
export function Thanks() {
  return (
    <Page tone="paper">
      <section className="wrap spec-hero">
        <h1 className="title">{contact.thanks.title}</h1>
        <p className="subtitle muted">{contact.thanks.body}</p>
        <p className="thanks__links">
          <a className="nc-btn nc-btn--primary" href="/">
            처음으로
          </a>
          <a className="nc-btn" href="/courses">
            과정 보기
          </a>
          <a className="nc-btn" href="/cases">
            사례 보기
          </a>
        </p>
      </section>
    </Page>
  )
}
