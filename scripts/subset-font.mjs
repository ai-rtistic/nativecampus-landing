/**
 * Pretendard 부분 글꼴 — 사이트에 실제로 나오는 글자만 담는다 (유쳐 scripts/subset-estimate-font.mjs에서 옮김).
 * 원본 PretendardVariable.woff2(약 2MB)를 첫 화면에 받지 않으려고.
 * 라이선스: Pretendard는 SIL OFL 1.1, "Pretendard"는 Reserved Font Name — 파생물은 내부 이름을 "Native Campus Sans"로 바꾼다.
 * 실행: npm run fonts (문구를 바꾼 뒤). 산출: public/fonts/NativeCampusSans.woff2 · src/styles/fonts.css (둘 다 커밋)
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import fontverter from 'fontverter'
import * as hb from 'harfbuzzjs'
import subsetFont from 'subset-font'

const SOURCE_FONT = 'assets/fonts/PretendardVariable.woff2' // 원본 — 배포하지 않는다(public 밖)

/** 블로그 글(마크다운) — 화면 글자라 함께 본다 (2026-12-09) */
const BLOG_POST = /content[\\/]blog[\\/]posts[\\/][^\\/]+\.md$/

/** 연습 쇼핑몰 상품 목록(CSV) — 상품 이름·설명이 화면에 나온다 (2026-12-11) */
const PRACTICE_DATA = /content[\\/]practice[\\/][^\\/]+\.csv$/

/** 화면에 나오는 글자가 들어 있는 파일 (테스트 파일 제외). CSS도 본다 */
const walk = (dir, skip) =>
  readdirSync(dir, { recursive: true })
    .map((f) => join(dir, String(f)))
    .filter((f) => (/\.(ts|tsx|css)$/.test(f) || BLOG_POST.test(f) || PRACTICE_DATA.test(f)) && !/\.test\.tsx?$/.test(f) && !f.endsWith(skip))

/** "Pretendard"는 Reserved Font Name이라 파생물의 사용자 노출 이름으로 못 쓴다 — 새 이름 */
const target = {
  font: 'public/fonts/NativeCampusSans.woff2',
  css: 'src/styles/fonts.css',
  family: 'Native Campus Sans',
  postscript: 'NativeCampusSans',
  scope: "nativecampus.com's pages",
  what: 'native campus 사이트 글자만 담은',
  root: `  --font-sans: 'Native Campus Sans', -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;`,
  files: () => [...walk('src', 'fonts.css'), ...walk('sample-src/web', 'fonts.css')],
}
const OUT_FONT = target.font
const OUT_CSS = target.css
const NEW_FAMILY = target.family
const NEW_POSTSCRIPT_BASE = target.postscript
const FILES = target.files()

/**
 * 파일에 없어도 늘 넣는 범위: 라틴·숫자·문장부호·화살표·수학 기호.
 * 한글 자모(입력 중 조합 글자)와 화면에 없는 한글은 넣지 않는다 — 방문자가 그런 글자를 치면 그때 원본을 받는다(첫 화면과 무관)
 */
const RANGES = [
  [0x20, 0x7e],
  [0xa0, 0xff],
  [0x2010, 0x2027],
  [0x2030, 0x205e],
  [0x2190, 0x2199],
  [0x2212, 0x2212],
  [0x2264, 0x2265],
  [0x3000, 0x3003],
  [0x3008, 0x3011],
]

/** 주석은 화면에 안 나온다 — 주석의 한글까지 넣으면 글꼴이 50KB 커진다. fonts.test.ts가 같은 규칙으로 검사한다 */
const stripComments = (code) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"])\/\/[^\n]*/g, '$1')

const chars = new Set()
for (const f of FILES) {
  const raw = readFileSync(f, 'utf8')
  for (const ch of f.endsWith('.json') || f.endsWith('.md') ? raw : stripComments(raw)) if (ch.codePointAt(0) > 0x7f) chars.add(ch)
}
for (const [a, b] of RANGES) for (let c = a; c <= b; c++) chars.add(String.fromCodePoint(c))
const text = [...chars].join('')

/**
 * 견적 화면이 쓰는 굵기는 400–700 — 굵기 축을 400–800으로 좁히면 글꼴이 약 25% 더 작아진다.
 * @font-face의 font-weight 서술자는 원본과 똑같이 45 920으로 둔다(이름이 달라져 "같은 이름" 트릭은 더 안 쓰지만,
 * 이 서술자 자체는 이 글꼴이 표현하는 실제 굵기 범위를 그대로 적어야 브라우저가 옳게 고른다).
 */
const WGHT = { min: 400, max: 700 }

// ---------- sfnt name 테이블 저수준 유틸 (Reserved Font Name 제거용) ----------
const padTo4 = (buf) => (buf.length % 4 === 0 ? buf : Buffer.concat([buf, Buffer.alloc(4 - (buf.length % 4))]))
function tableChecksum(paddedBuf) {
  let sum = 0
  for (let i = 0; i < paddedBuf.length; i += 4) sum = (sum + paddedBuf.readUInt32BE(i)) >>> 0
  return sum >>> 0
}
const utf16be = (str) => {
  const buf = Buffer.alloc(str.length * 2)
  for (let i = 0; i < str.length; i++) buf.writeUInt16BE(str.charCodeAt(i), i * 2)
  return buf
}
function readSfntDirectory(buf) {
  const numTables = buf.readUInt16BE(4)
  const tables = []
  for (let i = 0; i < numTables; i++) {
    const rec = 12 + i * 16
    tables.push({ tag: buf.toString('ascii', rec, rec + 4), offset: buf.readUInt32BE(rec + 8), length: buf.readUInt32BE(rec + 12) })
  }
  return { sfntVersion: buf.readUInt32BE(0), tables }
}
/** name 테이블(format 0)을 파싱해 각 레코드를 mutate(record) => 새 Buffer|null(그대로 둠)로 고쳐 다시 쌓는다 */
function rewriteNameTable(buf, mutate) {
  const count = buf.readUInt16BE(2)
  const stringOffset = buf.readUInt16BE(4)
  const records = []
  for (let i = 0; i < count; i++) {
    const rec = 6 + i * 12
    const platformID = buf.readUInt16BE(rec)
    const encodingID = buf.readUInt16BE(rec + 2)
    const languageID = buf.readUInt16BE(rec + 4)
    const nameID = buf.readUInt16BE(rec + 6)
    const length = buf.readUInt16BE(rec + 8)
    const strOff = buf.readUInt16BE(rec + 10)
    const bytes = Buffer.from(buf.subarray(stringOffset + strOff, stringOffset + strOff + length))
    records.push({ platformID, encodingID, languageID, nameID, bytes })
  }
  const newRecords = records.map((r) => {
    const out = mutate(r)
    return out ? { ...r, bytes: out } : r
  })
  const headerLen = 6 + newRecords.length * 12
  let cursor = 0
  const recordBufs = []
  const stringBufs = []
  for (const r of newRecords) {
    const rec = Buffer.alloc(12)
    rec.writeUInt16BE(r.platformID, 0)
    rec.writeUInt16BE(r.encodingID, 2)
    rec.writeUInt16BE(r.languageID, 4)
    rec.writeUInt16BE(r.nameID, 6)
    rec.writeUInt16BE(r.bytes.length, 8)
    rec.writeUInt16BE(cursor, 10)
    recordBufs.push(rec)
    stringBufs.push(r.bytes)
    cursor += r.bytes.length
  }
  const header = Buffer.alloc(6)
  header.writeUInt16BE(0, 0) // format 0
  header.writeUInt16BE(newRecords.length, 2)
  header.writeUInt16BE(headerLen, 4)
  return Buffer.concat([header, ...recordBufs, ...stringBufs])
}
/** 표에 든 테이블 하나(태그별)를 replacedTables로 바꿔 sfnt를 다시 조립한다(오프셋·길이·체크섬 재계산) */
function rebuildSfnt(buf, replacedTables) {
  const { sfntVersion, tables } = readSfntDirectory(buf)
  const numTables = tables.length
  let offset = 12 + numTables * 16
  const dir = []
  const parts = []
  for (const t of tables) {
    const data = replacedTables.has(t.tag) ? replacedTables.get(t.tag) : buf.subarray(t.offset, t.offset + t.length)
    const padded = padTo4(data)
    dir.push({ tag: t.tag, checksum: tableChecksum(padded), offset, length: data.length })
    parts.push(padded)
    offset += padded.length
  }
  const searchRange = 2 ** Math.floor(Math.log2(numTables)) * 16
  const entrySelector = Math.floor(Math.log2(numTables))
  const rangeShift = numTables * 16 - searchRange
  const head = Buffer.alloc(12)
  head.writeUInt32BE(sfntVersion, 0)
  head.writeUInt16BE(numTables, 4)
  head.writeUInt16BE(searchRange, 6)
  head.writeUInt16BE(entrySelector, 8)
  head.writeUInt16BE(rangeShift, 10)
  const dirBufs = dir.map((d) => {
    const b = Buffer.alloc(16)
    b.write(d.tag, 0, 'ascii')
    b.writeUInt32BE(d.checksum, 4)
    b.writeUInt32BE(d.offset, 8)
    b.writeUInt32BE(d.length, 12)
    return b
  })
  return Buffer.concat([head, ...dirBufs, ...parts])
}
function decodeNameRecord(r) {
  if (r.platformID === 3 || r.platformID === 0) {
    let s = ''
    for (let j = 0; j < r.bytes.length; j += 2) s += String.fromCharCode(r.bytes.readUInt16BE(j))
    return s
  }
  return r.bytes.toString('latin1')
}
const encodeNameRecord = (r, str) => (r.platformID === 3 || r.platformID === 0 ? utf16be(str) : Buffer.from(str, 'latin1'))
/** 공백이 없고 "Pretendard" 뒤에 곧장 다른 글자가 붙는(PretendardVariable, PretendardVariable-Medium 등) PostScript류 이름인가 */
const looksPostscript = (s) => !s.includes(' ') && /Pretendard(?![ ])/.test(s)

/** Reserved Font Name "Pretendard"를 name 테이블에서 지운다. 라이선스 설명(13)·URL(14)은 그대로, 저작권(0)엔 수정 사실을 남긴다 */
function stripReservedFontName(sfnt) {
  const { tables } = readSfntDirectory(sfnt)
  const nameTable = tables.find((t) => t.tag === 'name')
  const nameBuf = sfnt.subarray(nameTable.offset, nameTable.offset + nameTable.length)
  const modifiedNote =
    'Copyright (c) 2023 Kil Hyung-jin. Modified Version (OFL 1.1): re-subset to the glyphs used on ' +
    `${target.scope} with the weight axis narrowed to 400-700, and renamed away from the ` +
    'Reserved Font Name "Pretendard" (see public/fonts/OFL.txt). Original: https://github.com/orioncactus/pretendard'
  const newName = rewriteNameTable(nameBuf, (r) => {
    if (r.nameID === 13 || r.nameID === 14) return null // 라이선스 설명·URL — 그대로 보존
    if (r.nameID === 0) return encodeNameRecord(r, modifiedNote) // 저작권 — 수정 사실 추가
    if (r.nameID === 1 || r.nameID === 4 || r.nameID === 16) return encodeNameRecord(r, NEW_FAMILY) // Family/Full/Typographic family
    if (r.nameID === 6) return encodeNameRecord(r, `${NEW_POSTSCRIPT_BASE}-Regular`) // PostScript name
    const cur = decodeNameRecord(r)
    if (!cur.includes('Pretendard')) return null
    // fvar named instance 이름(PretendardVariable-Medium 등)과 unique id(1.309;CTUS;PretendardVariable) 등
    const to = looksPostscript(cur) ? NEW_POSTSCRIPT_BASE : NEW_FAMILY
    const replaced = cur.replace(/Pretendard\s*Variable/g, to).replace(/Pretendard/g, to)
    return encodeNameRecord(r, replaced)
  })
  return rebuildSfnt(sfnt, new Map([['name', newName]]))
}

const source = readFileSync(SOURCE_FONT)
// preserveNameIds 없이는 hb-subset이 13(라이선스 설명)·14(라이선스 URL)·16/17(typographic family/subfamily)을 기본으로 뺀다
const subset = await subsetFont(source, text, { targetFormat: 'sfnt', variationAxes: { wght: WGHT }, preserveNameIds: [0, 1, 2, 3, 4, 5, 6, 13, 14, 16, 17] })
const renamed = stripReservedFontName(subset)
// unicode-range는 부분 글꼴에 실제로 있는 글자만 — 없는 글자를 적으면 브라우저가 원본(2MB)까지 받는다(cmap은 이름 교체로 안 바뀐다)
const unicodes = [...new hb.Face(new hb.Blob(renamed)).collectUnicodes()].sort((a, b) => a - b)
const woff2 = await fontverter.convert(renamed, 'woff2')
writeFileSync(OUT_FONT, woff2)

const ranges = []
for (const u of unicodes) {
  const last = ranges[ranges.length - 1]
  if (last && u === last[1] + 1) last[1] = u
  else ranges.push([u, u])
}
const hex = (n) => n.toString(16).toUpperCase()
const unicodeRange = ranges.map(([a, b]) => (a === b ? `U+${hex(a)}` : `U+${hex(a)}-${hex(b)}`)).join(', ')

writeFileSync(
  OUT_CSS,
  `/* 생성 파일 — 손으로 고치지 않는다. scripts/subset-font.mjs (npm run fonts)
   ${target.what} Pretendard 부분 글꼴(글자 집합 축소 + 굵기 축 400-700). "Pretendard"는 OFL 1.1의 Reserved Font Name이라
   이 파생물은 이름을 "${NEW_FAMILY}"로 바꿨다(라이선스 설명·URL은 보존, public/fonts/OFL.txt).
   부분 글꼴 밖 글자(문의 폼에 치는 글자 등)는 시스템 한글 글꼴로 그린다. */
@font-face {
  font-family: '${NEW_FAMILY}';
  src: url('/${OUT_FONT.replace(/^public\//, '')}') format('woff2-variations');
  font-weight: 45 920;
  font-style: normal;
  font-display: swap;
  unicode-range: ${unicodeRange};
}
:root {
${target.root ?? `  --font-sans: '${NEW_FAMILY}', 'Pretendard Variable', Pretendard, 'Geist', -apple-system,
    BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', sans-serif;
  --font-display: 'Geist', '${NEW_FAMILY}', 'Pretendard Variable', Pretendard, system-ui, sans-serif;`}
}
`,
)
console.log(`${OUT_FONT}: ${woff2.length.toLocaleString()} bytes · ${unicodes.length} glyphs · ${ranges.length} ranges · family "${NEW_FAMILY}"`)
