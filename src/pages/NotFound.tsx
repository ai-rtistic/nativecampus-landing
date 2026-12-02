import { Page } from '../components/Page'

export function NotFound() {
  return (
    <Page tone="paper">
      <section className="wrap spec-hero">
        <h1 className="title">없는 페이지입니다.</h1>
        <p className="subtitle muted">주소가 바뀌었거나 지워진 페이지입니다.</p>
        <p>
          <a className="nc-btn nc-btn--primary" href="/">
            처음으로
          </a>
        </p>
      </section>
    </Page>
  )
}
