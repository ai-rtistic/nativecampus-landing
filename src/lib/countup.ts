/** 숫자 올라가기 — '100%', '4.6+', '6,000명+' 같은 글자에서 숫자만 0부터 올린다 */
export type Stat = { prefix: string; value: number; decimals: number; comma: boolean; suffix: string }

export function parseStat(text: string): Stat | null {
  const m = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!m) return null
  const raw = m[2]
  return {
    prefix: m[1],
    value: Number(raw.replace(/,/g, '')),
    decimals: raw.includes('.') ? raw.split('.')[1].length : 0,
    comma: raw.includes(','),
    suffix: m[3],
  }
}

/** 빨리 올라가다 천천히 멈춘다 */
const easeOut = (t: number) => 1 - (1 - t) ** 3

export function frameText(s: Stat, progress: number): string {
  const v = s.value * easeOut(Math.max(0, Math.min(1, progress)))
  const fixed = v.toFixed(s.decimals)
  const body = s.comma ? Number(fixed).toLocaleString('ko-KR', { minimumFractionDigits: s.decimals }) : fixed
  return `${s.prefix}${body}${s.suffix}`
}
