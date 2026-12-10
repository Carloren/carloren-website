import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import purgeCSS from '@fullhuman/postcss-purgecss'
import prerenderPages from './plugins/prerenderPages.js'
import validateWorks from './plugins/validateWorks.js'
import securityHeaders, { previewHeaders } from './plugins/securityHeaders.js'

// Only in the build: drops the Bootstrap rules whose classes appear nowhere in
// the site's code (index.css keeps style.css out of it). It reads the classes
// from the source, the pre-rendered HTML (plugins/) and the Bootstrap plugins
// the site uses (modal and collapse add theirs: show, fade, modal-backdrop…).
// A Bootstrap class used only inside a variable or built from pieces (`btn-${x}`)
// wouldn't be found: write class names whole.
const purgeBootstrap = purgeCSS({
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    './plugins/**/*.js',
    './node_modules/bootstrap/js/dist/{base-component,collapse,modal}.js',
    './node_modules/bootstrap/js/dist/{dom,util}/*.js',
  ],
})

export default defineConfig(({ command }) => ({
  // validateWorks: stops the build if doblajes.json has a mistake.
  // prerenderPages: each page's own <head> in its HTML (per language), Netlify's
  // _redirects and sitemap.xml. securityHeaders: the Content-Security-Policy in
  // dist/_headers
  plugins: [validateWorks(), react(), prerenderPages(), securityHeaders()],
  css: {
    postcss: { plugins: command === 'build' ? [purgeBootstrap] : [] },
  },
  server: {
    port: 5173,
    host: true
  },
  // vite preview: the same headers as Netlify (after a build)
  preview: {
    headers: command === 'serve' ? previewHeaders() : {}
  },
  build: {
    outDir: 'dist'
  }
}))
