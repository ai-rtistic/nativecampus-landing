/**
 * 보름살림 파트너센터 발주 등록 화면 (2026-12-11, 유튜브 3편 실습 3 '입력 자동화').
 * 확인 창·완료 안내는 브라우저 기본 alert/confirm이 아니라 페이지 안의 창이다 — 기본 창은 Claude in Chrome 확장의 조작을 막는다.
 * 등록 내역은 이 브라우저(localStorage)에만 쌓인다.
 */
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CATEGORIES, SHOP, shopPath } from '../../content/practice/shop'
import { MEMO_MAX, WAREHOUSES, loadOrders, makeOrder, productsIn, saveOrders, validateOrder, type Order, type OrderErrors, type OrderInput } from '../../content/practice/partner'

const EMPTY: OrderInput = { category: '', product: '', quantity: '', date: '', warehouse: '', urgent: false, memo: '' }

/** 지금 시각 YYYY-MM-DDTHH:mm:ss (이 컴퓨터 시간대) */
const nowLocal = () => {
  const d = new Date()
  const z = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`
}

function Err({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} className="po-error" role="alert">
      {text}
    </p>
  ) : null
}

export function Partner() {
  const [form, setForm] = useState<OrderInput>(EMPTY)
  const [errors, setErrors] = useState<OrderErrors>({})
  const [orders, setOrders] = useState<Order[]>([])
  const [ask, setAsk] = useState<'submit' | 'clear' | null>(null)
  const [toast, setToast] = useState('')
  const okRef = useRef<HTMLButtonElement>(null)
  const firstRef = useRef<HTMLSelectElement>(null)

  useEffect(() => setOrders(loadOrders(localStorage)), [])
  useEffect(() => {
    if (ask) okRef.current?.focus()
  }, [ask])

  const set = <K extends keyof OrderInput>(k: K, v: OrderInput[K]) => setForm((f) => ({ ...f, [k]: v, ...(k === 'category' ? { product: '' } : {}) }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setToast('')
    const errs = validateOrder(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setAsk('submit')
  }

  const confirm = () => {
    if (ask === 'submit') {
      const o = makeOrder(form, orders, nowLocal())
      const next = [...orders, o]
      saveOrders(localStorage, next)
      setOrders(next)
      setForm(EMPTY)
      setToast(`등록했습니다. 발주번호 ${o.no}`)
      setAsk(null)
      firstRef.current?.focus()
    } else if (ask === 'clear') {
      saveOrders(localStorage, [])
      setOrders([])
      setToast('등록 내역을 비웠습니다.')
      setAsk(null)
    }
  }

  const items = productsIn(form.category)
  const described = (k: keyof OrderInput) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `po-${k}-error` } : {})

  return (
    <div className="shop po">
      <a className="skip-link" href="#main">
        본문 바로가기
      </a>
      <p className="shop-notice" role="note">
        <strong>입력 자동화 연습용 가상 화면입니다.</strong> 입력한 내용은 이 브라우저에만 저장되고 어디로도 보내지 않습니다. 네이티브캠퍼스 유튜브 실습에 씁니다.
      </p>
      <header className="shop-head">
        <div className="wrap shop-head__in">
          <a className="shop-logo" href={shopPath.list()}>
            {SHOP.name}
          </a>
          <span className="po-badge">파트너센터</span>
          <a className="po-back" href={shopPath.list()}>
            쇼핑몰로 가기
          </a>
        </div>
      </header>
      <main id="main" className="wrap shop-main po-main">
        <div className="shop-title">
          <h1 className="heading">발주 등록</h1>
          <p className="muted">입고할 상품과 수량을 적고 등록합니다. 별표(*) 칸은 꼭 적어야 합니다.</p>
        </div>

        <form id="po-form" className="po-form" onSubmit={onSubmit} noValidate>
          <div className="po-field">
            <label htmlFor="po-category">분류 *</label>
            <select id="po-category" name="category" ref={firstRef} value={form.category} onChange={(e) => set('category', e.target.value)} {...described('category')}>
              <option value="">분류 선택</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <Err id="po-category-error" text={errors.category} />
          </div>

          <div className="po-field">
            <label htmlFor="po-product">상품 *</label>
            <select id="po-product" name="product" value={form.product} onChange={(e) => set('product', e.target.value)} disabled={!form.category} {...described('product')}>
              <option value="">{form.category ? '상품 선택' : '분류를 먼저 고르세요'}</option>
              {items.map((p) => (
                <option key={p.code} value={p.code}>
                  {`${p.name} (${p.code})`}
                </option>
              ))}
            </select>
            <Err id="po-product-error" text={errors.product} />
          </div>

          <div className="po-field">
            <label htmlFor="po-quantity">수량 *</label>
            <input id="po-quantity" name="quantity" type="number" inputMode="numeric" min={1} max={999} step={1} placeholder="1~999" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} {...described('quantity')} />
            <Err id="po-quantity-error" text={errors.quantity} />
          </div>

          <div className="po-field">
            <label htmlFor="po-date">입고 희망일 *</label>
            <input id="po-date" name="date" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} {...described('date')} />
            <Err id="po-date-error" text={errors.date} />
          </div>

          <fieldset id="po-warehouse" className="po-field po-radios" {...described('warehouse')}>
            <legend>창고 *</legend>
            {WAREHOUSES.map((w, i) => (
              <label key={w} className="po-radio" htmlFor={`po-warehouse-${i + 1}`}>
                <input id={`po-warehouse-${i + 1}`} type="radio" name="warehouse" value={w} checked={form.warehouse === w} onChange={() => set('warehouse', w)} />
                {w}
              </label>
            ))}
            <Err id="po-warehouse-error" text={errors.warehouse} />
          </fieldset>

          <div className="po-field po-check">
            <input id="po-urgent" name="urgent" type="checkbox" checked={form.urgent} onChange={(e) => set('urgent', e.target.checked)} />
            <label htmlFor="po-urgent">긴급 (입고를 서둘러야 하는 발주)</label>
          </div>

          <div className="po-field po-field--wide">
            <label htmlFor="po-memo">{`메모 (${MEMO_MAX}자까지)`}</label>
            <textarea id="po-memo" name="memo" rows={3} value={form.memo} onChange={(e) => set('memo', e.target.value)} {...described('memo')} />
            <Err id="po-memo-error" text={errors.memo} />
          </div>

          <div className="po-actions">
            <button id="po-submit" className="nc-btn nc-btn--primary" type="submit">
              등록
            </button>
          </div>
        </form>

        {toast ? (
          <p id="po-toast" className="po-toast" role="status">
            {toast}
          </p>
        ) : null}

        <section className="po-history" aria-labelledby="po-history-title">
          <div className="po-history__head">
            <h2 id="po-history-title" className="heading">
              {`등록 내역 ${orders.length}건`}
            </h2>
            <button id="po-clear" className="nc-btn" type="button" onClick={() => setAsk('clear')} disabled={!orders.length}>
              내역 비우기
            </button>
          </div>
          <div className="post__table po-table">
            <table id="po-history">
              <thead>
                <tr>
                  {['발주번호', '등록 시각', '분류', '상품코드', '상품명', '수량', '입고 희망일', '창고', '긴급', '메모'].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.length ? (
                  orders.map((o) => (
                    <tr key={o.no} data-no={o.no}>
                      <td>{o.no}</td>
                      <td>{o.at.replace('T', ' ')}</td>
                      <td>{o.category}</td>
                      <td>{o.code}</td>
                      <td>{o.name}</td>
                      <td>{o.quantity}</td>
                      <td>{o.date}</td>
                      <td>{o.warehouse}</td>
                      <td>{o.urgent ? '예' : ''}</td>
                      <td>{o.memo}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="muted">
                      아직 등록한 발주가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {ask ? (
        <div className="po-modal" role="presentation">
          <div id="po-confirm" className="po-modal__box" role="dialog" aria-modal="true" aria-labelledby="po-confirm-text">
            <p id="po-confirm-text">{ask === 'submit' ? '등록하시겠습니까?' : '등록 내역을 모두 지울까요?'}</p>
            <div className="po-modal__actions">
              <button id="po-confirm-cancel" className="nc-btn" type="button" onClick={() => setAsk(null)}>
                취소
              </button>
              <button id="po-confirm-ok" ref={okRef} className="nc-btn nc-btn--primary" type="button" onClick={confirm}>
                확인
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <footer className="wrap shop-foot">
        <p>
          {`${SHOP.name} 파트너센터는 `}
          <a href="/">네이티브캠퍼스</a>가 입력 자동화 실습용으로 만든 가상 화면입니다. 화면 구성은 바꾸지 않습니다.
        </p>
      </footer>
    </div>
  )
}
