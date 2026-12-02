/**
 * GET /api/availability — 희망 일정 달력의 마감 날짜 (2026-11-06).
 * 원본은 Apps Script 웹 앱(scripts/apps-script/availability.gs)이고 주소는 AVAILABILITY_URL. 일정 제목은 그쪽에서부터 들어오지 않는다.
 * 응답이 느릴 수 있어 CDN에 10분 캐시한다. 실패는 캐시하지 않고, 화면은 날짜를 직접 적는 칸으로 바뀐다.
 */
import { readAvailability } from '../src/lib/availability.js'

// @types/node 없이 쓰려고 필요한 만큼만 선언
declare const process: { env: Record<string, string | undefined> }

const TIMEOUT_MS = 8000

const json = (status: number, body: unknown, cache = 'no-store') =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': cache } })

export async function GET(): Promise<Response> {
  const url = process.env.AVAILABILITY_URL
  if (!url) {
    console.error('[availability] AVAILABILITY_URL is not set')
    return json(503, { error: 'unavailable' })
  }
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
    const data = res.ok ? readAvailability(await res.json()) : null
    if (!data) {
      console.warn('[availability] bad response', res.status)
      return json(502, { error: 'upstream_failed' })
    }
    return json(200, data, 'public, s-maxage=600, stale-while-revalidate=3000')
  } catch (err) {
    console.warn('[availability] fetch failed', err instanceof Error ? err.name : 'unknown')
    return json(502, { error: 'upstream_failed' })
  }
}
