/** 내 화면이 가진 화이트보드 내용 + 되돌리기. 값은 제자리에서 고치지 않고 새 객체로 바꾼다 */
import { isNewer, type El } from '../shared/sync'

type Props = { [k: string]: unknown }
type Entry = Map<string, { before?: El; after: El }>
const nonce = () => (Math.random() * 2 ** 31) | 0

export class Store {
  /** 지운 것도 들어 있다(다시 붙었을 때 지운 사실을 알려야 하므로) */
  all = new Map<string, El>()
  /** 바뀐 id들 — 화면 다시 그리기 */
  onChange: (ids: string[], mine: boolean) => void = () => {}
  private undos: Entry[] = []
  private redos: Entry[] = []
  private tx?: Entry
  private depth = 0

  get(id: string): El | undefined {
    const e = this.all.get(id)
    return e && !e.isDeleted ? e : undefined
  }
  /** 이 페이지에 놓인 것 */
  on(page: string): El[] {
    return [...this.all.values()].filter((e) => e.page === page && !e.isDeleted)
  }
  pages(): El[] {
    return [...this.all.values()].filter((e) => e.type === 'page' && !e.isDeleted).sort((a, b) => (a.order as number) - (b.order as number) || (a.id < b.id ? -1 : 1))
  }

  private write(id: string, props: Props): El {
    const cur = this.all.get(id)
    const el = { ...cur, ...props, id, version: (cur?.version ?? 0) + 1, versionNonce: nonce() } as El
    this.all.set(id, el)
    return el
  }
  put(id: string, props: Props) {
    if (this.all.get(id)?.byHost || (!this.all.has(id) && !['pen','shape'].includes(String(props.type)))) return
    const before = this.get(id)
    const after = this.write(id, props)
    const t = this.tx ?? new Map()
    t.set(id, { before: t.has(id) ? t.get(id)!.before : before, after })
    if (!this.tx) this.keep(t)
    this.onChange([id], true)
  }
  remove(id: string) {
    if (this.get(id)) this.put(id, { isDeleted: true })
  }
  /** 되돌리기에 넣지 않는 변경(교육 정보, 멈춤) */
  quiet(id: string, props: Props) {
    this.write(id, props)
    this.onChange([id], true)
  }

  /** begin~commit 사이의 변경은 되돌리기 한 번 */
  begin() {
    if (!this.depth++) this.tx = new Map()
  }
  commit() {
    if (!this.depth || --this.depth) return
    const t = this.tx!
    this.tx = undefined
    // 생겼다가 바로 사라진 것은 없던 일
    for (const [id, c] of t) if (!c.before && c.after.isDeleted) t.delete(id)
    this.keep(t)
  }
  private keep(t: Entry) {
    if (!t.size) return
    this.undos.push(t)
    if (this.undos.length > 100) this.undos.shift()
    this.redos = []
  }
  get undoCount() {
    return this.undos.length
  }

  /** 되돌린 것들의 id. 되돌릴 것이 없으면 null */
  undo(): string[] | null {
    const t = this.undos.pop()
    if (!t) return null
    this.swap(t, (c) => [c.after, c.before])
    this.redos.push(t)
    return [...t.keys()]
  }
  redo(): string[] | null {
    const t = this.redos.pop()
    if (!t) return null
    this.swap(t, (c) => [c.before, c.after])
    this.undos.push(t)
    return [...t.keys()]
  }
  /** 내가 바꾼 속성만 되돌린다 — 그 사이 다른 사람이 고친 속성은 그대로 둔다 */
  private swap(t: Entry, pick: (c: { before?: El; after: El }) => [El | undefined, El | undefined]) {
    for (const [id, c] of t) {
      const [from, to] = pick(c)
      const props: Props = {}
      if (!to) props.isDeleted = true
      else if (!from) Object.assign(props, to, { isDeleted: false })
      else for (const k of new Set([...Object.keys(from), ...Object.keys(to)])) if (from[k] !== to[k]) props[k] = to[k] ?? null
      this.write(id, props)
    }
    this.onChange([...t.keys()], true)
  }

  remote(els: El[]) {
    const ids: string[] = []
    for (const e of els) {
      const cur = this.all.get(e.id)
      if (cur && !isNewer(e, cur)) continue
      this.all.set(e.id, e)
      ids.push(e.id)
    }
    if (ids.length) this.onChange(ids, false)
  }
  /** 서버가 받아들이지 않은 변경을 물린다 */
  force(els: El[], gone: string[]) {
    for (const e of els) this.all.set(e.id, e)
    for (const id of gone) this.all.delete(id)
    this.onChange([...els.map((e) => e.id), ...gone], false)
  }
}
