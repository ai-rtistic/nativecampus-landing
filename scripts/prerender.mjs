/**
 * 프리렌더 — dist/index.html 틀 하나로 모든 주소를 정적 HTML로 쓴다.
 * '/' → dist/index.html, '/cases/x' → dist/cases/x.html (Vercel cleanUrls), '/404' → dist/404.html.
 * sitemap.xml · robots.txt도 같은 주소 목록으로 만든다.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const root = process.cwd()
const server = await import(resolve(root, '.prerender/entry-server.js'))
const template = await readFile(resolve(root, 'dist/index.html'), 'utf8')
const ROOT = '<div id="root"></div>'
if (!template.includes(ROOT) || !template.includes('<!--head-->')) throw new Error('prerender placeholders missing in dist/index.html')

const fileOf = (path) => resolve(root, path === '/' ? 'dist/index.html' : `dist${path}.html`)

for (const path of [...server.paths(), '/404']) {
  const { html, head } = server.render(path)
  const page = template.replace('<!--head-->', head).replace(ROOT, `<div id="root">${html}</div>`)
  await mkdir(dirname(fileOf(path)), { recursive: true })
  await writeFile(fileOf(path), page)
}

const today = new Date().toISOString().slice(0, 10)
const urls = server.paths().map((p) => `  <url><loc>${p === '/' ? server.SITE : server.SITE + p}</loc><lastmod>${today}</lastmod></url>`)
await writeFile(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await writeFile(resolve(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${server.SITE}/sitemap.xml\n`)

await writeFile(resolve(root, 'dist/llms.txt'), server.llmsTxt())

await rm(resolve(root, '.prerender'), { recursive: true, force: true })
console.log(`prerendered ${server.paths().length + 1} pages`)
