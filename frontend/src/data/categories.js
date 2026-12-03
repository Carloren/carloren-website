// Portfolio categories. `key` is the `category` value in doblajes.json (and
// its translation key); `slug` is its URL, /doblajes/<slug>. /doblajes shows
// the first one. Every category gets its own pre-rendered page at build time
// (plugins/prerenderPages.js); a new one also needs its texts in
// translations.js (doblajes.categories, meta.doblajesCategory) and sitemap.xml.
export const CATEGORIES = [
  { key: 'Series', slug: 'series' },
  { key: 'Películas', slug: 'peliculas' },
  { key: 'Documentales', slug: 'documentales' },
  { key: 'Locuciones', slug: 'locuciones' },
  { key: 'Audiolibros', slug: 'audiolibros' },
  { key: 'Videojuegos', slug: 'videojuegos' },
];
