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

// 한국 시각으로 — Vercel 빌드 서버는 UTC라 자정~오전 9시 빌드가 하루 전 날짜가 된다. 구조화 데이터 날짜는 시간대까지 적는다(리치 결과 테스트)
const now = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 19) + '+09:00'
const git = (...args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 30_000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }).trim()
  } catch {
    return ''
  }
}
// Vercel은 저장소를 얕게(최근 몇 커밋만) 받고 origin도 없다 — 오래된 발행일이 보이게 전체 기록을 받아 본다.
// 공개 저장소라 Vercel이 알려 주는 GitHub 주소로 인증 없이 받는다. 안 되면 있는 기록으로
const shallow = () => git('rev-parse', '--is-shallow-repository') === 'true'
if (shallow()) git('fetch', '--unshallow', '--quiet')
const { VERCEL_GIT_PROVIDER, VERCEL_GIT_REPO_OWNER, VERCEL_GIT_REPO_SLUG } = process.env
if (shallow() && VERCEL_GIT_PROVIDER === 'github' && VERCEL_GIT_REPO_OWNER && VERCEL_GIT_REPO_SLUG)
  git('fetch', '--unshallow', '--quiet', `https://github.com/${VERCEL_GIT_REPO_OWNER}/${VERCEL_GIT_REPO_SLUG}.git`)
if (shallow()) console.warn('git 기록이 얕습니다 — 발행일이 실제보다 늦게 찍힐 수 있습니다')
/** 수정 시각 — 내용 파일의 마지막 커밋(%cI = 시간대 붙은 ISO). 커밋 안 한 변경이 있거나 기록이 없으면 지금 */
const modifiedOf = (files) => {
  if (!files.length) return now
  if (git('status', '--porcelain', '--', ...files)) return now
  return git('log', '-1', '--format=%cI', '--', ...files) || now
}
/** 발행일 — 첫 파일이 처음 들어온 커밋 */
const publishedOf = (files, modified) => (files.length ? git('log', '--diff-filter=A', '--format=%cI', '--', files[0]).split('\n').filter(Boolean).pop() : '') || modified
const DATES = new Map(
  server.paths().map((p) => {
    const files = server.sourcesOf(p)
    const modified = modifiedOf(files)
    // 블로그 글은 머리말에 적은 발행일을 쓴다. 수정일이 그보다 앞서면(미리 쓴 글) 발행일에 맞춘다
    const written = server.publishedOf(p)
    if (written) return [p, { published: written, modified: Date.parse(modified) < Date.parse(written) ? written : modified }]
    return [p, { published: publishedOf(files, modified), modified }]
  }),
)

// 검색용 주소 + noindex 주소(/thanks — sitemap에는 안 넣는다) + 404
for (const path of [...server.paths(), ...server.unlistedPaths(), '/404']) {
  const { html, head } = server.render(path, DATES.get(path))
  const page = template.replace('<!--head-->', head).replace(ROOT, `<div id="root">${html}</div>`)
  await mkdir(dirname(fileOf(path)), { recursive: true })
  await writeFile(fileOf(path), page)
}

const urls = server.paths().map((p) => `  <url><loc>${p === '/' ? server.SITE : server.SITE + p}</loc><lastmod>${DATES.get(p).modified.slice(0, 10)}</lastmod></url>`)
await writeFile(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await writeFile(resolve(root, 'dist/robots.txt'), server.robotsTxt())

await writeFile(resolve(root, 'dist/llms.txt'), server.llmsTxt())
await writeFile(resolve(root, 'dist/rss.xml'), server.rssXml(DATES))

await rm(resolve(root, '.prerender'), { recursive: true, force: true })
console.log(`prerendered ${server.paths().length + server.unlistedPaths().length + 1} pages`)
