import { hydrateRoot, createRoot } from 'react-dom/client'
import { findRoute, NOT_FOUND } from './routes'
import { readPageDatesFromHead } from './lib/pageDates'
import './styles/site.css'

// 서버가 그린 '최종 업데이트' 날짜와 같은 값으로 hydrate한다
readPageDatesFromHead()

const route = findRoute(location.pathname) ?? NOT_FOUND
const root = document.getElementById('root')!
// 프리렌더된 페이지는 hydrate, 개발 서버(빈 틀)는 새로 그린다
if (root.hasChildNodes()) hydrateRoot(root, route.render())
else {
  document.title = route.title
  createRoot(root).render(route.render())
}

