// URL of the works page ("Proyectos"); it used to be /doblajes, which now
// redirects here (OLD_WORKS_PATH: Netlify's _redirects and App.jsx).
export const WORKS_PATH = '/proyectos';
export const OLD_WORKS_PATH = '/doblajes';

// Portfolio categories. `key` is the `category` value in doblajes.json (and
// its translation key); `slug` is its URL, /proyectos/<slug>. /proyectos shows
// the first one. Every category gets its own pre-rendered page at build time
// (plugins/prerenderPages.js), in each language, and its place in the
// generated sitemap.xml; a new one also needs its texts in translations.js
// (doblajes.categories, meta.doblajesCategory).
export const CATEGORIES = [
  { key: 'Series', slug: 'series' },
  { key: 'Películas', slug: 'peliculas' },
  { key: 'Documentales', slug: 'documentales' },
  { key: 'Locuciones', slug: 'locuciones' },
  { key: 'Audiolibros', slug: 'audiolibros' },
  { key: 'Videojuegos', slug: 'videojuegos' },
];
