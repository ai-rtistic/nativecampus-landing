/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// 개발 서버도 배포와 같은 주소(/cases/x, /courses …)를 쓴다 — 확장자 없는 GET은 틀 하나(index.html)로, 클라이언트가 주소를 보고 그린다
const cleanUrls = (): Plugin => ({
  name: 'clean-urls-dev',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.method === 'GET' && req.url) {
        const [path] = req.url.split('?')
        const isPage = !path.startsWith('/@') && !path.startsWith('/api/') && !path.startsWith('/node_modules/') && !/\.[a-z0-9]+$/i.test(path)
        if (isPage && path !== '/') req.url = '/index.html'
      }
      next()
    })
  },
})

// 개발 서버에서도 GET /api/availability를 Vercel 함수(api/availability.ts)와 같은 코드로 — 주소는 .env.local의 AVAILABILITY_URL (커밋하지 않는다)
const devAvailability = (env: Record<string, string>): Plugin => ({
  name: 'dev-api-availability',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/api/availability', (req, res, next) => {
      if (req.method !== 'GET') return next()
      if (env.AVAILABILITY_URL) process.env.AVAILABILITY_URL = env.AVAILABILITY_URL
      server
        .ssrLoadModule('/api/availability.ts')
        .then((mod) => mod.GET())
        .then(async (response: Response) => {
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(await response.text())
        })
        .catch((err) => {
          if (!res.headersSent) {
            res.statusCode = 500
            res.end()
          }
          server.config.logger.error(`[dev-api] ${String(err)}`)
        })
    })
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), cleanUrls(), devAvailability(loadEnv(mode, process.cwd(), ''))],
  server: process.env.PORT ? { port: Number(process.env.PORT) } : undefined,
}))
