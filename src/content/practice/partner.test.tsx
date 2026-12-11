/**
 * 보름살림 파트너센터 발주 등록 (2026-12-11, 유튜브 3편 실습 3 '입력 자동화') — /practice/shop/partner.
 * 엑셀(발주입력목록.xlsx)을 보고 업무 화면에 옮겨 치는 일을 프로그램이 대신하는 실습. 입력은 브라우저 localStorage에만 둔다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { findRoute, ROUTES } from '../../routes'
import { robotsTxt } from '../../entry-server'
import { FIELDS, PARTNER_PATH, STORAGE_KEY, WAREHOUSES, loadOrders, makeOrder, nextOrderNo, productsIn, saveOrders, validateOrder, type OrderInput } from './partner'
import { CATEGORIES, PRODUCTS, shopPath } from './shop'

const ok: OrderInput = { category: '주방', product: 'BR-001', quantity: '12', date: '2026-12-20', warehouse: '김포 물류센터', urgent: false, memo: '' }

describe('입력 검사', () => {
  it('맞는 입력은 오류가 없다', () => {
    expect(validateOrder(ok)).toEqual({})
  })
  it('수량은 1~999 정수만 — 0, 1000, 소수, 글자는 오류', () => {
    for (const q of ['0', '1000', '2.5', '열', '', '-3']) expect(validateOrder({ ...ok, quantity: q }).quantity, q).toBe('수량은 1~999 사이 숫자로 적어 주세요.')
    for (const q of ['1', '999', ' 7 ']) expect(validateOrder({ ...ok, quantity: q }).quantity, q).toBeUndefined()
  })
  it('분류·상품·날짜·창고를 고르지 않으면 오류', () => {
    const e = validateOrder({ category: '', product: '', quantity: '1', date: '', warehouse: '', urgent: false, memo: '' })
    expect(e).toMatchObject({ category: '분류를 골라 주세요.', product: '상품을 골라 주세요.', date: '입고 희망일을 골라 주세요.', warehouse: '창고를 골라 주세요.' })
  })
  it('고른 분류에 없는 상품, 없는 날짜, 목록에 없는 창고는 오류', () => {
    expect(validateOrder({ ...ok, product: 'BR-006' }).product).toBe('고른 분류에 없는 상품입니다.')
    expect(validateOrder({ ...ok, date: '2026-02-30' }).date).toBe('입고 희망일을 골라 주세요.')
    expect(validateOrder({ ...ok, warehouse: '부산 물류센터' }).warehouse).toBe('창고를 골라 주세요.')
  })
  it('메모는 100자까지', () => {
    expect(validateOrder({ ...ok, memo: '가'.repeat(100) }).memo).toBeUndefined()
    expect(validateOrder({ ...ok, memo: '가'.repeat(101) }).memo).toBe('메모는 100자까지 적을 수 있습니다.')
  })
})

describe('발주', () => {
  it('분류를 고르면 그 분류의 상품만', () => {
    const kitchen = productsIn('주방')
    expect(kitchen.length).toBeGreaterThan(0)
    expect(kitchen.every((p) => p.category === '주방')).toBe(true)
    expect(productsIn('')).toEqual([])
  })
  it('발주번호는 PO-0001부터 하나씩', () => {
    expect(nextOrderNo([])).toBe('PO-0001')
    const a = makeOrder(ok, [], '2026-12-11T10:00:00')
    expect(a).toMatchObject({ no: 'PO-0001', code: 'BR-001', name: PRODUCTS.find((p) => p.code === 'BR-001')!.name, quantity: 12, warehouse: '김포 물류센터', urgent: false })
    expect(nextOrderNo([a])).toBe('PO-0002')
  })
  it('브라우저 저장소에 넣고 다시 읽는다. 깨진 값은 빈 목록', () => {
    const mem = new Map<string, string>()
    const storage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) }
    const a = makeOrder(ok, [], '2026-12-11T10:00:00')
    saveOrders(storage, [a])
    expect(mem.has(STORAGE_KEY)).toBe(true)
    expect(loadOrders(storage)).toEqual([a])
    mem.set(STORAGE_KEY, '{깨짐')
    expect(loadOrders(storage)).toEqual([])
  })
})

describe('페이지', () => {
  const html = () => renderToString(findRoute(PARTNER_PATH)!.render())

  it('주소가 있고 noindex, 검색용 목록 밖, robots.txt로 막지 않는다', () => {
    const r = findRoute(PARTNER_PATH)!
    expect(PARTNER_PATH).toBe('/practice/shop/partner')
    expect(r.noindex).toBe(true)
    expect(ROUTES.some((x) => x.path === PARTNER_PATH)).toBe(false)
    expect(robotsTxt()).not.toContain('/practice')
  })
  it('맨 위에 입력 자동화 연습용 안내, 개인정보·로그인 칸 없음', () => {
    const h = html()
    expect(h).toContain('입력 자동화 연습용 가상 화면입니다')
    expect(h).not.toMatch(/type="password"|name="(phone|tel|email|name|user|password)"/)
  })
  it('칸마다 고정된 id·name과 label', () => {
    const h = html()
    for (const f of FIELDS) {
      expect(h, f.id).toContain(`id="${f.id}"`)
      expect(h, f.id).toContain(`name="${f.name}"`)
      if (f.kind !== 'radio') expect(h, f.id).toContain(`for="${f.id}"`)
    }
    for (const w of WAREHOUSES) expect(h).toContain(`value="${w}"`)
    for (const c of CATEGORIES) expect(h).toContain(`<option value="${c.name}">${c.name}</option>`)
    expect(h).toContain('id="po-submit"')
    expect(h).toContain('id="po-clear"')
    expect(h).toContain('id="po-history"')
  })
  it('쇼핑몰 화면에서 파트너센터로 가는 링크', () => {
    expect(renderToString(findRoute(shopPath.list())!.render())).toContain(`href="${PARTNER_PATH}"`)
  })
})
