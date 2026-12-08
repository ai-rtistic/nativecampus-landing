/// <reference types="vite/client" />
/**
 * 방문 분석 + 문의 출처 기록 (2026-12-08, 유쳐 사이트 2026-11-30판을 옮김)
 * - Vercel Web Analytics: 배포본에서만 스크립트를 붙인다(개발 서버엔 /_vercel 경로가 없다). 쿠키를 쓰지 않는다.
 * - 문의 출처: 처음 들어온 경로(직전 사이트 · 처음 본 페이지 · utm)를 이 브라우저에 남겨 두었다가,
 *   문의 폼을 보낼 때 문의 내용 끝에 한 줄로 붙인다 — 문의가 검색에서 왔는지 알 수 있게.
 *   직전 사이트는 도메인만 남긴다(검색어 · 주소 뒤 값은 남기지 않는다).
 */
const KEY = 'nativecampus:first-visit'

type Visit = { from: string; page: string; utm: string; date: string }

declare global {
  interface Window {
    va?: (...args: unknown[]) => void
    vaq?: unknown[][]
  }
}

function loadAnalytics() {
  if (!import.meta.env.PROD || document.querySelector('script[data-va]')) return
  window.va = window.va || ((...args: unknown[]) => { (window.vaq = window.vaq || []).push(args) })
  const s = document.createElement('script')
  s.defer = true
  s.src = '/_vercel/insights/script.js'
  s.dataset.va = ''
  document.head.appendChild(s)
}

function recordFirstVisit() {
  try {
    if (localStorage.getItem(KEY)) return
    let from = ''
    if (document.referrer) {
      const host = new URL(document.referrer).hostname
      // 사이트 안에서 넘어왔는데 기록이 없으면(저장소를 지웠거나 막힘) 출처를 모른다
      from = host === location.hostname ? '(사이트 안)' : host
    }
    const q = new URLSearchParams(location.search)
    const utm = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => q.get(k))
      .filter(Boolean)
      .join(' / ')
    const ad = q.has('gclid') ? '구글 광고' : q.has('n_media') || q.has('NaPm') ? '네이버 광고' : ''
    const visit: Visit = {
      from,
      page: location.pathname,
      utm: [ad, utm].filter(Boolean).join(' · '),
      date: new Date().toLocaleDateString('sv-SE'), // 이 브라우저 시간대 기준 YYYY-MM-DD
    }
    localStorage.setItem(KEY, JSON.stringify(visit))
  } catch {
    // 저장소가 막힌 브라우저 — 기록 없이 넘어간다
  }
}

/** 진입점(main.tsx)에서 한 번 부른다 */
export function startVisitTracking() {
  if (typeof window === 'undefined') return
  loadAnalytics()
  recordFirstVisit()
}

/** 도메인 → 사람이 읽는 이름 (모르는 곳은 도메인 그대로) */
export function sourceName(host: string): string {
  if (!host) return '직접 방문 · 북마크 · 메신저 링크'
  if (host === '(사이트 안)') return '알 수 없음'
  if (/chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google|claude\.ai|copilot\.microsoft\.com/.test(host)) return `AI 검색 (${host})`
  if (/(^|\.)google\./.test(host)) return '구글 검색'
  if (/^(m\.)?search\.naver\.com$/.test(host)) return '네이버 검색'
  if (host.endsWith('blog.naver.com')) return '네이버 블로그'
  if (host.endsWith('cafe.naver.com')) return '네이버 카페'
  if (host.endsWith('naver.com')) return `네이버 (${host})`
  if (host.endsWith('daum.net')) return `다음 (${host})`
  if (host.endsWith('bing.com')) return '빙 검색'
  if (/linkedin\.com|lnkd\.in/.test(host)) return '링크드인'
  if (/kakao/.test(host)) return `카카오 (${host})`
  return host
}

/** 문의 내용 끝에 붙일 한 줄 — 기록이 없으면 빈 문자열 */
export function visitSourceLine(): string {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return ''
    const v = JSON.parse(raw) as Visit
    const extra = v.utm ? ` · ${v.utm}` : ''
    return `[유입 경로] ${sourceName(v.from)}${extra} → 처음 본 페이지 ${v.page} (${v.date})`
  } catch {
    return ''
  }
}
