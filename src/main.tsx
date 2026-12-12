import { hydrateRoot, createRoot } from 'react-dom/client'
import { findRoute, NOT_FOUND } from './routes'
import { readPageDatesFromHead } from './lib/pageDates'
import { startPracticeTracking, startVisitTracking } from './lib/visit'
import './styles/site.css'

// 서버가 그린 '최종 업데이트' 날짜와 같은 값으로 hydrate한다
readPageDatesFromHead()
// 방문 분석(배포본만) + 처음 들어온 경로 기록 — 문의 내용 끝에 [유입 경로] 한 줄로 붙는다
// 연습 쇼핑몰(/practice/)은 한 사람이 수십 쪽을 여는 곳이라 탭마다 한 번만 센다
if (location.pathname.startsWith('/practice/')) startPracticeTracking()
else startVisitTracking()

const route = findRoute(location.pathname) ?? NOT_FOUND
const root = document.getElementById('root')!
// 프리렌더된 페이지는 hydrate, 개발 서버(빈 틀)는 새로 그린다
if (root.hasChildNodes()) hydrateRoot(root, route.render())
else {
  document.title = route.title
  createRoot(root).render(route.render())
}

