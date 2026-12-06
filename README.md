# native campus 사이트 (nativecampus.com)

기업 맞춤 AI 교육 브랜드 **native campus**(네이티브캠퍼스)의 사이트입니다. 랜딩 1장과 검색 노출용 하위 페이지(사례 9, 과정 10, 강사 소개 등)를 정적 HTML로 프리렌더합니다.

- 설계: `docs/superpowers/specs/2026-12-02-nativecampus-site-design.md`
- 디자인: 작업공간 `brand-nativecampus/`의 브랜드 가이드 1판. 토큰과 부품 CSS는 `src/styles/tokens.css`, `src/styles/bundle.css`로 복사해 쓴다.
- 유쳐(www.uture.kr) 저장소 `../무제 폴더/`와는 별개다. 그쪽은 읽기만 한다.

## 작업 흐름

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버. `/cases/x`, `/courses/x` 같은 주소도 그대로 열린다. |
| `npm test` | 견적 계산, 달력, 문의, 구조화 데이터, 표기 검사, 사례·과정 사실 대조, 빌드 산출물 검사 |
| `npm run build` | 타입 검사 → 클라이언트 빌드 → SSR 빌드 → `scripts/prerender.mjs` |
| `npm run catalog` | 작업공간 `catalog-build/catalog_data.py` → `src/data/catalog.gen.ts` |
| `npm run fonts` | 화면에 쓰는 글자만 담은 부분 글꼴(`public/fonts/NativeCampusSans.woff2`, 약 130KB)과 `src/styles/fonts.css`를 다시 만든다. 문구를 바꾸고 `scripts/fonts.test.ts`가 실패하면 돌린다. |
| `npm run og` | 공유 카드 그림(`public/og/default.png`, 사례 사진 카드 `public/og/cases/<slug>.jpg`)을 다시 만든다. 사례 사진을 바꾸면 돌린다. |
| `npm run indexnow` | 배포가 끝난 뒤 실행. 실제 사이트 sitemap의 주소를 네이버·Bing(IndexNow)에 새로 수집해 달라고 보낸다. `-- /cases/x`처럼 일부만 보낼 수 있다. |

- 빌드하면 `dist/`에 페이지마다 HTML이 생기고, `sitemap.xml`, `robots.txt`, `llms.txt`도 같은 주소 목록으로 만들어진다.
- 문의를 보내면 `/thanks`(접수 완료)로 옮긴다. Google Ads 전환 주소다. 프리렌더는 하지만 noindex이고 sitemap·rss·llms.txt·IndexNow에서 빠진다(`src/routes.tsx`의 `UNLISTED`).
- sitemap `lastmod`와 사례 글의 발행·수정일은 페이지 내용 파일(`src/routes.tsx`의 `sources`)의 git 기록에서 읽는다. 새 페이지를 만들면 `sources`를 적는다.
- 브랜드 정의 문장(`BRAND_DEF`, `src/data/site.ts`)은 푸터·구조화 데이터·llms.txt가 함께 쓴다.
- 산출물 검사 테스트(`scripts/prerender.test.ts`, `scripts/fonts.test.ts`)는 `dist/`를 읽는다. 빌드한 뒤에 `npm test`를 돌린다.

## 어디를 고치나

| 무엇 | 파일 |
| --- | --- |
| 사이트 주소, 법정 고지, 문의 폼 | `src/data/site.ts` |
| 랜딩 문구 | `src/content/home.ts` |
| 사례 9편 | `src/content/cases/<slug>.ts`. 숫자는 유쳐 원본에 있는 것만 넣는다. `scripts/facts.test.ts`가 대조한다. |
| 과정 페이지 9개 | `src/content/courses/<slug>.ts` |
| 강사 소개 | `src/content/about.ts` |
| 견적 단가 | `src/data/pricing.ts` |
| 페이지 목록, 제목, 구조화 데이터 | `src/routes.tsx` |

## 지켜야 할 규칙

- 이름은 언제나 소문자 `native campus`, 한글은 `네이티브캠퍼스`로 쓴다.
- 금지어: 원어민, 회화, 대행, 솔루션, 혁신적, 최고의, 에이전시. 느낌표와 이모지도 쓰지 않는다. `scripts/copy-lint.test.ts`가 검사한다.
- 고객사 표기:
  - 대기업만 실명으로 쓴다.
  - 과정명과 수강생 이름은 쓰지 않는다.
  - 파트너 경유 건(삼성전자 DS부문, 코스맥스, 한국은행)은 과제 유형만 쓴다.
  - 제한 고객(네이버페이, 삼성전자 DS부문, 코스맥스, 한국은행)은 교육 장소를 쓰지 않는다.
- 유쳐 문장을 그대로 옮기지 않는다. 두 사이트가 같은 글로 보이면 검색에서 새 사이트가 밀린다.
- 커밋 작성자는 GitHub `ai-rtistic`이다(이 저장소 로컬 git 설정). 커밋 메시지에 Co-Authored-By 줄을 넣지 않는다. 푸시 전에 오너 확인을 받는다.

## 배포 전 점검 목록

아래가 끝나기 전에는 공개하지 않는다.

1. **문의 폼**: native campus 전용 구글폼을 만들고 `formResponse` 주소와 entry id 7개를 `src/data/site.ts`의 `FORM`에 넣는다. 항목은 회사, 이름, 이메일, 인원, 희망 시기, 내용, 유입 경로다. 비어 있으면 제출해도 '연결 전' 안내만 뜬다.
2. **메일**: contact@nativecampus.com으로 메일이 실제로 들어오는지 확인한다. nativecampus.com의 MX 설정이 필요하다. 이 주소는 개인정보처리방침과 푸터에 적혀 있다.
3. **희망 일정 달력**: 오늘부터 90일, 주말·공휴일만 닫는다. 오너 캘린더로 날짜를 닫던 `AVAILABILITY_URL`(Apps Script)은 2026-12-06에 뺐다. 강사 일정이 네이티브오피스에 모이면 '배정 가능한 강사가 없는 날'만 닫는 방식으로 되살린다.
4. **저장소와 배포**: GitHub 저장소 생성 → Vercel 프로젝트 연결(빌드 `npm run build`, 출력 `dist`) → 가비아 DNS로 nativecampus.com 연결. 모두 오너 승인 뒤에 한다.
5. **검색 등록**: Google Search Console과 네이버 서치어드바이저에 사이트를 등록하고 sitemap을 제출한다. 소유 확인 태그는 `index.html` 머리에 넣는다.
6. **개인정보처리방침 검토**: 문의 응답이 구글폼(Google)에 저장되므로, 처리 위탁·국외 이전 고지가 필요한지 확인한다. 지금 문안은 유쳐와 같이 '위탁 없음'으로 되어 있다.
