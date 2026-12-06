/**
 * 검색엔진에 "이 페이지들 새로 수집해 주세요" 알리기 — IndexNow (2026-12-04, 유쳐 저장소 scripts/indexnow.mjs와 같은 방식)
 * 네이버 서치어드바이저·Bing(ChatGPT 검색이 쓰는 색인)·Yandex 등이 받는다.
 *
 * 실행: npm run indexnow                    (배포된 sitemap.xml의 모든 주소)
 *       npm run indexnow -- /courses /cases/sk-es   (일부만)
 *       npm run indexnow -- --recent 2           (sitemap lastmod가 최근 2일 안인 주소만 — .github/workflows/indexnow.yml이 매일 돌린다)
 * 배포가 끝난 뒤에 실행한다 — 검색엔진이 public/<키>.txt를 실제 사이트에서 확인하고, 주소 목록도 실제 sitemap에서 읽는다.
 * 키는 공개 파일이라 비밀이 아니다(소유 확인용). 바꾸려면 파일을 새 32자리 hex 이름으로 교체한다.
 */
import { readdirSync } from 'node:fs'

const HOST = 'nativecampus.com'
const keyFile = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('public/<32자리 hex>.txt 키 파일이 없습니다')
const key = keyFile.replace('.txt', '')

const live = await fetch(`https://${HOST}/${keyFile}`)
if (!live.ok || (await live.text()).trim() !== key) throw new Error(`https://${HOST}/${keyFile} 이 아직 없습니다 — 배포 뒤에 실행하세요`)

const args = process.argv.slice(2)
const recentAt = args.indexOf('--recent')
const recentDays = recentAt >= 0 ? Number(args.splice(recentAt, 2)[1]) : 0
if (recentAt >= 0 && !(recentDays > 0)) throw new Error('--recent 뒤에 일수를 적으세요 (예: --recent 2)')
const fromArgs = args.map((p) => `https://${HOST}${p === '/' ? '' : p.startsWith('/') ? p : `/${p}`}`)
const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
// <url><loc>…</loc><lastmod>YYYY-MM-DD</lastmod></url> — --recent면 lastmod가 기준일(한국 시각) 이후인 것만
const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }))
const since = new Date(Date.now() + 9 * 3600_000 - recentDays * 86400_000).toISOString().slice(0, 10)
const fromSitemap = entries.filter((e) => !recentDays || e.lastmod >= since).map((e) => e.loc)
const urlList = fromArgs.length ? fromArgs : fromSitemap

const body = JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList })
const ENDPOINTS = ['https://searchadvisor.naver.com/indexnow', 'https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']

console.log(`${urlList.length}개 주소`)
if (!urlList.length) {
  console.log(`최근 ${recentDays}일 안에 바뀐 주소가 없어 보내지 않습니다`)
  process.exit(0)
}
for (const url of ENDPOINTS) {
  const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body })
  // 200·202 = 받음. 403 = 키 파일을 못 찾음(배포 전), 422 = 주소가 host와 다름, 429 = 너무 자주 보냄
  console.log(`${res.status} ${url}${res.ok ? '' : ` — ${(await res.text()).slice(0, 200)}`}`)
  if (!res.ok) process.exitCode = 1
}
