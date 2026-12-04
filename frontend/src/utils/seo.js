import { t } from './translations.js';
import { CATEGORIES, WORKS_PATH } from '../data/categories.js';
import { categoryShareImage } from './shareImage.js';
import { localePath } from './locale.js';
import { PRIVACY_PATH, LEGAL_PATH } from './richText.js';

// Title, description and URL of every page, in one place. The pages set them
// in the browser (updateMetaTags), and the build writes them into each page's
// own HTML (plugins/prerenderPages.js), so link previews (WhatsApp, LinkedIn…)
// and crawlers that don't run JavaScript see the right ones too.

export const SITE_URL = 'https://carlorenvoice.com';

// Shared-link image (og:image) of pages without one of their own.
const DEFAULT_IMAGE = { url: `${SITE_URL}/page_logo.jpg`, width: 3000, height: 3000 };

// Every page that has its own URL (and its own pre-rendered HTML), as a path
// without language: each one also exists in English under /en (utils/locale.js).
export const PAGE_PATHS = ['/', WORKS_PATH, ...CATEGORIES.map(({ slug }) => `${WORKS_PATH}/${slug}`), '/contacto', PRIVACY_PATH, LEGAL_PATH];

export function getNotFoundMeta(language) {
  return {
    title: t(language, 'pageTitle.notFound'),
    description: t(language, 'meta.home.description'),
    language,
    path: '/',
    noindex: true,
  };
}

export function getPageMeta(language, path) {
  if (path === '/') {
    return { title: t(language, 'pageTitle.home'), description: t(language, 'meta.home.description'), language, path };
  }
  if (path === WORKS_PATH) {
    return { title: t(language, 'pageTitle.doblajes'), description: t(language, 'meta.doblajes.description'), language, path };
  }
  if (path === '/contacto') {
    return { title: t(language, 'pageTitle.contacto'), description: t(language, 'meta.contacto.description'), language, path };
  }
  if (path === PRIVACY_PATH) {
    return { title: t(language, 'pageTitle.privacidad'), description: t(language, 'meta.privacidad.description'), language, path };
  }
  if (path === LEGAL_PATH) {
    return { title: t(language, 'pageTitle.avisoLegal'), description: t(language, 'meta.avisoLegal.description'), language, path };
  }
  const category = CATEGORIES.find(({ slug }) => path === `${WORKS_PATH}/${slug}`);
  if (category) {
    const name = t(language, `doblajes.categories.${category.key}`);
    return {
      title: `Carloren - ${name}`,
      description: t(language, `meta.doblajesCategory.${category.key}`),
      language,
      path,
      image: categoryShareImage(category.key, name, t(language, 'meta.shareSubtitle')),
    };
  }
  return getNotFoundMeta(language);
}

// The <head> tags that change from page to page (index.html has the
// homepage's), and the value each one takes from a page's meta.
export const PAGE_TAGS = [
  { tag: 'meta', match: 'name="description"', attr: 'content', value: (m) => m.description },
  { tag: 'meta', match: 'name="robots"', attr: 'content', value: (m) => (m.noindex ? 'noindex, follow' : 'index, follow') },
  { tag: 'meta', match: 'property="og:title"', attr: 'content', value: (m) => m.title },
  { tag: 'meta', match: 'property="og:description"', attr: 'content', value: (m) => m.description },
  { tag: 'meta', match: 'property="og:url"', attr: 'content', value: (m) => m.url },
  { tag: 'meta', match: 'property="og:locale"', attr: 'content', value: (m) => (m.language === 'en' ? 'en_US' : 'es_ES') },
  { tag: 'meta', match: 'property="og:image"', attr: 'content', value: (m) => m.image.url },
  { tag: 'meta', match: 'property="og:image:width"', attr: 'content', value: (m) => String(m.image.width) },
  { tag: 'meta', match: 'property="og:image:height"', attr: 'content', value: (m) => String(m.image.height) },
  { tag: 'meta', match: 'name="twitter:title"', attr: 'content', value: (m) => m.title },
  { tag: 'meta', match: 'name="twitter:description"', attr: 'content', value: (m) => m.description },
  { tag: 'meta', match: 'name="twitter:image"', attr: 'content', value: (m) => m.image.url },
  { tag: 'link', match: 'rel="canonical"', attr: 'href', value: (m) => m.url },
  // The same page in each language; Spanish is the default
  { tag: 'link', match: 'hreflang="es"', attr: 'href', value: (m) => m.urls.es },
  { tag: 'link', match: 'hreflang="en"', attr: 'href', value: (m) => m.urls.en },
  { tag: 'link', match: 'hreflang="x-default"', attr: 'href', value: (m) => m.urls.es },
];

// The URLs and image of a page's meta: url is the page in its language, urls
// the page in each language.
export const withUrl = (meta) => {
  const urls = {
    es: `${SITE_URL}${localePath('es', meta.path)}`,
    en: `${SITE_URL}${localePath('en', meta.path)}`,
  };
  return { ...meta, url: urls[meta.language], urls, image: meta.image || DEFAULT_IMAGE };
};

// In the browser: set the title and PAGE_TAGS for the page being shown.
export function updateMetaTags(meta) {
  const m = withUrl(meta);
  document.title = m.title;
  PAGE_TAGS.forEach(({ tag, match, attr, value }) => {
    document.querySelector(`${tag}[${match}]`)?.setAttribute(attr, value(m));
  });
}
