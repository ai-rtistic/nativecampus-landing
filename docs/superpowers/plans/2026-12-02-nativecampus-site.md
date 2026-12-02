# native campus 사이트 1판 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** nativecampus.com의 랜딩 1장과 검색 노출용 하위 페이지(약 25개)를 정적 HTML로 프리렌더하는 새 저장소를 만든다.

**Architecture:** Vite + React 18 SSR이다.
- HTML 틀 하나(`index.html`)와 `render(path)` 하나로 모든 주소를 그린다. 빌드 후 `scripts/prerender.mjs`가 `ROUTES`를 돌며 `dist/<path>.html`을 쓰고, 같은 목록으로 sitemap을 만든다.
- 상호작용 섹션(카탈로그 검색, 견적, 달력, 문의 폼)은 클라이언트에서 hydrate한다.
- 브랜드 스타일은 `brand-nativecampus`의 tokens.css와 bundle.css(`nc-` 클래스)를 복사해 그대로 쓰고, Tailwind v4는 배치용으로만 쓴다.

**Tech Stack:** Node ≥ 20.10, Vite 6, React 18, TypeScript 5, Tailwind v4(@tailwindcss/vite), vitest 3, Vercel 함수(`api/availability.ts`). 글꼴 서브셋에는 subset-font, harfbuzzjs, fontverter를 쓴다.

**Spec:** `docs/superpowers/specs/2026-12-02-nativecampus-site-design.md`

## Global Constraints

**경로**
- 루트는 `281-유쳐랜딩페이지/nativecampus-landing/`(새 git 저장소)이다. 아래 `$WS`는 `281-유쳐랜딩페이지/`다.
- 유쳐 저장소 `$WS/무제 폴더/`는 **읽기만** 한다. 파일 수정, git 쓰기 명령을 하지 않는다.

**git**
- 로컬 설정에 `user.name ai-rtistic`을 쓰고, 이메일은 유쳐 저장소 로컬 설정과 같은 noreply 주소를 쓴다.
- 커밋 메시지에 Co-Authored-By 줄을 넣지 않는다.
- 원격 추가, 푸시, Vercel·DNS 작업은 하지 않는다.

**표기**
- 이름은 소문자 `native campus`, 한글은 `네이티브캠퍼스`다. `Native Campus`, `Native campus`, `NATIVE`는 쓰지 않는다.
- 금지어: 원어민, 회화, 네이티브 스피커, 혁신적, 최고의, 대행, 솔루션, 에이전시. 느낌표와 이모지도 쓰지 않는다.

**고객사**
- 대기업만 실명으로 쓴다.
- 과정명과 수강생 이름은 쓰지 않는다.
- 숫자는 유쳐 원본 파일에 있는 것만 쓴다.
- 파트너 경유 건(삼성전자 DS부문, 코스맥스, 한국은행)은 만든 것을 과제 유형으로만 쓴다.
- 제한 고객(네이버페이, 삼성전자 DS부문, 코스맥스, 한국은행)은 교육 장소와 함께 쓰지 않는다.

**디자인**
- 색은 토큰 변수만 쓰고, 값을 직접 쓰지 않는다. 굵기는 650, 500, 400 셋이다. 그림자, 그라데이션, 기울임을 쓰지 않는다.
- 파란 버튼은 화면(섹션)당 하나다. 커서는 화면에 하나이고, 움직임 줄이기를 켠 사람에게는 멈춘다.
- 무대 문장은 가운데 정렬하고, 읽는 글은 왼쪽 정렬한다. 줄은 `word-break: keep-all`로 바꾼다.

**사이트 정보**
- `SITE = 'https://nativecampus.com'`
- 법정 고지: 네이티브컴퍼니(구 아이솔), 대표 이재준, 사업자번호 766-17-02203, 서울특별시 용산구 원효로 115, 070-4571-4871, contact@nativecampus.com
- 메일 주소는 개인정보처리방침과 푸터 사업자 줄에만 쓴다.

**견적 규칙**
- 강사 300,000원/시간, 튜터 100,000원/시간, 출강 하루 최소 4시간.
- 튜터 수: 15명까지 1명, 35명까지 2명, 그 위로는 15명마다 1명을 더한다.
- 한 차수는 80명까지다. 60명을 넘으면 차수를 고르게 한다. 비대면은 한 회차 15명이다.
- 출장비 하루 300,000원, 트랙 제작비 1,500,000원, AI 구독 실비는 '해당 시 별도' 문구로만 적는다.
- 금액은 VAT 별도로 보여 주고, VAT 포함(×1.1) 금액을 한 줄 덧붙인다.

## Review Focus

1. **견적 입력이 비거나 범위를 벗어날 때**(인원 0이나 빈칸, 1000명, 하루 0시간, 일수 0): 금액 대신 "인원과 시간을 넣어 주세요"를 보이고 NaN·음수를 내지 않는다. 인원은 1~1000, 일수는 1~20, 하루 시간은 1~8로 막는다. → Task 2 `quickEstimate` 테스트
2. **달력 API가 실패하거나 느릴 때**(로컬에 `AVAILABILITY_URL` 없음, 8초 시간 초과): 달력 대신 날짜를 직접 적는 칸이 나오고, 폼 제출은 막히지 않는다. → Task 4 `availabilityState` 테스트
3. **JS 없이 받은 HTML**(검색엔진, 네이버 수집기): 모든 페이지에 h1, 본문, 고유 title·description·canonical이 있다. hydrate할 때 경고가 없어야 한다(서버와 클라이언트의 첫 렌더가 같아야 한다). → Task 1·7 prerender 테스트
4. **폰 375px**: `stage-hero` 120px 문장이 넘치지 않고(`clamp`), 벤토는 2열, 사양서는 1열이 된다. → Task 3 CSS와 Task 8 미리보기 스크린샷
5. **구글폼 미연결 상태에서 제출**: 네트워크 요청이 나가지 않고 "문의 폼 연결 전입니다" 안내가 뜬다. 입력값은 지우지 않는다. → Task 4 `submitInquiry` 테스트

---

### Task 1: 저장소 뼈대 · 브랜드 자산 · SSR 프리렌더

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `vite.ssr.config.ts`, `index.html`, `.gitignore`, `vercel.json`
- Create: `src/main.tsx`, `src/entry-server.tsx`, `src/App.tsx`, `src/routes.ts`, `src/data/site.ts`
- Create: `scripts/prerender.mjs`, `scripts/prerender.test.ts`
- Copy:
  - `$WS/brand-nativecampus/design-system/tokens.css` → `src/styles/tokens.css` (`@font-face` 줄 삭제)
  - `$WS/brand-nativecampus/design-system/project/components/bundle.css` → `src/styles/bundle.css`
  - `$WS/brand-nativecampus/logos/final/native-campus*.svg`, `symbol-*.svg` → `public/logos/`
  - `$WS/brand-nativecampus/logos/favicon/*` (candidates 제외) → `public/`
  - `$WS/brand-nativecampus/assets/fonts/*` → `public/fonts/`

**Interfaces:**
- Produces:
  - `src/data/site.ts`:
    - `SITE: string`
    - `COMPANY: { name: '네이티브컴퍼니(구 아이솔)'; ceo; bizId; address; tel; email }`
    - `FORM: { action: string; fields: Record<'company'|'name'|'email'|'size'|'when'|'note'|'source', string> }`. `action`은 빈 문자열이다.
  - `src/routes.ts`:
    - `type Route = { path: string; title: string; description: string; jsonLd: object[]; render: () => JSX.Element }`
    - `ROUTES: Route[]`
    - `findRoute(path: string): Route | undefined`. 404 처리를 위한 것이다.
  - `src/entry-server.tsx`:
    - `render(path: string): { html: string; head: string }`. head는 title, meta description, canonical, og:*, JSON-LD script를 담는다.
    - `paths(): string[]`
  - `scripts/prerender.mjs`: `dist/index.html` 틀의 `<!--head-->`와 `<div id="root"></div>`를 채워 `dist/<path>.html`을 쓴다(`/`는 `dist/index.html`). 이어서 `dist/sitemap.xml`과 `dist/robots.txt`를 만든다. 404는 `dist/404.html`로 쓴다.

- [ ] **Step 1:** `git init`을 하고 로컬 git 설정을 넣는다. 설계 문서를 커밋한다: `docs: native campus 사이트 설계와 계획`.
- [ ] **Step 2:** `package.json`을 만든다.
  - scripts:
    - `dev`
    - `build` = `tsc -b && vite build && vite build --config vite.ssr.config.ts && node scripts/prerender.mjs`
    - `test` = `vitest run`
    - `catalog` = `python3 scripts/export-catalog.py`
    - `fonts` = `node scripts/subset-font.mjs`
  - 의존성 버전은 유쳐 `package.json`과 같게 둔다. gsap, lenis, playwright는 빼고 `npm install`한다.
- [ ] **Step 3:** 개발 서버 미들웨어를 만든다. 확장자가 없는 모든 GET 요청(`/cases/x`, `/courses` 등)을 `/index.html`로 돌린다. 클라이언트 `main.tsx`는 `location.pathname`으로 `findRoute`를 불러 hydrate한다.
- [ ] **Step 4: 실패하는 테스트를 쓴다.** `scripts/prerender.test.ts`는 `dist/`가 있을 때만 돈다(`describe.runIf(existsSync('dist/index.html'))`). 확인할 것:
  - `paths()`의 모든 경로에 대해 html 파일이 있다.
  - 각 파일의 `<title>`이 서로 다르다.
  - `<link rel="canonical" href="https://nativecampus.com{path}">`가 있다. `/`는 끝에 슬래시가 없는 `https://nativecampus.com`이다.
  - `<h1>`이 정확히 1개다.
  - `application/ld+json` 블록이 모두 `JSON.parse`된다.
  - `sitemap.xml`의 `<loc>` 개수가 `paths().length`와 같다.
- [ ] **Step 5:** 임시 라우트를 둔다. `/`에는 h1 "중간은 없습니다."만 두고 `/404`도 만든다. `npm run build && npm test`가 PASS해야 한다.
- [ ] **Step 6:** 커밋한다: `feat: 뼈대 — Vite·React SSR 프리렌더, 브랜드 토큰·로고·파비콘`

### Task 2: 데이터 — 카탈로그 · 견적 · 희망 일정

**Files:**
- Create: `scripts/export-catalog.py`. `$WS/catalog-build/catalog_data.py`를 import하고, 출력은 `src/data/catalog.gen.ts`다. 내보내는 칸, 트랙 목록, MODE 표, 참조 검사는 `$WS/catalog-build/export_ts.py`와 같게 둔다.
- Create: `src/data/catalog.ts`. 유쳐 `src/data/catalog.ts`에서 `CatalogModule`, `findModule`, `searchModules`, `TRACKS`만 옮기고 LEGACY 표는 뺀다.
- Create: `src/data/pricing.ts`. 유쳐 파일을 그대로 옮긴다.
- Create: `src/lib/estimate.ts`. 유쳐 파일을 그대로 옮기고 `compactionHint`는 유지한다.
- Create: `src/lib/quote.ts`.
- Create: `src/lib/availability.ts`. 유쳐 `src/estimate/availability.ts`를 그대로 옮긴다.
- Create: `api/availability.ts`. import 경로만 바꾼다.
- Create: `scripts/apps-script/availability.gs`. 그대로 옮긴다.
- Test: 유쳐 `src/lib/estimate.test.ts`와 `src/estimate/availability.test.ts`를 옮기고 `src/lib/quote.test.ts`를 새로 만든다.
- Modify: `vite.config.ts`에 유쳐의 `/api/availability` 개발 미들웨어를 넣는다. `.env.local`의 `AVAILABILITY_URL`을 쓴다.

**Interfaces:**
- Produces:
  - `src/lib/quote.ts`:
    - `type QuoteInput = { headcount: number; days: number; hoursPerDay: number; mode: 'onsite' | 'remote'; cohorts: number | null }`
    - `type Quote = { ok: true; total: number; withVat: number; tutors: number; cohorts: number; billableHours: number; minCharged: boolean; cohortChoices: { cohorts: number; size: number; total: number }[] } | { ok: false; reason: 'empty' | 'range' }`
    - `quoteFor(input: QuoteInput): Quote`. 내부에서 `estimate()`를 부르고, 세션은 하나(`kind: onsite→'lecture'`)만 넘긴다. build와 expenses는 0이다.
  - `src/data/catalog.ts`: `CATALOG`, `TRACKS`, `searchModules(q, pool?)`, `findModule(id)`

- [ ] **Step 1:** `npm run catalog`을 실행한다. `src/data/catalog.gen.ts`가 생기고, 그 안에 `"genai-basics"`가 있어야 한다.
- [ ] **Step 2: 실패하는 테스트를 쓴다.** `src/lib/quote.test.ts`:
  - `quoteFor({headcount:30, days:1, hoursPerDay:7, mode:'onsite', cohorts:null})` → `total 3_500_000`, `withVat 3_850_000`, `tutors 2`
  - `quoteFor({headcount:20, days:1, hoursPerDay:2, mode:'onsite', cohorts:null})` → `total 2_000_000`, `minCharged true`
  - `quoteFor({headcount:10, days:3, hoursPerDay:2, mode:'remote', cohorts:null})` → `total 1_800_000`, `tutors 0`
  - `quoteFor({headcount:100, days:1, hoursPerDay:7, mode:'onsite', cohorts:null})`
    - → `cohorts 2`, `tutors 3`, `total 8_400_000`
    - `cohortChoices`의 cohorts 값은 `[2,3]`이고, 3차수의 total은 `10_500_000`이다.
  - `quoteFor({headcount:0, ...})` → `{ok:false, reason:'empty'}`
  - `quoteFor({headcount:1001, ...})`, `hoursPerDay:9`, `days:21` → `{ok:false, reason:'range'}`
  - `quoteFor({headcount:NaN, ...})` → `{ok:false, reason:'empty'}`
- [ ] **Step 3:** `npm test -- quote`를 돌린다. FAIL해야 한다(모듈 없음).
- [ ] **Step 4:** `quoteFor`를 구현한다. 범위는 인원 1~1000, 일수 1~20, 하루 시간 1~8이다. `cohortChoices`는 `cohortOptions(headcount)`로 만들되, 비대면이면 빈 배열이다.
- [ ] **Step 5:** `npm test`를 돌린다. 옮겨 온 estimate·availability 테스트를 포함해 모두 PASS해야 한다.
- [ ] **Step 6:** 커밋한다: `feat: 카탈로그 생성기·견적 계산·희망 일정 API 이식`

### Task 3: 공통 틀 — 머리줄 · 푸터 · SEO 머리 · 표기 검사

**Files:**
- Create:
  - `src/components/Nav.tsx`
  - `src/components/Footer.tsx`
  - `src/components/Seo.ts`
  - `src/components/Reveal.tsx`: IntersectionObserver를 쓰고 `prefers-reduced-motion`을 지킨다.
  - `src/styles/site.css`: Tailwind import, 레이아웃, 반응형 `clamp`
  - `scripts/copy-lint.test.ts`
  - `public/favicon-blink.js`

**Interfaces:**
- Produces:
  - `src/components/Seo.ts`:
    - `headFor(route: Route): string`
    - `orgLd(): object`(Organization, name 'native campus', alternateName '네이티브캠퍼스', parentOrganization 네이티브컴퍼니)
    - `websiteLd(): object`
    - `breadcrumbLd(items: {name: string; path: string}[]): object`
    - `faqLd(items: {q: string; a: string}[]): object`
  - `<Page kind="stage"|"spec">` 래퍼: Nav, main, Footer.

- [ ] **Step 1: 실패하는 테스트를 쓴다.** `scripts/copy-lint.test.ts`가 `src/**/*.{ts,tsx}`의 문자열과 JSX 텍스트를 읽어 다음을 확인한다.
  - `/Native\s?[Cc]ampus|NATIVE/` 0건
  - 금지어 목록 0건
  - 느낌표 `!`가 한글 문장 안에 0건. 코드의 `!==`나 `!x`는 정규식 `/[가-힣.]\s*!/`로 걸러 낸다.
  - 이모지 범위 `\p{Extended_Pictographic}` 0건
- [ ] **Step 2:** Nav와 Footer를 만든다.
  - Nav: 로고 `native-campus.svg`, 링크(과정, 사례, 강사, 견적), 오른쪽 '커리큘럼 상담하기' 테두리 버튼. 파란 버튼은 각 섹션이 갖는다. 무대 위에서는 `-white` 로고를 쓴다.
  - Footer: `COMPANY` 한 줄, 개인정보처리방침 링크, `© 2026 네이티브컴퍼니`.
- [ ] **Step 3:** `npm test && npm run build`가 PASS해야 한다.
- [ ] **Step 4:** 커밋한다: `feat: 공통 머리줄·푸터·SEO 머리·표기 검사`

### Task 4: 랜딩 8개 섹션

**Files:**
- Create: `src/pages/Home.tsx`, `src/content/home.ts`(모든 랜딩 문구)
- Create: `src/sections/`
  - `StageHero.tsx`, `Statement.tsx`
  - `AudienceBento.tsx`, `CaseBento.tsx`
  - `CatalogExplorer.tsx`
  - `QuoteCalendar.tsx`
  - `Faq.tsx`
  - `Contact.tsx`
- Create: `src/lib/inquiry.ts`, `src/lib/inquiry.test.ts`

**Interfaces:**
- Consumes: `quoteFor`, `CATALOG/searchModules`, `Availability`/`dayStatus`/`monthCells`(Task 2), `FORM`(Task 1), `faqLd`(Task 3), 사례 카드 데이터 `CASES`(Task 5. 이 Task에서는 `src/content/cases/index.ts`의 `CASE_CARDS: {slug; company; line; stat?}[]`를 먼저 만들어 둔다).
- Produces:
  - `src/lib/inquiry.ts`:
    - `buildNote(note: string, quote: QuoteInput | null, days: string[], source: {page: string; cta: string}): string`
    - `submitInquiry(fields, fetcher = fetch): Promise<'sent' | 'not-connected'>`. `FORM.action`이 비면 fetch를 부르지 않고 `'not-connected'`를 돌려준다.
    - `availabilityState(res: Response | null): 'calendar' | 'manual'`

- [ ] **Step 1: 실패하는 테스트를 쓴다.** `inquiry.test.ts`:
  - action이 빈 FORM이면 `submitInquiry`가 `'not-connected'`이고 fetcher가 0회 불린다.
  - action이 있으면 fetcher가 `mode: 'no-cors'` POST로 1회 불리고 `'sent'`를 돌려준다.
  - `buildNote('교육 문의', {headcount:30,...}, ['2027-01-12'], {page:'/', cta:'hero'})`에 `30명`, `1월 12일(화)`, `유입: / · hero`가 들어 있다.
  - `availabilityState(null)` → `'manual'`, 502 응답 → `'manual'`, 200 + 올바른 JSON → `'calendar'`
- [ ] **Step 2:** `npm test -- inquiry`를 돌린다. FAIL해야 한다. 이어서 구현하고 PASS를 확인한다.
- [ ] **Step 3:** 섹션 8개를 설계 6.1 표대로 만든다. 고정 문구는 다음과 같다.
  - **1 무대 첫 화면:** 라벨 `AI 기업교육`, h1 `중간은 없습니다.` + `<span class="nc-cursor nc-cursor--once">`, 받침 `현업 강사가 귀사 담당자와 직접 커리큘럼을 짭니다.`, 파란 버튼 `커리큘럼 상담하기`(→#contact)
  - **2 무대 선언:** `세 사람이 아닙니다. 한 사람입니다.` / `상담하는 사람, 짜는 사람, 가르치는 사람.`
  - **4 과정 카탈로그:** 제목 `과정표는 메뉴가 아닙니다.` / `출발점입니다. 귀사에 맞게 다시 짭니다.`
  - **8 문의:** `그리고 하나 더.` + 받침 한 줄(가장 좋은 이야기: 상담한 사람이 그대로 가르친다) + 폼
  - 숫자 칸 하나: `50곳 이상` / `2025~2026년 함께한 기업·기관`. 출처는 유쳐 `instructor.ts historyNote`다.
  - 고객사 실명 칸: 유쳐 `instructor.ts history`에서 대기업만 쓴다. 회사명만 쓰고 과정 성격은 쓰지 않는다.
- [ ] **Step 4:** 견적 섹션을 만든다.
  - 입력 4칸(인원, 일수, 하루 시간, 출강/비대면)과, 60명을 넘으면 나오는 차수 칩.
  - 결과: 'VAT 별도 ○○원', 'VAT 포함 ○○원', 최소 과금 안내, '지방 출장비·직무 트랙 제작비·AI 구독 실비는 해당 시 별도', '일정·장소·보안 요건에 따라 조정될 수 있습니다'.
  - 달력: 날짜를 3개까지 고른다. 실패하면 날짜를 직접 적는 칸이 나온다.
  - '이 조건으로 문의하기' 버튼이 값을 폼으로 넘긴다.
- [ ] **Step 5:** `npm run build`를 하고 `dist/index.html`을 확인한다. 8개 섹션의 문구가 HTML 안에 있고, FAQPage JSON-LD가 있어야 한다. `npm test`도 PASS해야 한다.
- [ ] **Step 6:** 커밋한다: `feat: 랜딩 8개 섹션 — 무대·벤토·카탈로그·견적·달력·문의`

### Task 5: 사례 목록 · 사례 상세 9편

**Files:**
- Create: `src/content/cases/<slug>.ts` × 9(slug는 유쳐와 같다), `src/content/cases/index.ts`
- Create: `src/pages/CaseList.tsx`, `src/pages/CaseDetail.tsx`
- Create: `scripts/facts.test.ts`

**Interfaces:**
- Produces:
  - `type Case = { slug; company; industry; partner: boolean; title; description; headline; tags: string[]; facts: {who; when; size; format}; background: string[]; approach: string[]; made: {name: string; text: string}[]; numbers: {n: string; label: string}[]; next?: string; faq: {q; a}[]; related: string[]; course: string }`
  - `CASES: Case[]`, `CASE_CARDS`
- 상세 블록 순서: 태그 → h1(회사 + 결과) → 개요 FactList → 배경 → 짠 방식 → 만든 것 → 숫자 → 다음 → FAQ → 문의 버튼 → 관련 사례 3. JSON-LD는 Article과 BreadcrumbList다.

- [ ] **Step 1: 실패하는 테스트를 쓴다.** `scripts/facts.test.ts`: 사례마다 새 글(`src/content/cases/<slug>.ts`)에 나오는 모든 숫자 토큰(`/\d[\d,.]*/`)이 유쳐 원본(`$WS/무제 폴더/src/cases/cases.ts` + `stories/<slug>.ts`)에도 있어야 한다. 연도, 월, 날짜도 원본에 있어야 한다. 원본 폴더가 없으면 skip한다.
- [ ] **Step 2:** 9편을 새 말투로 다시 쓴다. 사실은 원본에서 가져오고, 문장은 새로 쓴다.
  - 문장은 키노트식으로 짧게 쓴다. 한 문장에 생각 하나, 쉼표로 길게 잇지 않는다.
  - `partner: true`이면 `made`에 과제 유형만 쓴다.
  - title은 `{회사} AI 교육 사례 — {결과 한 줄} | native campus`로 쓴다.
- [ ] **Step 3:** `npm test`를 돌린다. facts와 copy-lint가 PASS해야 하고, FAIL이 나면 원본에 없는 숫자를 지운다.
- [ ] **Step 4:** `npm run build`를 하고 `dist/cases/*.html`이 10개인지 확인한다. 커밋한다: `feat: 사례 목록·상세 9편`

### Task 6: 과정 페이지 10개 + 강사 소개 · 개인정보처리방침

**Files:**
- Create: `src/content/courses/*.ts`
  - 대상별 5개: `all-employees`, `new-hire`, `job-specific`, `leaders`, `project`
  - 주제·도구별 4개: `ai-agent`, `claude`, `chatgpt`, `vibe-coding`
  - 목록 1개: `index`
- Create: `src/pages/CourseList.tsx`, `CourseDetail.tsx`, `Modules.tsx`, `About.tsx`, `Privacy.tsx`, `NotFound.tsx`
- Copy: `$WS/무제 폴더/public/assets/instructor/lee-jaejun*.jpg` → `public/images/`

**Interfaces:**
- Consumes: `CATALOG`, `findModule`, `CASES`
- Produces:
  - `type Course = { slug; title; description; h1; kicker; answer: string; fits: string[]; moduleIds: string[]; plans: {name; detail}[]; caseSlugs: string[]; faq: {q; a}[]; related: string[] }`
  - 과정 페이지 JSON-LD: Course(provider는 orgLd), FAQPage, BreadcrumbList
  - About: ProfilePage(mainEntity Person: name 이재준, jobTitle '네이티브컴퍼니 대표 — 기업 AI 교육', worksFor 네이티브컴퍼니, image)

- [ ] **Step 1:** 과정 9편을 쓴다.
  - 대상별 5편: 유쳐 `src/courses/audiences.ts`의 사실(대상, 모듈, 구성 예시, 사례)을 새 문장으로 쓴다.
  - 주제·도구별 4편: 카탈로그 태그 검색(`searchModules('에이전트')`, `'Claude'`, `'ChatGPT GPTs'`, `'바이브코딩'`)으로 모듈을 고른다. 사례는 그 도구를 쓴 것만 링크한다. 원본에 없는 사실은 쓰지 않는다.
  - `moduleIds`는 모두 `findModule`로 찾아져야 한다. 테스트로 확인한다: `src/content/courses/courses.test.ts`.
- [ ] **Step 2:** `/courses/modules`를 만든다. 트랙별 전체 모듈 표에 검색을 두고, CatalogExplorer를 다시 쓴다.
- [ ] **Step 3:** 강사 소개를 만든다. 내용은 `instructor.ts`의 경력(첫 줄은 바꾼다), 강의 이력(회사와 기간만), 연구, 사진이다.
- [ ] **Step 4:** 개인정보처리방침을 만든다. 유쳐 `public/privacy.html`의 항목 구조를 따르되, 처리자와 연락처는 `COMPANY`로 쓰고 수집 항목은 문의 폼 항목에 맞춘다.
- [ ] **Step 5:** 확인한다. `npm test`와 `npm run build`가 PASS하고 `paths()`가 약 25개여야 한다.
  - `/`, `/cases`, 사례 9, `/courses`, 과정 9, `/courses/modules`, `/about`, `/privacy`, `/404`이다.
  - sitemap에서는 `/404`를 뺀다. prerender 테스트의 sitemap 개수 비교도 404를 빼고 한다.
- [ ] **Step 6:** 커밋한다: `feat: 과정 페이지 10개·강사 소개·개인정보처리방침`

### Task 7: 노출 마무리 — llms.txt · 글꼴 서브셋 · 배포 전 점검표

**Files:**
- Create: `scripts/subset-font.mjs`. 유쳐 `scripts/subset-estimate-font.mjs`의 'site' 대상만 옮긴다.
  - 글꼴 이름은 `Native Campus Sans`, PostScript 이름은 `NativeCampusSans`다.
  - 대상 파일은 `src/**`다.
  - OFL 이름 바꾸기와 `public/fonts/OFL.txt`는 그대로 둔다.
- Create: `src/styles/fonts.css`(생성), `public/llms.txt`(prerender가 ROUTES와 COMPANY로 만든다), `README.md`(작업 흐름과 배포 전 점검 목록)
- Test: `scripts/fonts.test.ts`는 빌드된 HTML의 모든 글자가 서브셋에 있는지 본다(유쳐 `fonts-site.test.ts` 방식).

- [ ] **Step 1:** `npm run fonts`를 실행한다. `public/fonts/NativeCampusSans.woff2`가 생기고, 크기는 400KB 아래여야 한다.
- [ ] **Step 2:** 확인한다. `npm run build && npm test`가 PASS하고, `dist/llms.txt`와 `dist/robots.txt`(Sitemap 줄 포함)가 있어야 한다.
- [ ] **Step 3:** README에 배포 전 점검 목록을 적는다.
  - 구글폼 action과 entry id 입력(`src/data/site.ts`)
  - contact@nativecampus.com 수신 확인
  - Vercel 환경변수 `AVAILABILITY_URL`
  - 가비아 DNS
  - Search Console과 네이버 서치어드바이저 등록
- [ ] **Step 4:** 커밋한다: `feat: 글꼴 서브셋·llms.txt·배포 전 점검표`

### Task 8: 미리보기 · 오너 확인

- [ ] **Step 1:** `.claude/launch.json`에 `nativecampus` 설정을 둔다(`npm run dev`, 포트 5180).
- [ ] **Step 2:** 브라우저 미리보기로 `/`, `/cases/hanwha-solutions`, `/courses/claude`, `/about`을 데스크톱과 375px에서 본다.
  - 콘솔 오류가 0건이어야 한다. hydrate 경고가 없어야 한다.
  - 견적: 30명·1일·7시간을 넣으면 3,500,000원 / 3,850,000원이 나와야 한다.
  - 폼을 제출하면 '연결 전' 안내가 떠야 한다.
- [ ] **Step 3:** 스크린샷을 오너에게 보내고 승인을 받는다. 승인 전에는 원격 저장소와 배포를 건드리지 않는다.
