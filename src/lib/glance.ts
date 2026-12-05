export type GlanceRow = { k: string; v: string; open?: boolean }

/** 한눈에 보기 → 복사할 글. 품의서·메일에 그대로 붙여 넣을 수 있게 평문 줄로 */
export function glanceText(title: string, rows: { k: string; v: string }[], source: string): string {
  return [title, '', ...rows.map((r) => `- ${r.k}: ${r.v}`), '', `출처: ${source}`].join('\n')
}
