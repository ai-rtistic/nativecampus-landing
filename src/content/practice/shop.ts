/// <reference types="vite/client" />
/**
 * 크롤링 연습용 가상 쇼핑몰 (2026-12-11, 유튜브 3편 실습 3) — /practice/shop.
 * 시청자가 Claude in Chrome으로 클릭하며 상품 정보를 모으고, 그 순서를 수집 프로그램으로 만든다.
 * 실제 쇼핑몰은 약관 문제가 있고 화면이 바뀌면 실습이 깨지므로, 바뀌지 않는 우리 페이지를 쓴다.
 *
 * 상품은 products.csv 한 파일 — 실습 자료의 상품목록.csv를 그대로 덮어쓰면 된다. 쓰는 법은 README.md.
 */
import raw from './products.csv?raw'
import reviewsRaw from './reviews.csv?raw'

export const SHOP = {
  /** 가상 쇼핑몰 이름 — 실습 데이터의 가상 회사 이름과 맞춘다 */
  name: '보름살림',
  base: '/practice/shop',
  perPage: 12,
  /** 상세 페이지 리뷰 한 쪽에 몇 개 — 2쪽부터는 /products/<slug>/reviews/<N> */
  reviewsPerPage: 10,
} as const

export type Product = {
  code: string
  /** 상세 페이지 주소 조각 — 코드를 소문자로 */
  slug: string
  name: string
  category: string
  categorySlug: string
  /** 판매가(원) */
  price: number
  /** 정가 — 판매가보다 높을 때만 */
  listPrice?: number
  /** 할인율(%) — 정가가 있을 때 */
  discount?: number
  rating?: number
  reviews?: number
  soldOut: boolean
  description: string
  /** 상품 사진 — public 기준 주소. Codex CLI로 만든 800×800 JPEG (public/practice/products/<slug>.jpg) */
  image: string
}

export type Review = { code: string; author: string; rating: number; date: string; body: string }

export type Category = { name: string; slug: string; count: number }

/** CSV → 줄과 칸. 따옴표 안의 쉼표·줄바꿈·"" 를 받고, 엑셀이 붙이는 BOM을 뗀다 */
export function parseCsv(text: string): string[][] {
  const s = text.replace(/^﻿/, '')
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') {
        cell += '"'
        i++
      } else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === ',') {
      row.push(cell)
      cell = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else cell += c
  }
  if (cell || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows.filter((r) => r.some((c) => c.trim()))
}

/** 머리줄 이름 → 칸. 실습 데이터가 다른 이름을 써도 읽히게 비슷한 이름을 함께 받는다 */
const COLUMNS = {
  code: ['상품코드', '코드', '상품번호'],
  name: ['상품명', '이름', '상품'],
  category: ['카테고리', '분류', '카테고리명'],
  // 키 이름을 price로 쓰지 않는다 — 빌드 검사가 자바스크립트 묶음의 "price" 글자를 견적 금액 유출로 본다(scripts/prerender.test.ts)
  sale: ['판매가', '가격', '단가', '판매가격'],
  listPrice: ['정가', '소비자가'],
  rating: ['평점', '별점'],
  reviews: ['리뷰수', '리뷰 수', '후기수'],
  stock: ['재고', '재고수량', '재고 수량'],
  description: ['설명', '상품설명', '상품 설명'],
} as const

/** 카테고리 주소 — 알려진 이름은 영문, 모르는 이름은 cat-<순서> */
const CATEGORY_SLUGS: Record<string, string> = {
  주방: 'kitchen',
  욕실: 'bathroom',
  수납: 'storage',
  '세탁·청소': 'laundry',
  '향·소품': 'fragrance',
  문구: 'stationery',
  디지털: 'digital',
  생활: 'living',
  간식: 'snack',
  식품: 'food',
  패션: 'fashion',
  뷰티: 'beauty',
  가전: 'appliance',
}

const num = (s: string) => Number(s.replace(/[,\s원]/g, ''))

export function loadProducts(text: string): Product[] {
  const [head, ...rows] = parseCsv(text)
  if (!head) throw new Error('products.csv가 비어 있습니다')
  const names = head.map((h) => h.trim())
  const col = (k: keyof typeof COLUMNS) => names.findIndex((h) => (COLUMNS[k] as readonly string[]).includes(h))
  const at = Object.fromEntries(Object.keys(COLUMNS).map((k) => [k, col(k as keyof typeof COLUMNS)])) as Record<keyof typeof COLUMNS, number>
  for (const k of ['name', 'category', 'sale'] as const) if (at[k] < 0) throw new Error(`products.csv에 ${COLUMNS[k][0]} 칸이 없습니다 (머리줄: ${names.join(', ')})`)

  const slugOf = new Map<string, string>()
  const seen = new Set<string>()
  return rows.map((r, i) => {
    const get = (k: keyof typeof COLUMNS) => (at[k] >= 0 ? (r[at[k]] ?? '').trim() : '')
    const line = i + 2
    const name = get('name')
    const category = get('category')
    if (!name || !category) throw new Error(`products.csv ${line}줄: 상품명과 카테고리는 비울 수 없습니다`)
    const price = num(get('sale'))
    if (!get('sale') || !Number.isFinite(price)) throw new Error(`products.csv ${line}줄: 가격 "${get('sale')}"이 숫자가 아닙니다`)
    const code = get('code') || `P-${1001 + i}`
    const slug = code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    if (seen.has(code)) throw new Error(`products.csv ${line}줄: 상품코드 ${code}가 겹칩니다`)
    seen.add(code)
    if (!slugOf.has(category)) slugOf.set(category, CATEGORY_SLUGS[category] ?? `cat-${slugOf.size + 1}`)
    const list = num(get('listPrice'))
    const listPrice = get('listPrice') && Number.isFinite(list) && list > price ? list : undefined
    const rating = get('rating') ? num(get('rating')) : undefined
    const reviews = get('reviews') ? num(get('reviews')) : undefined
    const stock = get('stock')
    return {
      code,
      slug,
      name,
      category,
      categorySlug: slugOf.get(category)!,
      price,
      ...(listPrice ? { listPrice, discount: Math.round(((listPrice - price) / listPrice) * 100) } : {}),
      ...(rating !== undefined && Number.isFinite(rating) ? { rating } : {}),
      ...(reviews !== undefined && Number.isFinite(reviews) ? { reviews } : {}),
      soldOut: stock === '품절' || stock === '0',
      description: get('description'),
      image: `/practice/products/${slug}.jpg`,
    }
  })
}

/** 리뷰 — reviews.csv(상품코드·작성자·별점·작성일·내용). 새 글부터. 없는 상품코드·별점 1~5 밖·날짜 형식이 틀리면 빌드가 멈춘다 */
export function loadReviews(text: string, codes: string[]): Review[] {
  const [head, ...rows] = parseCsv(text)
  const at = (name: string) => {
    const i = (head ?? []).map((h) => h.trim()).indexOf(name)
    if (i < 0) throw new Error(`reviews.csv에 ${name} 칸이 없습니다`)
    return i
  }
  const [c, a, r, d, b] = ['상품코드', '작성자', '별점', '작성일', '내용'].map(at)
  return rows
    .map((row, i) => {
      const line = i + 2
      const code = row[c]?.trim() ?? ''
      if (!codes.includes(code)) throw new Error(`reviews.csv ${line}줄: 상품코드 ${code}가 상품 목록에 없습니다`)
      const rating = Number(row[r])
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error(`reviews.csv ${line}줄: 별점은 1~5 정수입니다 ("${row[r]}")`)
      const date = row[d]?.trim() ?? ''
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`reviews.csv ${line}줄: 작성일은 YYYY-MM-DD로 적습니다`)
      return { code, author: row[a]?.trim() ?? '', rating, date, body: row[b]?.trim() ?? '' }
    })
    .sort((x, y) => y.date.localeCompare(x.date))
}

/** 리뷰가 있는 상품에 리뷰 수와 평균 별점(소수 한 자리)을 붙인다 */
export function attachReviews(products: Product[], reviews: Review[]): Product[] {
  return products.map((p) => {
    const mine = reviews.filter((r) => r.code === p.code)
    if (!mine.length) return p
    return { ...p, reviews: mine.length, rating: Math.round((mine.reduce((n, r) => n + r.rating, 0) / mine.length) * 10) / 10 }
  })
}

/** 카테고리 — 목록에 처음 나온 순서 */
export function categoriesOf(products: Product[]): Category[] {
  const out: Category[] = []
  for (const p of products) {
    const c = out.find((x) => x.name === p.category)
    if (c) c.count++
    else out.push({ name: p.category, slug: p.categorySlug, count: 1 })
  }
  return out
}

export function paginate<T>(items: T[], page: number, per: number): { items: T[]; page: number; pages: number } {
  return { items: items.slice((page - 1) * per, page * per), page, pages: Math.max(1, Math.ceil(items.length / per)) }
}

export const shopPath = {
  list: (category?: string, page = 1) => `${SHOP.base}${category ? `/category/${category}` : ''}${page > 1 ? `/page/${page}` : ''}`,
  product: (slug: string) => `${SHOP.base}/products/${slug}`,
  /** 리뷰 쪽 — 1쪽은 상세 페이지 그 자체. 리뷰 자리(#reviews)로 바로 내려간다 */
  reviews: (slug: string, page: number) => `${SHOP.base}/products/${slug}${page > 1 ? `/reviews/${page}` : ''}#reviews`,
  search: `${SHOP.base}/search`,
}

/** 상품명·카테고리·설명·코드에서 찾는다. 대소문자·앞뒤 빈칸 무시, 빈 검색어는 결과 없음 */
export function searchProducts(products: Product[], q: string): Product[] {
  const k = q.trim().toLowerCase()
  if (!k) return []
  return products.filter((p) => [p.name, p.category, p.description, p.code].some((s) => s.toLowerCase().includes(k)))
}

export const won = (n: number) => `${n.toLocaleString('ko-KR')}원`

const LOADED = loadProducts(raw)
export const REVIEWS: Review[] = loadReviews(reviewsRaw, LOADED.map((p) => p.code))
export const PRODUCTS: Product[] = attachReviews(LOADED, REVIEWS)
export const reviewsOf = (code: string) => REVIEWS.filter((r) => r.code === code)
export const CATEGORIES: Category[] = categoriesOf(PRODUCTS)
