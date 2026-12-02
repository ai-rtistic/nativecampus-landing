/**
 * 한글 타이핑 단계 — 두벌식 자판으로 칠 때 화면에 보이는 순서를 만든다.
 * '검' → ㄱ, 거, 검. 겹모음(ㅘ·ㅝ·ㅟ·ㅚ·ㅢ …)과 겹받침(ㅄ·ㄺ …)은 두 번에 나눠 친다.
 * 한글이 아닌 글자(띄어쓰기·영문·숫자)는 한 번에 나온다.
 */
const CHO = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ']
/** 겹모음 → 먼저 치는 모음 (중성 번호) */
const JUNG_FIRST: Record<number, number> = { 9: 8, 10: 8, 11: 8, 14: 13, 15: 13, 16: 13, 19: 18 }
/** 겹받침 → 먼저 치는 받침 (종성 번호) */
const JONG_FIRST: Record<number, number> = { 3: 1, 5: 4, 6: 4, 9: 8, 10: 8, 11: 8, 12: 8, 13: 8, 14: 8, 15: 8, 18: 17 }

const BASE = 0xac00
const syllable = (cho: number, jung: number, jong = 0) => String.fromCharCode(BASE + cho * 588 + jung * 28 + jong)

/** 한 글자를 치는 동안 보이는 모양들 (마지막이 완성된 글자) */
function syllableFrames(ch: string): string[] {
  const code = ch.charCodeAt(0) - BASE
  if (ch.length !== 1 || code < 0 || code > 11171) return [ch]
  const cho = Math.floor(code / 588)
  const jung = Math.floor((code % 588) / 28)
  const jong = code % 28
  const frames = [CHO[cho]]
  if (jung in JUNG_FIRST) frames.push(syllable(cho, JUNG_FIRST[jung]))
  frames.push(syllable(cho, jung))
  if (jong in JONG_FIRST) frames.push(syllable(cho, jung, JONG_FIRST[jong]))
  if (jong > 0) frames.push(syllable(cho, jung, jong))
  return frames
}

/** 글 전체를 치는 동안 보이는 모양들 — 키를 한 번 누를 때마다 하나 */
export function typeFrames(text: string): string[] {
  const out: string[] = []
  let done = ''
  for (const ch of text) {
    for (const f of syllableFrames(ch)) out.push(done + f)
    done += ch
  }
  return out
}

/** 타이핑 중간에 잠깐 보이는 글자까지 모두 — 부분 글꼴에 들어 있어야 한다 */
export const glyphsFor = (texts: readonly string[]) => [...new Set(texts.flatMap((t) => typeFrames(t)).join(''))].sort().join('')
