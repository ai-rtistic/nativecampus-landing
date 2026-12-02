import { hydrateRoot, createRoot } from 'react-dom/client'
import { findRoute, NOT_FOUND } from './routes'
import './styles/site.css'
import { startReveal } from './lib/reveal'

const route = findRoute(location.pathname) ?? NOT_FOUND
const root = document.getElementById('root')!
// 프리렌더된 페이지는 hydrate, 개발 서버(빈 틀)는 새로 그린다
if (root.hasChildNodes()) hydrateRoot(root, route.render())
else {
  document.title = route.title
  createRoot(root).render(route.render())
}

startReveal()
