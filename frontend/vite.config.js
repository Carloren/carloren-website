import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerenderPages from './plugins/prerenderPages.js'

export default defineConfig({
  // prerenderPages: each page's own <head> in its HTML (per language), Netlify's
  // _redirects and sitemap.xml
  plugins: [react(), prerenderPages()],
  server: {
    port: 5173,
    host: true
  },
  build: {
    outDir: 'dist'
  }
})
