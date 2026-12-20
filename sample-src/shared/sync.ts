/**
 * 그림 합치기 규칙 — 서버와 화면이 같은 규칙을 쓴다.
 * 직전 모습(base)에서 바뀐 속성만 보낸다. 손으로 긋는 선은 점이 뒤에만 늘어나므로 새 점만 보낸다(_from = 앞에 이미 있는 점의 수).
 */
export type Pt = [number, number]
export type El = { id: string; version: number; versionNonce: number; type: string; isDeleted?: boolean; points?: Pt[]; pressures?: number[]; [k: string]: unknown }
/** _base가 있으면 그 버전에 덧붙이는 조각, 없으면 전체 */
export type Patch = Partial<El> & { id: string; version: number; versionNonce: number; _base?: number; _from?: number }

/** 더 새것이 이긴다. 같은 버전이면 versionNonce가 작은 쪽 */
export const isNewer = (a: { version: number; versionNonce: number }, b: { version: number; versionNonce: number }) => a.version > b.version || (a.version === b.version && a.versionNonce < b.versionNonce)

const round = (n: number) => Math.round(n * 10) / 10
const pts = (p: readonly Pt[]): Pt[] => p.map(([x, y]) => [round(x), round(y)])
const full = (el: El): Patch => (el.points ? { ...el, points: pts(el.points) } : el)
/** a의 점이 b의 앞부분 그대로인가 — 점 객체가 같은지로 본다 */
const isHead = (a?: Pt[], b?: Pt[]) => !!a?.length && !!b && b.length >= a.length && b[0] === a[0] && b[a.length - 1] === a[a.length - 1]

/** 요소 → 보낼 조각. base는 받는 쪽이 이미 가진 모습 */
export function toPatch(el: El, base?: El): Patch {
  if (!base || base.version === el.version) return full(el)
  const p: Patch = { id: el.id, version: el.version, versionNonce: el.versionNonce, _base: base.version }
  for (const k in el) if (el[k] !== base[k] && k !== 'points' && k !== 'pressures') p[k] = el[k]
  if (el.points && el.points !== base.points) {
    const from = el.type === 'pen' && isHead(base.points, el.points) ? base.points!.length : 0
    if (from) p._from = from
    p.points = pts(el.points.slice(from))
    if (el.pressures) p.pressures = el.pressures.slice(from)
  } else if (el.pressures && el.pressures !== base.pressures && !el.points) p.pressures = el.pressures
  return p
}

/** 조각을 지금 요소에 붙인다. 옛것이면 null, 바탕이 달라 붙일 수 없으면 'need'(전체를 다시 받아야 함) */
export function applyPatch(cur: El | undefined, patch: Patch): El | null | 'need' {
  if (cur && !isNewer(patch, cur)) return null
  const { _base, _from, ...el } = patch
  if (_base === undefined) return el as El
  if (!cur || cur.version !== _base) return 'need'
  if (_from === undefined) return { ...cur, ...el } as El
  if (cur.points?.length !== _from) return 'need'
  return { ...cur, ...el, points: [...cur.points, ...(el.points ?? [])], ...(el.pressures ? { pressures: [...(cur.pressures ?? []).slice(0, _from), ...el.pressures] } : {}) } as El
}

/** 화이트보드 하나의 그림 — 서버가 들고 있다가 0.1초마다 바뀐 것만 한 묶음으로 내보낸다 */
export class Board {
  els = new Map<string, El>()
  /** 이번 묶음에서 바뀐 것 → 묶음이 시작될 때의 모습(모두가 이미 가진 것). undefined = 새로 생긴 것 */
  private dirty = new Map<string, El | undefined>()

  constructor(els: El[] = []) {
    for (const e of els) this.els.set(e.id, e)
  }

  apply(patch: Patch): 'ok' | 'old' | 'need' {
    const cur = this.els.get(patch.id)
    const r = applyPatch(cur, patch)
    if (r === 'need') return 'need'
    if (!r) return 'old'
    this.els.set(r.id, r)
    if (!this.dirty.has(r.id)) this.dirty.set(r.id, cur)
    return 'ok'
  }

  takeFrame(): Patch[] {
    const out = [...this.dirty].map(([id, base]) => toPatch(this.els.get(id)!, base))
    this.dirty.clear()
    return out
  }
}

/** 주소 끝 열 글자 — 링크가 곧 열쇠라 짐작할 수 없어야 한다. 헷갈리는 0·1·i·l·o는 뺐다 */
const ABC = 'abcdefghjkmnpqrstuvwxyz23456789'
export const CODE = /^[a-hjkmnp-z2-9]{10}$/
export function newCode(n = 10): string {
  let s = ''
  // 248 = 31 × 8. 그 위의 값은 버려야 글자가 고르게 나온다
  while (s.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n))) if (b < 248 && s.length < n) s += ABC[b % 31]
  return s
}
