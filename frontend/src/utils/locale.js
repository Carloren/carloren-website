// Every page exists in Spanish at its own path (/proyectos/series) and in
// English under /en (/en/proyectos/series). The URL decides the language, so
// each version can be shared and indexed on its own.

export const LANGUAGES = ['es', 'en'];

const EN_PREFIX = /^\/en(?=\/|$)/;

export const languageFromPath = (pathname) => (EN_PREFIX.test(pathname) ? 'en' : 'es');

// A page path without language ('/proyectos/series') → its URL path in a language
export const localePath = (language, path) =>
  language === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path;

// '/en/proyectos/series' → '/proyectos/series'
export const stripLanguage = (pathname) => pathname.replace(EN_PREFIX, '') || '/';

// Language picked in the menu, remembered for the next visit
export const LANGUAGE_KEY = 'language';
