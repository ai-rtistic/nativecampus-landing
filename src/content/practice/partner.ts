/**
 * 보름살림 파트너센터 발주 등록 (2026-12-11, 유튜브 3편 실습 3 '입력 자동화') — /practice/shop/partner.
 * 직장인이 가장 많이 하는 '엑셀을 보고 업무 시스템에 옮겨 치기'를 프로그램이 대신하는 실습의 대상 화면.
 * 입력은 서버로 보내지 않고 브라우저 localStorage에만 둔다. 개인정보·로그인 칸은 두지 않는다.
 * 칸의 id·name·허용 값은 유튜브 실습 엑셀(발주입력목록.xlsx)과 맞춘다 — 바꾸면 영상 속 프로그램이 깨진다.
 */
import { PRODUCTS, SHOP, type Product } from './shop'

export const PARTNER_PATH = `${SHOP.base}/partner`
export const STORAGE_KEY = 'borum-partner-orders'
export const WAREHOUSES = ['김포 물류센터', '이천 물류센터', '양산 물류센터'] as const
export const MEMO_MAX = 100

export type OrderInput = { category: string; product: string; quantity: string; date: string; warehouse: string; urgent: boolean; memo: string }

export type Order = {
  no: string
  /** 등록 시각 YYYY-MM-DDTHH:mm:ss (브라우저 시각) */
  at: string
  category: string
  code: string
  name: string
  quantity: number
  date: string
  warehouse: string
  urgent: boolean
  memo: string
}

/** 폼 칸 — README와 자동화 프로그램이 이 id·name을 쓴다 */
export const FIELDS = [
  { key: 'category', id: 'po-category', name: 'category', label: '분류', kind: 'select' },
  { key: 'product', id: 'po-product', name: 'product', label: '상품', kind: 'select' },
  { key: 'quantity', id: 'po-quantity', name: 'quantity', label: '수량', kind: 'number' },
  { key: 'date', id: 'po-date', name: 'date', label: '입고 희망일', kind: 'date' },
  { key: 'warehouse', id: 'po-warehouse', name: 'warehouse', label: '창고', kind: 'radio' },
  { key: 'urgent', id: 'po-urgent', name: 'urgent', label: '긴급', kind: 'checkbox' },
  { key: 'memo', id: 'po-memo', name: 'memo', label: '메모', kind: 'textarea' },
] as const

export const productsIn = (category: string): Product[] => (category ? PRODUCTS.filter((p) => p.category === category) : [])

const isDate = (s: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const d = new Date(`${s}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s
}

export type OrderErrors = Partial<Record<keyof OrderInput, string>>

export function validateOrder(o: OrderInput): OrderErrors {
  const e: OrderErrors = {}
  if (!PRODUCTS.some((p) => p.category === o.category)) e.category = '분류를 골라 주세요.'
  if (!o.product) e.product = '상품을 골라 주세요.'
  else if (!productsIn(o.category).some((p) => p.code === o.product)) e.product = '고른 분류에 없는 상품입니다.'
  const q = o.quantity.trim()
  if (!/^\d+$/.test(q) || Number(q) < 1 || Number(q) > 999) e.quantity = '수량은 1~999 사이 숫자로 적어 주세요.'
  if (!isDate(o.date)) e.date = '입고 희망일을 골라 주세요.'
  if (!(WAREHOUSES as readonly string[]).includes(o.warehouse)) e.warehouse = '창고를 골라 주세요.'
  if (o.memo.length > MEMO_MAX) e.memo = `메모는 ${MEMO_MAX}자까지 적을 수 있습니다.`
  return e
}

export const nextOrderNo = (orders: Order[]) => `PO-${String(orders.reduce((n, o) => Math.max(n, Number(o.no.slice(3)) || 0), 0) + 1).padStart(4, '0')}`

export function makeOrder(o: OrderInput, orders: Order[], at: string): Order {
  const p = PRODUCTS.find((x) => x.code === o.product)!
  return { no: nextOrderNo(orders), at, category: o.category, code: p.code, name: p.name, quantity: Number(o.quantity.trim()), date: o.date, warehouse: o.warehouse, urgent: o.urgent, memo: o.memo.trim() }
}

type Store = { getItem(k: string): string | null; setItem(k: string, v: string): void }

export function loadOrders(s: Store): Order[] {
  try {
    const v = JSON.parse(s.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export const saveOrders = (s: Store, orders: Order[]) => s.setItem(STORAGE_KEY, JSON.stringify(orders))
