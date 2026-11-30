import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/demo/',
  plugins: [react()],
  server: {
    proxy: {
      '/mail': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/mail/, ''),
      },
    },
  },
})
