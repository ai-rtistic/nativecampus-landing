/**
 * 크롤링 연습용 가상 쇼핑몰 (2026-12-11, 유튜브 3편 실습 3) — /practice/shop.
 * 상품은 products.csv(실습 자료의 상품목록.csv와 같은 것) 한 파일. 모든 화면을 서버에서 HTML로 그려 두어 수집이 쉽고,
 * 검색에는 내보내지 않는다(noindex, sitemap 밖). robots.txt로 막지는 않는다 — 수집 실습이 되어야 하므로.
 */
import { existsSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { findRoute, ROUTES, UNLISTED } from '../../routes'
import { robotsTxt } from '../../entry-server'
import { CATEGORIES, PRODUCTS, REVIEWS, SHOP, attachReviews, reviewsOf, categoriesOf, loadProducts, loadReviews, paginate, parseCsv, searchProducts, shopPath } from './shop'

const CSV = '상품코드,상품명,카테고리,판매가,정가,평점,리뷰수,재고,설명\nA-1,"노트, 줄 없는",문구,"3,900",4500,4.5,12,30,얇은 노트\nA-2,머그,주방,9900,,,,품절,'

describe('CSV 읽기', () => {
  it('따옴표 안의 쉼표와 줄 끝 빈칸을 그대로 읽는다', () => {
    expect(parseCsv('a,"b, c",d\r\n1,,"x ""y"""\n')).toEqual([
      ['a', 'b, c', 'd'],
      ['1', '', 'x "y"'],
    ])
  })
  it('엑셀이 붙이는 BOM을 뗀다', () => {
    expect(parseCsv('﻿상품명\n가')[0]).toEqual(['상품명'])
  })
  it('머리줄 이름으로 칸을 찾는다 — 가격의 쉼표, 빈 정가, 품절', () => {
    const [a, b] = loadProducts(CSV)
    expect(a).toMatchObject({ code: 'A-1', slug: 'a-1', name: '노트, 줄 없는', category: '문구', price: 3900, listPrice: 4500, discount: 13, rating: 4.5, reviews: 12, soldOut: false, description: '얇은 노트' })
    expect(b).toMatchObject({ code: 'A-2', name: '머그', price: 9900, soldOut: true })
    expect(b.listPrice).toBeUndefined()
    expect(b.discount).toBeUndefined()
  })
  it('가격 칸 이름이 가격·단가여도 읽는다', () => {
    expect(loadProducts('상품명,카테고리,단가\n가,문구,1000')[0].price).toBe(1000)
  })
  it('상품코드가 없으면 순서대로 만든다', () => {
    expect(loadProducts('상품명,카테고리,가격\n가,문구,1000\n나,문구,2000').map((p) => p.code)).toEqual(['P-1001', 'P-1002'])
  })
  it('꼭 있어야 할 칸이 없거나 가격이 숫자가 아니면 빌드가 멈춘다', () => {
    expect(() => loadProducts('상품명,가격\n가,1000')).toThrow(/카테고리/)
    expect(() => loadProducts('상품명,카테고리,가격\n가,문구,천원')).toThrow(/가격/)
  })
  it('상품코드가 겹치면 빌드가 멈춘다 — 상세 페이지 주소가 겹친다', () => {
    expect(() => loadProducts('상품코드,상품명,카테고리,가격\nX,가,문구,1\nX,나,문구,2')).toThrow(/X/)
  })
})

describe('분류·쪽·검색', () => {
  it('카테고리는 처음 나온 순서, 알려진 이름은 영문 주소, 모르는 이름은 cat-N', () => {
    const ps = loadProducts('상품명,카테고리,가격\n가,주방,1\n나,문구,1\n다,주방,1\n라,여행,1')
    expect(categoriesOf(ps)).toEqual([
      { name: '주방', slug: 'kitchen', count: 2 },
      { name: '문구', slug: 'stationery', count: 1 },
      { name: '여행', slug: 'cat-3', count: 1 },
    ])
  })
  it('한 쪽에 정해진 수만큼, 쪽 수는 올림', () => {
    const xs = Array.from({ length: 25 }, (_, i) => i)
    expect(paginate(xs, 1, 12)).toEqual({ items: xs.slice(0, 12), page: 1, pages: 3 })
    expect(paginate(xs, 3, 12).items).toEqual([24])
    expect(paginate([], 1, 12).pages).toBe(1)
  })
  it('주소 규칙', () => {
    expect(shopPath.list()).toBe('/practice/shop')
    expect(shopPath.list(undefined, 2)).toBe('/practice/shop/page/2')
    expect(shopPath.list('kitchen')).toBe('/practice/shop/category/kitchen')
    expect(shopPath.list('kitchen', 2)).toBe('/practice/shop/category/kitchen/page/2')
    expect(shopPath.product('a-1')).toBe('/practice/shop/products/a-1')
  })
  it('검색은 상품명·카테고리·설명·코드에서, 대소문자와 앞뒤 빈칸 무시. 빈 검색어는 결과 없음', () => {
    const ps = loadProducts(CSV)
    expect(searchProducts(ps, ' 노트 ').map((p) => p.code)).toEqual(['A-1'])
    expect(searchProducts(ps, '주방').map((p) => p.code)).toEqual(['A-2'])
    expect(searchProducts(ps, 'a-2').map((p) => p.code)).toEqual(['A-2'])
    expect(searchProducts(ps, '  ')).toEqual([])
  })
})

describe('리뷰', () => {
  const R = '상품코드,작성자,별점,작성일,내용\nA-1,min**,5,2026-11-01,좋아요\nA-1,j***e,4,2026-11-20,"쓸 만해요, 다만 커요"'
  it('리뷰 파일을 읽어 새 글부터', () => {
    expect(loadReviews(R, ['A-1']).map((r) => r.author)).toEqual(['j***e', 'min**'])
    expect(loadReviews(R, ['A-1'])[0]).toMatchObject({ code: 'A-1', rating: 4, date: '2026-11-20', body: '쓸 만해요, 다만 커요' })
  })
  it('없는 상품코드나 1~5 밖의 별점이면 빌드가 멈춘다', () => {
    expect(() => loadReviews(R, ['B-1'])).toThrow(/A-1/)
    expect(() => loadReviews('상품코드,작성자,별점,작성일,내용\nA-1,a,6,2026-11-01,x', ['A-1'])).toThrow(/별점/)
  })
  it('평균 별점은 소수 둘째 자리에서 반올림 — 4.35는 4.4 (소수 계산 오차로 4.3이 되지 않게)', () => {
    const rows = Array.from({ length: 20 }, (_, i) => `A-1,u${i}**,${i < 7 ? 5 : 4},2026-11-01,x${i}`).join('\n')
    const [a] = attachReviews(loadProducts(CSV), loadReviews(`상품코드,작성자,별점,작성일,내용\n${rows}`, ['A-1']))
    expect(a.rating).toBe(4.4)
  })
  it('상품에 리뷰 수와 평균 별점(소수 한 자리)이 붙는다', () => {
    const [a, b] = attachReviews(loadProducts(CSV), loadReviews(R, ['A-1']))
    expect(a).toMatchObject({ rating: 4.5, reviews: 2 })
    expect(b.reviews).toBeUndefined()
  })
})

describe('지금 상품 목록', () => {
  it('쇼핑몰 이름은 실습 데이터의 가상 회사 이름', () => {
    expect(SHOP.name).toBe('보름살림')
  })
  it('상품마다 사진이 public에 있다', () => {
    for (const p of PRODUCTS) expect(existsSync(`public${p.image}`), p.image).toBe(true)
  })
  it('상품마다 리뷰가 하나 이상', () => {
    for (const p of PRODUCTS) expect(REVIEWS.some((r) => r.code === p.code), p.code).toBe(true)
  })
  it('쪽 넘김 실습이 되게 전체 목록이 2~3쪽', () => {
    const { pages } = paginate(PRODUCTS, 1, SHOP.perPage)
    expect(pages).toBeGreaterThanOrEqual(2)
    expect(pages).toBeLessThanOrEqual(3)
  })
  it('카테고리 탭이 셋 이상', () => {
    expect(CATEGORIES.length).toBeGreaterThanOrEqual(3)
  })
})

describe('페이지', () => {
  const html = (path: string) => renderToString(findRoute(path)!.render())

  it('목록·쪽·카테고리·상품·검색 주소가 모두 있다', () => {
    const { pages } = paginate(PRODUCTS, 1, SHOP.perPage)
    expect(findRoute('/practice/shop')).toBeDefined()
    for (let n = 2; n <= pages; n++) expect(findRoute(`/practice/shop/page/${n}`), `page ${n}`).toBeDefined()
    expect(findRoute(`/practice/shop/page/${pages + 1}`)).toBeUndefined()
    for (const c of CATEGORIES) expect(findRoute(shopPath.list(c.slug)), c.name).toBeDefined()
    for (const p of PRODUCTS) expect(findRoute(shopPath.product(p.slug)), p.code).toBeDefined()
    expect(findRoute('/practice/shop/search')).toBeDefined()
  })
  it('모두 noindex이고 검색용 목록(sitemap·rss·llms.txt의 재료) 밖', () => {
    const shop = UNLISTED.filter((r) => r.path.startsWith('/practice/'))
    expect(shop.length).toBeGreaterThan(PRODUCTS.length)
    for (const r of shop) expect(r.noindex, r.path).toBe(true)
    expect(ROUTES.some((r) => r.path.startsWith('/practice'))).toBe(false)
  })
  it('robots.txt로 막지 않는다 — 수집 실습 대상', () => {
    expect(robotsTxt()).not.toContain('/practice')
  })
  it('맨 위에 연습용 안내, 검색창, 카테고리 탭, 상품 카드, 다음 쪽', () => {
    const h = html('/practice/shop')
    expect(h).toContain('크롤링 연습용 가상 쇼핑몰입니다')
    expect(h).toMatch(/<form[^>]*action="\/practice\/shop\/search"[^>]*method="get"/)
    expect(h).toMatch(/<input[^>]*name="q"/)
    for (const c of CATEGORIES) expect(h).toContain(`href="${shopPath.list(c.slug)}"`)
    expect(h.match(/class="shop-card"/g)?.length).toBe(SHOP.perPage)
    expect(h).toContain('href="/practice/shop/page/2"')
    expect(h).toContain(PRODUCTS[0].name.replace(/&/g, '&amp;'))
  })
  it('상세 페이지 — 이름·코드·가격·카테고리', () => {
    const p = PRODUCTS[0]
    const h = html(shopPath.product(p.slug))
    expect(h).toContain('크롤링 연습용 가상 쇼핑몰입니다')
    expect(h).toContain(p.code)
    expect(h).toContain(p.price.toLocaleString('ko-KR'))
    expect(h).toContain(`href="${shopPath.list(p.categorySlug)}"`)
    expect(h.match(/<h1[\s>]/g)?.length).toBe(1)
    expect(h).toContain(`src="${p.image}"`)
  })
  it('상세 페이지에 리뷰 — 최신 10개, 작성자·날짜와 전체 리뷰 수', () => {
    const p = PRODUCTS[0]
    const mine = reviewsOf(p.code)
    const h = html(shopPath.product(p.slug))
    const first = mine.slice(0, SHOP.reviewsPerPage)
    expect(h.match(/class="shop-review"/g)?.length).toBe(first.length)
    for (const r of first) expect(h).toContain(r.date)
    expect(h).toContain(`리뷰 ${mine.length}`)
  })
  it('리뷰 쪽 주소 규칙 — 1쪽은 상세 페이지, 2쪽부터 /reviews/N', () => {
    expect(shopPath.reviews('br-001', 1)).toBe('/practice/shop/products/br-001#reviews')
    expect(shopPath.reviews('br-001', 2)).toBe('/practice/shop/products/br-001/reviews/2#reviews')
  })
  it('리뷰가 한 쪽을 넘는 상품은 리뷰 쪽마다 주소가 있고, 마지막 쪽에 남은 리뷰', () => {
    const many = PRODUCTS.filter((p) => reviewsOf(p.code).length > SHOP.reviewsPerPage)
    expect(many.length).toBeGreaterThan(10)
    for (const p of many) {
      const n = reviewsOf(p.code).length
      const pages = Math.ceil(n / SHOP.reviewsPerPage)
      for (let k = 2; k <= pages; k++) expect(findRoute(`/practice/shop/products/${p.slug}/reviews/${k}`), `${p.code} ${k}`).toBeDefined()
      expect(findRoute(`/practice/shop/products/${p.slug}/reviews/${pages + 1}`)).toBeUndefined()
      const last = html(`/practice/shop/products/${p.slug}/reviews/${pages}`)
      expect(last.match(/class="shop-review"/g)?.length).toBe(n - (pages - 1) * SHOP.reviewsPerPage)
      expect(last).toContain(`href="${shopPath.reviews(p.slug, pages - 1)}"`)
    }
  })
  it('별점별 리뷰 수 막대 — 다섯 줄의 합이 전체 리뷰 수', () => {
    const p = PRODUCTS[0]
    const h = html(shopPath.product(p.slug))
    const counts = [...h.matchAll(/class="shop-dist__count">(\d+)</g)].map((m) => Number(m[1]))
    expect(counts).toHaveLength(5)
    expect(counts.reduce((a, b) => a + b, 0)).toBe(reviewsOf(p.code).length)
  })
  it('목록 카드에 사진과 리뷰 수', () => {
    const h = html('/practice/shop')
    expect(h).toMatch(/<img[^>]*src="\/practice\/products\/[a-z0-9-]+\.jpg"[^>]*alt="[^"]+"/)
    expect(h).toContain('shop-card__reviews')
  })
  it('사이트 메뉴에 들어가지 않는다', () => {
    expect(html('/')).not.toContain('/practice')
  })
})
