/**
 * 블로그 그림 크기 표 (2026-12-09) — public/blog/<주소>/ 그림의 가로·세로를 읽어 src/content/blog/image-sizes.gen.json에 쓴다.
 * 글 화면이 img에 width·height를 넣어, 늦게 뜨는 그림이 자리를 밀지 않게 한다(목차·#앵커가 제자리에 선다).
 * npm run build가 먼저 돌린다. PNG·JPEG·WebP·GIF만 읽고, 못 읽는 파일은 표에서 빠진다.
 */
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function sizeOf(buf) {
  // PNG: IHDR
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
  // GIF
  if (buf.length > 10 && buf.toString('ascii', 0, 3) === 'GIF') return [buf.readUInt16LE(6), buf.readUInt16LE(8)]
  // WebP
  if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const kind = buf.toString('ascii', 12, 16)
    if (kind === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)]
    if (kind === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff]
    if (kind === 'VP8L') {
      const b = buf.readUInt32LE(21)
      return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)]
    }
  }
  // JPEG: SOF 표지까지 건너뛴다
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return null
      const m = buf[i + 1]
      const len = buf.readUInt16BE(i + 2)
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
      i += 2 + len
    }
  }
  return null
}

/** dir(public/blog) 아래 그림마다 { '/blog/<주소>/<파일>': [가로, 세로] } — 주소 순 */
export function readSizes(dir) {
  const out = {}
  if (!existsSync(dir)) return out
  for (const slug of readdirSync(dir).sort()) {
    const sub = join(dir, slug)
    if (!statSync(sub).isDirectory()) continue
    for (const f of readdirSync(sub).sort()) {
      if (!/\.(png|jpe?g|webp|gif)$/i.test(f)) continue
      const s = sizeOf(readFileSync(join(sub, f)))
      if (s) out[`/blog/${slug}/${f}`] = s
    }
  }
  return out
}

/** dir(public/downloads) 아래 파일마다 { '/downloads/<파일>': 바이트 수 } — 블로그 글의 내려받기 버튼이 크기를 보여 준다 (2026-12-11) */
export function readFileSizes(dir) {
  const out = {}
  if (!existsSync(dir)) return out
  for (const f of readdirSync(dir).sort()) {
    if (f.startsWith('.')) continue
    const st = statSync(join(dir, f))
    if (st.isFile()) out[`/downloads/${f}`] = st.size
  }
  return out
}

const writeTable = (file, table) => {
  const lines = Object.entries(table).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
  writeFileSync(file, lines.length ? `{\n${lines.join(',\n')}\n}\n` : '{}\n')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sizes = readSizes('public/blog')
  writeTable('src/content/blog/image-sizes.gen.json', sizes)
  const files = readFileSizes('public/downloads')
  writeTable('src/content/blog/file-sizes.gen.json', files)
  console.log(`blog image sizes: ${Object.keys(sizes).length}, download files: ${Object.keys(files).length}`)
}
