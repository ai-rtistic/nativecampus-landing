/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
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

export default defineConfig(() => ({
  plugins: [react(), tailwindcss(), cleanUrls()],
  server: process.env.PORT ? { port: Number(process.env.PORT) } : undefined,
}))
