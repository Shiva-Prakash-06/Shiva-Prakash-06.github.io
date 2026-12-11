import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-dev-entry',
      apply: 'serve',
      transformIndexHtml() {
        return [{ tag: 'script', attrs: { type: 'module', src: '/src/main.jsx' }, injectTo: 'body' }]
      },
    },
  ],
})
