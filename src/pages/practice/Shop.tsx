/**
 * 크롤링 연습용 가상 쇼핑몰 화면 (2026-12-11, 유튜브 3편 실습 3) — 사이트 머리줄·푸터 대신 쇼핑몰 머리를 쓴다(사이트 메뉴에 넣지 않는다).
 * 수집하기 쉽게 상품 카드마다 같은 class와 data-code를 둔다. 목록·카테고리·쪽·상세는 서버가 HTML로 그려 두고,
 * 검색만 정적 사이트라 브라우저가 주소의 ?q=를 읽어 그린다.
 */
import { useEffect, useState, type ReactNode } from 'react'
import { CATEGORIES, PRODUCTS, SHOP, paginate, searchProducts, shopPath, won, type Product } from '../../content/practice/shop'

function ShopFrame({ current, q = '', children }: { current?: string; q?: string; children: ReactNode }) {
  return (
    <div className="shop">
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <p className="shop-notice" role="note">
        <strong>크롤링 연습용 가상 쇼핑몰입니다.</strong> 상품과 가격은 모두 가상이며 실제로 판매하지 않습니다. 네이티브캠퍼스 유튜브 실습에 씁니다.
      </p>
      <header className="shop-head">
        <div className="wrap shop-head__in">
          <a className="shop-logo" href={shopPath.list()}>
            {SHOP.name}
          </a>
          <form className="shop-search" action={shopPath.search} method="get" role="search">
            <label className="sr-only" htmlFor="shop-q">
              상품 검색
            </label>
            <input key={q} id="shop-q" className="shop-search__input" type="search" name="q" defaultValue={q} placeholder="상품 이름이나 분류로 찾기" />
            <button className="nc-btn nc-btn--primary shop-search__btn" type="submit">
              검색
            </button>
          </form>
        </div>
        <nav className="wrap shop-tabs" aria-label="카테고리">
          <a className="shop-tab" href={shopPath.list()} {...(current === '' ? { 'aria-current': 'page' as const } : {})}>
            전체
          </a>
          {CATEGORIES.map((c) => (
            <a key={c.slug} className="shop-tab" href={shopPath.list(c.slug)} {...(current === c.slug ? { 'aria-current': 'page' as const } : {})}>
              {c.name}
            </a>
          ))}
        </nav>
      </header>
      <main id="main" className="wrap shop-main">
        {children}
      </main>
      <footer className="wrap shop-foot">
        <p>
          {SHOP.name}은 <a href="/">네이티브캠퍼스</a>가 수집 실습용으로 만든 가상 쇼핑몰입니다. 화면 구성은 바꾸지 않습니다.
        </p>
      </footer>
    </div>
  )
}

function Price({ p }: { p: Product }) {
  return (
    <p className="shop-price">
      <span className="shop-price__now" data-price={p.price}>
        {won(p.price)}
      </span>
      {p.listPrice ? (
        <>
          <del className="shop-price__list">{won(p.listPrice)}</del>
          <span className="shop-price__off">{p.discount}%</span>
        </>
      ) : null}
    </p>
  )
}

function Card({ p }: { p: Product }) {
  return (
    <li className="shop-card" data-code={p.code}>
      <a className="shop-card__link" href={shopPath.product(p.slug)}>
        <span className="shop-card__thumb" data-cat={p.categorySlug} aria-hidden="true">
          {p.category}
        </span>
        <span className="shop-card__name">{p.name}</span>
      </a>
      <Price p={p} />
      <p className="shop-card__meta">
        {p.rating !== undefined ? <span className="shop-card__rating">평점 {p.rating.toFixed(1)}</span> : null}
        {p.reviews !== undefined ? <span className="shop-card__reviews">리뷰 {p.reviews.toLocaleString('ko-KR')}</span> : null}
        {p.soldOut ? <span className="shop-badge">품절</span> : null}
      </p>
    </li>
  )
}

function Grid({ items }: { items: Product[] }) {
  return (
    <ul className="shop-grid">
      {items.map((p) => (
        <Card key={p.code} p={p} />
      ))}
    </ul>
  )
}

function Pager({ category, page, pages }: { category?: string; page: number; pages: number }) {
  if (pages < 2) return null
  return (
    <nav className="shop-pager" aria-label="쪽 넘김">
      {page > 1 ? (
        <a className="shop-pager__step" href={shopPath.list(category, page - 1)} rel="prev">
          이전
        </a>
      ) : null}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
        n === page ? (
          <span key={n} className="shop-pager__n" aria-current="page">
            {n}
          </span>
        ) : (
          <a key={n} className="shop-pager__n" href={shopPath.list(category, n)}>
            {n}
          </a>
        ),
      )}
      {page < pages ? (
        <a className="shop-pager__step" href={shopPath.list(category, page + 1)} rel="next">
          다음
        </a>
      ) : null}
    </nav>
  )
}

/** 전체 또는 카테고리 목록의 한 쪽 */
export function ShopList({ category, page }: { category?: string; page: number }) {
  const cat = CATEGORIES.find((c) => c.slug === category)
  const all = cat ? PRODUCTS.filter((p) => p.categorySlug === cat.slug) : PRODUCTS
  const { items, pages } = paginate(all, page, SHOP.perPage)
  return (
    <ShopFrame current={cat?.slug ?? ''}>
      <div className="shop-title">
        <h1 className="heading">{cat ? cat.name : '전체 상품'}</h1>
        <p className="muted">
          상품 {all.length}개{pages > 1 ? ` · ${page}/${pages}쪽` : ''}
        </p>
      </div>
      <Grid items={items} />
      <Pager category={cat?.slug} page={page} pages={pages} />
    </ShopFrame>
  )
}

/** 상품 상세 */
export function ShopProduct({ p }: { p: Product }) {
  const rows: [string, string][] = [
    ['상품코드', p.code],
    ['카테고리', p.category],
    ['판매가', won(p.price)],
    ...(p.listPrice ? ([['정가', won(p.listPrice)], ['할인율', `${p.discount}%`]] as [string, string][]) : []),
    ...(p.rating !== undefined ? ([['평점', p.rating.toFixed(1)]] as [string, string][]) : []),
    ...(p.reviews !== undefined ? ([['리뷰 수', p.reviews.toLocaleString('ko-KR')]] as [string, string][]) : []),
    ['재고', p.soldOut ? '품절' : '판매 중'],
  ]
  return (
    <ShopFrame current={p.categorySlug}>
      <nav className="crumbs" aria-label="경로">
        <a href={shopPath.list()}>{SHOP.name}</a>
        <span aria-hidden="true">/ </span>
        <a href={shopPath.list(p.categorySlug)}>{p.category}</a>
      </nav>
      <article className="shop-detail" data-code={p.code}>
        <div className="shop-detail__thumb" data-cat={p.categorySlug} aria-hidden="true">
          {p.category}
        </div>
        <div className="shop-detail__body">
          <h1 className="heading shop-detail__name">{p.name}</h1>
          <Price p={p} />
          {p.soldOut ? <p className="shop-badge">품절</p> : null}
          {p.description ? <p className="shop-detail__desc">{p.description}</p> : null}
          <table className="shop-spec">
            <caption className="sr-only">상품 정보</caption>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            <a className="nc-btn" href={shopPath.list(p.categorySlug)}>
              {p.category} 목록으로
            </a>
          </p>
        </div>
      </article>
    </ShopFrame>
  )
}

/** 검색 — 정적 사이트라 주소의 ?q=를 브라우저에서 읽는다. 서버가 그린 첫 화면은 빈 검색 */
export function ShopSearch() {
  const [q, setQ] = useState('')
  useEffect(() => setQ(new URLSearchParams(location.search).get('q') ?? ''), [])
  const found = searchProducts(PRODUCTS, q)
  return (
    <ShopFrame q={q}>
      <div className="shop-title">
        <h1 className="heading">{q.trim() ? `'${q.trim()}' 검색 결과` : '상품 검색'}</h1>
        <p className="muted">{q.trim() ? `상품 ${found.length}개` : '위 검색창에 상품 이름이나 분류를 적어 주세요.'}</p>
      </div>
      {found.length ? <Grid items={found} /> : q.trim() ? <p className="shop-empty">찾는 상품이 없습니다. 다른 말로 찾아 보세요.</p> : null}
    </ShopFrame>
  )
}
