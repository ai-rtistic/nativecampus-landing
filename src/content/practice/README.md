# 크롤링 연습용 가상 쇼핑몰 (/practice/shop)

유튜브 3편 실습 3(Claude in Chrome으로 수집하고, 그 순서를 수집 프로그램으로 만들기)의 대상 페이지다.
실제 쇼핑몰은 약관 문제가 있고 화면이 바뀌면 실습이 깨지므로, 바뀌지 않는 우리 페이지를 쓴다.

## 주소

| 주소 | 화면 |
| --- | --- |
| `/practice/shop` | 전체 상품 1쪽 (한 쪽에 12개) |
| `/practice/shop/page/2` | 전체 상품 2쪽 |
| `/practice/shop/category/<분류>` | 분류별 목록 — 주방 `kitchen`, 욕실 `bathroom`, 수납 `storage`, 세탁·청소 `laundry`, 향·소품 `fragrance` |
| `/practice/shop/products/<상품코드 소문자>` | 상품 상세 + 리뷰 1쪽(최신 10개) |
| `/practice/shop/products/<상품코드 소문자>/reviews/2` | 리뷰 2쪽부터 (상세 화면 그대로, 리뷰만 다음 10개) |
| `/practice/shop/search?q=<검색어>` | 검색 결과 |

- 목록·분류·쪽·상세는 프리렌더한 HTML이다. 검색만 정적 사이트라 브라우저가 `?q=`를 읽어 그린다.
- 수집할 때 쓰기 좋은 표지: 카드 `li.shop-card[data-code]`, 이름 `.shop-card__name`, 판매가 `.shop-price__now[data-price]`, 정가 `.shop-price__list`, 할인율 `.shop-price__off`, 품절 `.shop-badge`, 평균 별점 `.shop-card__rating`, 리뷰 수 `.shop-card__reviews`, 상세 표 `table.shop-spec`, 별점별 리뷰 수 `li.shop-dist__row[data-star] .shop-dist__count`, 리뷰 쪽 넘김 `nav.shop-pager a[rel=next]`, 리뷰 `li.shop-review[data-rating]`(작성자 `.shop-review__author`, 날짜 `time.shop-review__date`, 내용 `.shop-review__body`).
- 검색에는 내보내지 않는다(noindex, sitemap·rss·llms.txt 밖). robots.txt로 막지는 않는다. 사이트 메뉴에도 없다.
- 방문 분석(Vercel Analytics)은 탭마다 `/practice/shop` 한 번, `/practice/shop/partner` 한 번만 센다(2026-12-13, `src/lib/visit.ts`). 상품·리뷰 쪽은 따로 세지 않는다. 셀레늄·플레이라이트 프로그램은 Vercel 스크립트가 거른다.

## 파트너센터 발주 등록 (/practice/shop/partner)

입력 자동화 실습 대상 — 엑셀(발주입력목록.xlsx)을 보고 발주를 옮겨 치는 일을 프로그램이 대신한다. 쇼핑몰 머리줄의 '파트너센터' 링크로 들어간다.
입력은 서버로 보내지 않고 이 브라우저의 localStorage(`borum-partner-orders`)에만 쌓인다. 개인정보·로그인 칸은 없다. 정의는 `partner.ts`.

| 칸 | id | name | 종류 | 허용 값 |
| --- | --- | --- | --- | --- |
| 분류 | `po-category` | `category` | 드롭다운 | 주방, 욕실, 수납, 세탁·청소, 향·소품 |
| 상품 | `po-product` | `product` | 드롭다운 | 고른 분류의 상품만. 값은 상품코드(BR-001), 보이는 글은 '상품명 (BR-001)'. 분류를 고르기 전엔 막혀 있다 |
| 수량 | `po-quantity` | `quantity` | 숫자 | 1~999 정수. 벗어나면 빨간 오류 `#po-quantity-error` |
| 입고 희망일 | `po-date` | `date` | 날짜 | YYYY-MM-DD (범위 제한 없음) |
| 창고 | `po-warehouse-1`~`3` (묶음 `fieldset#po-warehouse`) | `warehouse` | 라디오 | 김포 물류센터, 이천 물류센터, 양산 물류센터 |
| 긴급 | `po-urgent` | `urgent` | 체크박스 | 체크 = 긴급 |
| 메모 | `po-memo` | `memo` | 여러 줄 글 | 100자까지, 비워도 됨 |

- 버튼: 등록 `#po-submit` → 페이지 안 확인 창 `#po-confirm`("등록하시겠습니까?") → 확인 `#po-confirm-ok` / 취소 `#po-confirm-cancel`. 브라우저 기본 alert/confirm은 쓰지 않는다(Claude in Chrome 조작이 막힌다).
- 완료 안내: `#po-toast`("등록했습니다. 발주번호 PO-0001"). 등록하면 폼이 비워지고 분류 칸으로 돌아간다.
- 오류 문구: `#po-<칸>-error` (category, product, quantity, date, warehouse, memo).
- 등록 내역: `table#po-history`, 줄마다 `tr[data-no]` — 발주번호·등록 시각·분류·상품코드·상품명·수량·입고 희망일·창고·긴급('예' 또는 빈칸)·메모. 비우기 `#po-clear` → 같은 확인 창.

## 사진과 리뷰

- 상품 사진: `public/practice/products/<상품코드 소문자>.jpg` (800×800). Codex CLI(`codex exec -m gpt-6.1-sol`)로 만들었다 — 따뜻한 흰 배경, 글자·로고 없음. 상품을 더하면 같은 방식으로 한 장 더 만든다. 사진이 없으면 테스트가 멈춘다.
- 첫 화면 배너: `public/practice/banner.jpg` (1800×600, 같은 방식).
- 리뷰: `reviews.csv`(상품코드·작성자·별점·작성일·내용). 작성자는 가려 쓴 가상 아이디. 상품 카드의 평균 별점과 리뷰 수는 이 파일에서 계산한다.

## 상품 바꾸기

`products.csv` 한 파일이다. 실습 자료의 `상품목록.csv`를 그대로 덮어쓰고 `npm run fonts && npm run build && npx vitest run`.

- 머리줄 이름으로 칸을 찾는다. 꼭 있어야 할 칸: 상품명, 카테고리, 판매가(또는 가격·단가).
- 있으면 쓰는 칸: 상품코드, 정가, 재고(`품절` 또는 `0`이면 품절), 설명.
- 상품코드가 없으면 `P-1001`부터 붙인다. 코드가 겹치거나 가격이 숫자가 아니면 빌드가 멈춘다.
- 위 표에 없는 분류 이름은 주소가 `cat-<순서>`가 된다. 영문 주소를 원하면 `shop.ts`의 `CATEGORY_SLUGS`에 더한다.
- 쇼핑몰 이름은 `shop.ts`의 `SHOP.name` — 실습 데이터의 가상 회사 이름 '보름살림'.
- 한 번 공개한 뒤에는 화면 구성(class 이름·주소 규칙)을 바꾸지 않는다. 영상 속 수집 프로그램이 깨진다.
- 가격은 가상 상품 가격만. 교육비·단가, 실제 회사·브랜드 이름은 넣지 않는다.
