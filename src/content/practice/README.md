# 크롤링 연습용 가상 쇼핑몰 (/practice/shop)

유튜브 3편 실습 3(Claude in Chrome으로 수집하고, 그 순서를 수집 프로그램으로 만들기)의 대상 페이지다.
실제 쇼핑몰은 약관 문제가 있고 화면이 바뀌면 실습이 깨지므로, 바뀌지 않는 우리 페이지를 쓴다.

## 주소

| 주소 | 화면 |
| --- | --- |
| `/practice/shop` | 전체 상품 1쪽 (한 쪽에 12개) |
| `/practice/shop/page/2` | 전체 상품 2쪽 |
| `/practice/shop/category/<분류>` | 분류별 목록 — 문구 `stationery`, 주방 `kitchen`, 디지털 `digital`, 생활 `living`, 간식 `snack` |
| `/practice/shop/products/<상품코드 소문자>` | 상품 상세 |
| `/practice/shop/search?q=<검색어>` | 검색 결과 |

- 목록·분류·쪽·상세는 프리렌더한 HTML이다. 검색만 정적 사이트라 브라우저가 `?q=`를 읽어 그린다.
- 수집할 때 쓰기 좋은 표지: 카드 `li.shop-card[data-code]`, 이름 `.shop-card__name`, 판매가 `.shop-price__now[data-price]`, 정가 `.shop-price__list`, 할인율 `.shop-price__off`, 품절 `.shop-badge`, 상세 표 `table.shop-spec`.
- 검색에는 내보내지 않는다(noindex, sitemap·rss·llms.txt 밖). robots.txt로 막지는 않는다. 사이트 메뉴에도 없다.
- 방문 분석(Vercel Analytics)에서 뺀다 — 수집 프로그램이 되풀이해 연다.

## 상품 바꾸기

`products.csv` 한 파일이다. 실습 자료의 `상품목록.csv`를 그대로 덮어쓰고 `npm run fonts && npm run build && npx vitest run`.

- 머리줄 이름으로 칸을 찾는다. 꼭 있어야 할 칸: 상품명, 카테고리, 판매가(또는 가격·단가).
- 있으면 쓰는 칸: 상품코드, 정가, 평점, 리뷰수, 재고(`품절` 또는 `0`이면 품절), 설명.
- 상품코드가 없으면 `P-1001`부터 붙인다. 코드가 겹치거나 가격이 숫자가 아니면 빌드가 멈춘다.
- 위 표에 없는 분류 이름은 주소가 `cat-<순서>`가 된다. 영문 주소를 원하면 `shop.ts`의 `CATEGORY_SLUGS`에 더한다.
- 쇼핑몰 이름은 `shop.ts`의 `SHOP.name` — 실습 데이터의 가상 회사 이름과 맞춘다.
- 한 번 공개한 뒤에는 화면 구성(class 이름·주소 규칙)을 바꾸지 않는다. 영상 속 수집 프로그램이 깨진다.
- 가격은 가상 상품 가격만. 교육비·단가, 실제 회사·브랜드 이름은 넣지 않는다.
