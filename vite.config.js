import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-entry',
      transformIndexHtml: {
        order: 'pre',
        handler(_html, context) {
          // Development renders React. Built pages only need the scroll enhancement.
          const src = context.server ? '/src/main.jsx' : '/src/start-motion.js'
          return [{ tag: 'script', attrs: { type: 'module', src }, injectTo: 'body' }]
        },
      },
    },
  ],
})
