/**
 * 크롤링 연습용 가상 쇼핑몰 화면 (2026-12-11, 유튜브 3편 실습 3) — 사이트 머리줄·푸터 대신 쇼핑몰 머리를 쓴다(사이트 메뉴에 넣지 않는다).
 * 수집하기 쉽게 상품 카드마다 같은 class와 data-code를 둔다. 목록·카테고리·쪽·상세는 서버가 HTML로 그려 두고,
 * 검색만 정적 사이트라 브라우저가 주소의 ?q=를 읽어 그린다.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { CATEGORIES, PRODUCTS, SHOP, paginate, reviewsOf, searchProducts, shopPath, won, type Product } from '../../content/practice/shop'

/** 별 다섯 개 — 빈 별 위에 채운 별을 점수만큼 잘라 겹친다 */
const STAR = '10,1.5 12.6,7 18.5,7.6 14,11.6 15.3,17.5 10,14.5 4.7,17.5 6,11.6 1.5,7.6 7.4,7'
const FiveStars = () => (
  <svg viewBox="0 0 100 20" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <polygon key={i} points={STAR} transform={`translate(${i * 20} 0)`} />
    ))}
  </svg>
)
function Stars({ value }: { value: number }) {
  return (
    <span className="stars" role="img" aria-label={`별점 5점 만점에 ${value}점`} style={{ '--pct': `${(value / 5) * 100}%` } as CSSProperties}>
      <span className="stars__bg">
        <FiveStars />
      </span>
      <span className="stars__fg">
        <FiveStars />
      </span>
    </span>
  )
}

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
          <a className="shop-partner-link" href={`${SHOP.base}/partner`}>
            파트너센터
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
          {`${SHOP.name}은 `}
          <a href="/">네이티브캠퍼스</a>가 수집 실습용으로 만든 가상 쇼핑몰입니다. 화면 구성은 바꾸지 않습니다.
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
          <span className="shop-price__off">{`${p.discount}%`}</span>
        </>
      ) : null}
    </p>
  )
}

function Card({ p }: { p: Product }) {
  return (
    <li className="shop-card" data-code={p.code}>
      <a className="shop-card__link" href={shopPath.product(p.slug)}>
        <span className="shop-card__thumb">
          <img src={p.image} alt={p.name} width={800} height={800} loading="lazy" decoding="async" />
          {p.soldOut ? <span className="shop-badge">품절</span> : null}
        </span>
        <span className="shop-card__cat">{p.category}</span>
        <span className="shop-card__name">{p.name}</span>
      </a>
      <Price p={p} />
      {p.rating !== undefined ? (
        <p className="shop-card__meta">
          <Stars value={p.rating} />
          <span className="shop-card__rating">{p.rating.toFixed(1)}</span>
          {p.reviews !== undefined ? <span className="shop-card__reviews">{`리뷰 ${p.reviews.toLocaleString('ko-KR')}`}</span> : null}
        </p>
      ) : null}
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
      {!cat && page === 1 ? (
        <section className="shop-banner" aria-label="기획전">
          <img src="/practice/banner.jpg" alt="밝은 주방과 거실 선반에 놓인 도마·유리 용기·디퓨저·수건" width={1800} height={600} decoding="async" />
          <div className="shop-banner__text">
            <p className="shop-banner__eyebrow">겨울 살림 준비</p>
            <p className="shop-banner__title">매일 쓰는 살림,
              <br />
              하나씩 바꿔 보세요
            </p>
            <p className="shop-banner__sub">{`주방부터 욕실·수납·청소까지 ${PRODUCTS.length}가지`}</p>
          </div>
        </section>
      ) : null}
      <div className="shop-title">
        <h1 className="heading">{cat ? cat.name : '전체 상품'}</h1>
        <p className="muted">
          {`상품 ${all.length}개${pages > 1 ? ` · ${page}/${pages}쪽` : ''}`}
        </p>
      </div>
      <Grid items={items} />
      <Pager category={cat?.slug} page={page} pages={pages} />
    </ShopFrame>
  )
}

/** 상품 상세 — 사진, 별점·리뷰 수, 가격, 상품 정보 표, 주문 버튼(연습용이라 눌리지 않음), 리뷰 목록 */
export function ShopProduct({ p, reviewPage = 1 }: { p: Product; reviewPage?: number }) {
  const reviews = reviewsOf(p.code)
  const shown = paginate(reviews, reviewPage, SHOP.reviewsPerPage)
  // 리뷰 쪽 링크(#reviews)로 들어오면 리뷰 자리로 바로 내려간다 — 부드러운 스크롤 설정 때문에 처음 열 때 브라우저가 건너뛰는 경우가 있다
  useEffect(() => {
    if (location.hash === '#reviews') document.getElementById('reviews')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
  }, [])
  const dist = [5, 4, 3, 2, 1].map((star) => ({ star, n: reviews.filter((r) => r.rating === star).length }))
  const rows: [string, string][] = [
    ['상품코드', p.code],
    ['카테고리', p.category],
    ['판매가', won(p.price)],
    ...(p.listPrice ? ([['정가', won(p.listPrice)], ['할인율', `${p.discount}%`]] as [string, string][]) : []),
    ['재고', p.soldOut ? '품절' : '판매 중'],
    ['배송', '주문 다음 날 출발'],
  ]
  return (
    <ShopFrame current={p.categorySlug}>
      <nav className="crumbs" aria-label="경로">
        <a href={shopPath.list()}>{SHOP.name}</a>
        <span aria-hidden="true">/ </span>
        <a href={shopPath.list(p.categorySlug)}>{p.category}</a>
      </nav>
      <article className="shop-detail" data-code={p.code}>
        <div className="shop-detail__media">
          <img src={p.image} alt={p.name} width={800} height={800} decoding="async" />
        </div>
        <div className="shop-detail__body">
          <p className="shop-detail__cat">
            <a href={shopPath.list(p.categorySlug)}>{p.category}</a>
          </p>
          <h1 className="heading shop-detail__name">{p.name}</h1>
          {p.rating !== undefined ? (
            <p className="shop-detail__score">
              <Stars value={p.rating} />
              <span className="shop-detail__rating">{p.rating.toFixed(1)}</span>
              <a href="#reviews">{`리뷰 ${reviews.length}개`}</a>
            </p>
          ) : null}
          <Price p={p} />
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
          <div className="shop-buy">
            <button className="nc-btn" type="button" disabled>
              장바구니
            </button>
            <button className="nc-btn nc-btn--primary" type="button" disabled>
              {p.soldOut ? '품절' : '바로 구매'}
            </button>
          </div>
          <p className="shop-buy__note muted">연습용 페이지라 주문할 수 없습니다.</p>
        </div>
      </article>
      {reviews.length ? (
        <section id="reviews" className="shop-reviews" aria-labelledby="reviews-title">
          <div className="shop-reviews__head">
            <h2 id="reviews-title" className="heading">
              {`리뷰 ${reviews.length}`}
            </h2>
            {p.rating !== undefined ? (
              <p className="shop-reviews__avg">
                <strong>{p.rating.toFixed(1)}</strong>
                <Stars value={p.rating} />
              </p>
            ) : null}
          </div>
          <ul className="shop-dist" aria-label="별점별 리뷰 수">
            {dist.map((d) => (
              <li key={d.star} className="shop-dist__row" data-star={d.star}>
                <span className="shop-dist__label">{`${d.star}점`}</span>
                <span className="shop-dist__bar" aria-hidden="true">
                  <span style={{ width: `${reviews.length ? (d.n / reviews.length) * 100 : 0}%` }} />
                </span>
                <span className="shop-dist__count">{d.n}</span>
              </li>
            ))}
          </ul>
          <ul className="shop-reviews__list">
            {shown.items.map((r, i) => (
              <li key={i} className="shop-review" data-rating={r.rating}>
                <div className="shop-review__head">
                  <Stars value={r.rating} />
                  <span className="shop-review__author">{r.author}</span>
                  <time className="shop-review__date" dateTime={r.date}>
                    {r.date}
                  </time>
                </div>
                <p className="shop-review__body">{r.body}</p>
              </li>
            ))}
          </ul>
          {shown.pages > 1 ? (
            <nav className="shop-pager" aria-label="리뷰 쪽 넘김">
              {reviewPage > 1 ? (
                <a className="shop-pager__step" href={shopPath.reviews(p.slug, reviewPage - 1)} rel="prev">
                  이전
                </a>
              ) : null}
              {Array.from({ length: shown.pages }, (_, i) => i + 1).map((n) =>
                n === reviewPage ? (
                  <span key={n} className="shop-pager__n" aria-current="page">
                    {n}
                  </span>
                ) : (
                  <a key={n} className="shop-pager__n" href={shopPath.reviews(p.slug, n)}>
                    {n}
                  </a>
                ),
              )}
              {reviewPage < shown.pages ? (
                <a className="shop-pager__step" href={shopPath.reviews(p.slug, reviewPage + 1)} rel="next">
                  다음
                </a>
              ) : null}
            </nav>
          ) : null}
        </section>
      ) : null}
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
