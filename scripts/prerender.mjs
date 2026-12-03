/**
 * 프리렌더 — dist/index.html 틀 하나로 모든 주소를 정적 HTML로 쓴다.
 * '/' → dist/index.html, '/cases/x' → dist/cases/x.html (Vercel cleanUrls), '/404' → dist/404.html.
 * sitemap.xml · robots.txt도 같은 주소 목록으로 만든다.
 * 날짜(sitemap lastmod, 사례 Article의 발행·수정일)는 페이지 내용 파일의 git 기록에서 읽는다 — 빌드한 날을 모든 주소에 찍으면
 * 검색엔진이 lastmod를 믿지 않는다 (2026-12-04 SEO).
 */
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const root = process.cwd()
const server = await import(resolve(root, '.prerender/entry-server.js'))
const template = await readFile(resolve(root, 'dist/index.html'), 'utf8')
const ROOT = '<div id="root"></div>'
if (!template.includes(ROOT) || !template.includes('<!--head-->')) throw new Error('prerender placeholders missing in dist/index.html')

const fileOf = (path) => resolve(root, path === '/' ? 'dist/index.html' : `dist${path}.html`)

// 한국 날짜로 — Vercel 빌드 서버는 UTC라 자정~오전 9시 빌드가 하루 전 날짜가 된다
const today = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10)
const git = (...args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 30_000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }).trim()
  } catch {
    return ''
  }
}
// Vercel은 저장소를 얕게(최근 몇 커밋만) 받는다 — 오래된 날짜가 보이게 전체 기록을 한 번 받아 본다. 안 되면 있는 기록으로
if (git('rev-parse', '--is-shallow-repository') === 'true') git('fetch', '--unshallow', '--quiet')
/** 수정일 — 내용 파일의 마지막 커밋. 커밋 안 한 변경이 있으면 오늘. 기록이 없으면 오늘 */
const modifiedOf = (files) => {
  if (!files.length) return today
  if (git('status', '--porcelain', '--', ...files)) return today
  return git('log', '-1', '--format=%cs', '--', ...files) || today
}
/** 발행일 — 첫 파일이 처음 들어온 커밋 */
const publishedOf = (files, modified) => (files.length ? git('log', '--diff-filter=A', '--format=%cs', '--', files[0]).split('\n').filter(Boolean).pop() : '') || modified
const DATES = new Map(
  server.paths().map((p) => {
    const files = server.sourcesOf(p)
    const modified = modifiedOf(files)
    return [p, { published: publishedOf(files, modified), modified }]
  }),
)

for (const path of [...server.paths(), '/404']) {
  const { html, head } = server.render(path, DATES.get(path))
  const page = template.replace('<!--head-->', head).replace(ROOT, `<div id="root">${html}</div>`)
  await mkdir(dirname(fileOf(path)), { recursive: true })
  await writeFile(fileOf(path), page)
}

const urls = server.paths().map((p) => `  <url><loc>${p === '/' ? server.SITE : server.SITE + p}</loc><lastmod>${DATES.get(p).modified}</lastmod></url>`)
await writeFile(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await writeFile(resolve(root, 'dist/robots.txt'), server.robotsTxt())

await writeFile(resolve(root, 'dist/llms.txt'), server.llmsTxt())

await rm(resolve(root, '.prerender'), { recursive: true, force: true })
console.log(`prerendered ${server.paths().length + 1} pages`)
