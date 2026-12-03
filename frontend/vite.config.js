import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerenderPages from './plugins/prerenderPages.js'

export default defineConfig({
  // prerenderPages: each page's own <head> in its HTML, and Netlify's _redirects
  plugins: [react(), prerenderPages()],
  server: {
    port: 5173,
    host: true
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: undefined,
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    }
  }
})
