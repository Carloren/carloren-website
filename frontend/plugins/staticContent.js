import doblajesData from '../src/data/doblajes.json' with { type: 'json' };
import { CATEGORIES, WORKS_PATH } from '../src/data/categories.js';
import { PROFILE } from '../src/data/profile.js';
import { t } from '../src/utils/translations.js';
import { localePath, LANGUAGES } from '../src/utils/locale.js';
import { SITE_URL, getPageMeta } from '../src/utils/seo.js';
import { sortWorks, featuredPriority, homePriority } from '../src/utils/sortWorks.js';
import { workCharacter } from '../src/utils/works.js';
import { aboutContent, ABOUT_ID, ABOUT_PHOTO } from '../src/utils/about.js';
import { parseRichText, plainText, PRIVACY_PATH, LEGAL_PATH } from '../src/utils/richText.js';
import { LEGAL_PAGES, legalContent } from '../src/utils/legal.js';

// What the build writes into each page besides its <head> tags
// (prerenderPages.js), all from the site's own data:
// - pageBody: the page's content as plain HTML (presentation, about me and
//   FAQ, works with their character and year, contact), for search engines and AI assistants
//   that read the HTML without running JavaScript. React replaces it when the
//   app starts; with JavaScript on it's never shown (html.js in index.html).
// - pageJsonLd: structured data (schema.org) with Carlos Lorenzo as a person,
//   the home page's FAQ and, on each category page, every work with his role
//   in it.
// - llmsTxt: /llms.txt, a summary of the site for AI assistants.

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const escapeHtml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const url = (language, path) => `${SITE_URL}${localePath(language, path)}`;
const categoryPath = (slug) => `${WORKS_PATH}/${slug}`;
const categoryName = (language, key) => t(language, `doblajes.categories.${key}`);
const worksOf = (key) => sortWorks(doblajesData.filter((item) => item.category === key), featuredPriority);
const featuredWorks = () => sortWorks(doblajesData.filter((item) => item.important === 1), homePriority);

// "Yuji Itadori (Junya Enoki)" → "Yuji Itadori": the brackets name the original actor
const characterName = (item) => item.mainCharacter.replace(/\s*\([^)]*\)\s*$/, '');

// ---------------------------------------------------------------- page body

const workLine = (language, item, withCategory) => {
  const details = [workCharacter(item, language), withCategory && categoryName(language, item.category), item.year]
    .filter(Boolean).map(escapeHtml).join(' · ');
  return `<li><strong>${escapeHtml(item.title)}</strong> — ${details}</li>`;
};

const workList = (language, works, withCategory = false) =>
  `<ul>${works.map((item) => workLine(language, item, withCategory)).join('')}</ul>`;

const link = (href, text, attrs = '') => `<a href="${escapeHtml(href)}"${attrs}>${escapeHtml(text)}</a>`;

// About me texts' markup (*Title*, [text](href)) → HTML; page paths get the language
const richHtml = (language, text) => parseRichText(text).map((part) => {
  if (part.em) return `<em>${escapeHtml(part.text)}</em>`;
  if (part.href) return link(part.href.startsWith('/') ? localePath(language, part.href) : part.href, part.text);
  return escapeHtml(part.text);
}).join('');

function aboutSection(language) {
  const about = aboutContent(language);
  const { src, width, height } = ABOUT_PHOTO;
  return [
    `<section id="${ABOUT_ID}"><h2>${escapeHtml(about.title)}</h2>`,
    `<img src="${escapeHtml(src)}" width="${width}" height="${height}" alt="${escapeHtml(about.photoAlt)}" loading="lazy">`,
    ...about.bio.map((text) => `<p>${richHtml(language, text)}</p>`),
    `<h3>${escapeHtml(about.faqTitle)}</h3>`,
    ...about.faq.map(({ question, answer }) => `<h4>${escapeHtml(question)}</h4><p>${richHtml(language, answer)}</p>`),
    '</section>',
  ].join('');
}

function navigation(language, path) {
  const other = language === 'es' ? 'en' : 'es';
  const links = [
    link(localePath(language, '/'), t(language, 'nav.inicio')),
    link(localePath(language, WORKS_PATH), t(language, 'nav.doblajes')),
    link(`${localePath(language, '/')}#${ABOUT_ID}`, t(language, 'nav.sobreMi')),
    link(localePath(language, '/contacto'), t(language, 'nav.contacto')),
    link(localePath(other, path), other === 'en' ? 'English' : 'Español', ` hreflang="${other}" lang="${other}"`),
  ];
  return `<nav>${links.join(' · ')}</nav>`;
}

function categoryLinks(language) {
  return `<ul>${CATEGORIES.map(({ key, slug }) =>
    `<li>${link(localePath(language, categoryPath(slug)), categoryName(language, key))} (${worksOf(key).length})</li>`).join('')}</ul>`;
}

function mainContent(language, path) {
  if (path === '/') {
    return [
      `<h1>${escapeHtml(PROFILE.name)} (${escapeHtml(PROFILE.alias)}) — ${escapeHtml(t(language, 'home.subtitle'))}</h1>`,
      `<p>${escapeHtml(t(language, 'meta.home.description'))}</p>`,
      ...t(language, 'home.description').split('\n').map((line) => `<p>${escapeHtml(line)}</p>`),
      `<h2>${escapeHtml(t(language, 'home.featuredWorks'))}</h2>`,
      workList(language, featuredWorks(), true),
      `<p>${link(localePath(language, WORKS_PATH), t(language, 'home.moreWorks'))}</p>`,
      aboutSection(language),
    ].join('');
  }
  if (path === WORKS_PATH) {
    return [
      `<h1>${escapeHtml(t(language, 'doblajes.title'))}</h1>`,
      `<p>${escapeHtml(t(language, 'meta.doblajes.description'))}</p>`,
      `<p>${link(PROFILE.eldoblaje, t(language, 'doblajes.subtitle'))}</p>`,
      ...CATEGORIES.map(({ key, slug }) => [
        `<h2>${link(localePath(language, categoryPath(slug)), categoryName(language, key))}</h2>`,
        workList(language, worksOf(key)),
      ].join('')),
    ].join('');
  }
  if (path === '/contacto') {
    return [
      `<h1>${escapeHtml(t(language, 'contact.title'))}</h1>`,
      `<h2>${escapeHtml(t(language, 'contact.cardTitle'))}</h2>`,
      `<p>${escapeHtml(t(language, 'contact.description'))}</p>`,
      '<address><ul>',
      `<li>Email: ${link(`mailto:${PROFILE.email}`, PROFILE.email)}</li>`,
      `<li>${link(PROFILE.whatsapp, 'WhatsApp')} · ${link(PROFILE.telegram, 'Telegram')}</li>`,
      `<li>${escapeHtml(t(language, 'contact.location'))}</li>`,
      '</ul></address>',
      `<p>${[...PROFILE.social.map(({ name, url: href }) => link(href, name)), link(PROFILE.eldoblaje, 'ElDoblaje.com')].join(' · ')}</p>`,
    ].join('');
  }
  const legalPage = LEGAL_PAGES.find((page) => page.path === path);
  if (legalPage) {
    const content = legalContent(language, legalPage.key);
    return [
      `<h1>${escapeHtml(content.title)}</h1>`,
      `<p>${escapeHtml(content.updated)}</p>`,
      ...content.sections.map(({ id, title, blocks }) => [
        `<h2 id="${escapeHtml(id)}">${escapeHtml(title)}</h2>`,
        ...blocks.map((block) => (Array.isArray(block)
          ? `<ul>${block.map((item) => `<li>${richHtml(language, item)}</li>`).join('')}</ul>`
          : `<p>${richHtml(language, block)}</p>`)),
      ].join('')),
    ].join('');
  }
  const category = CATEGORIES.find(({ slug }) => path === categoryPath(slug));
  if (category) {
    return [
      `<h1>${escapeHtml(t(language, 'doblajes.title'))}</h1>`,
      `<h2>${escapeHtml(categoryName(language, category.key))}</h2>`,
      `<p>${escapeHtml(t(language, `meta.doblajesCategory.${category.key}`))}</p>`,
      workList(language, worksOf(category.key)),
      categoryLinks(language),
    ].join('');
  }
  // Not found
  return [
    `<h1>${escapeHtml(t(language, 'notFound.title'))}</h1>`,
    `<p>${escapeHtml(t(language, 'notFound.description'))}</p>`,
    `<p>${link(localePath(language, '/'), t(language, 'notFound.home'))} · ${link(localePath(language, WORKS_PATH), t(language, 'notFound.works'))}</p>`,
  ].join('');
}

// path: the page's path without language; null for the 404 page
export function pageBody(language, path) {
  const pagePath = path ?? '/';
  return [
    '<div class="prerendered container py-5">',
    navigation(language, pagePath),
    `<main>${mainContent(language, path ?? 'not-found')}</main>`,
    `<footer><p>© ${new Date().getFullYear()} ${escapeHtml(PROFILE.name)} (${escapeHtml(PROFILE.alias)}) · ${link(`mailto:${PROFILE.email}`, PROFILE.email)} · ${link(localePath(language, LEGAL_PATH), t(language, 'footer.legalLink'))} · ${link(localePath(language, PRIVACY_PATH), t(language, 'footer.privacyLink'))}</p></footer>`,
    '</div>',
  ].join('');
}

// ---------------------------------------------------------- structured data

const WORK_TYPES = {
  Series: 'TVSeries',
  'Películas': 'Movie',
  Videojuegos: 'VideoGame',
  Audiolibros: 'Audiobook',
  Documentales: 'CreativeWork',
  Locuciones: 'CreativeWork',
};

// Role pattern: the work's property (actor, readBy, contributor) holds a role
// that in turn points to the person under the same property.
function workRole(language, item) {
  const type = WORK_TYPES[item.category];
  const person = { '@id': PERSON_ID };
  const when = { startDate: String(item.year) };
  if (type === 'TVSeries' || type === 'Movie' || type === 'VideoGame') {
    const role = item.mainCharacter ? { characterName: characterName(item) } : { roleName: workCharacter(item, language) };
    return { actor: { '@type': 'PerformanceRole', actor: person, ...role, ...when } };
  }
  const roleName = workCharacter(item, language);
  if (type === 'Audiobook') return { readBy: { '@type': 'Role', readBy: person, roleName, ...when } };
  return { contributor: { '@type': 'Role', contributor: person, roleName, ...when } };
}

const workNode = (language, item) => ({
  '@type': WORK_TYPES[item.category] || 'CreativeWork',
  name: item.title,
  genre: categoryName(language, item.category),
  ...workRole(language, item),
});

const itemList = (items) => ({
  '@type': 'ItemList',
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
});

function person(language) {
  return {
    '@type': ['Person', 'PerformingArtist'],
    '@id': PERSON_ID,
    name: PROFILE.name,
    alternateName: PROFILE.alias,
    jobTitle: t(language, 'home.subtitle'),
    description: plainText(aboutContent(language).bio[0]),
    url: `${SITE_URL}/`,
    image: ABOUT_PHOTO.original,
    email: `mailto:${PROFILE.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
    knowsLanguage: ['es', 'en'],
    knowsAbout: CATEGORIES.map(({ key }) => categoryName(language, key)),
    sameAs: [...PROFILE.social.map(({ url: href }) => href), PROFILE.eldoblaje],
  };
}

function faqPage(language, id, pageUrl) {
  const about = aboutContent(language);
  return {
    '@type': 'FAQPage',
    '@id': id,
    url: pageUrl,
    name: about.faqTitle,
    inLanguage: language,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: about.faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: plainText(answer) },
    })),
  };
}

// path: the page's path without language; null for the 404 page
export function pageJsonLd(language, path) {
  const meta = getPageMeta(language, path ?? '/');
  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: PROFILE.alias,
    inLanguage: LANGUAGES,
    about: { '@id': PERSON_ID },
  };
  const graph = [person(language), website];
  if (path) {
    const pageUrl = url(language, path);
    const page = {
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: language,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
    };
    const category = CATEGORIES.find(({ slug }) => path === categoryPath(slug));
    if (path === '/') {
      const faqId = `${pageUrl}#faq`;
      graph.push({ '@type': 'ProfilePage', ...page, mainEntity: { '@id': PERSON_ID }, hasPart: { '@id': faqId } });
      graph.push(faqPage(language, faqId, pageUrl));
    } else if (path === '/contacto') {
      graph.push({ '@type': 'ContactPage', ...page, mainEntity: { '@id': PERSON_ID } });
    } else if (path === WORKS_PATH) {
      graph.push({
        '@type': 'CollectionPage',
        ...page,
        hasPart: CATEGORIES.map(({ key, slug }) => ({ '@type': 'CollectionPage', name: categoryName(language, key), url: url(language, categoryPath(slug)) })),
      });
    } else if (category) {
      graph.push({ '@type': 'CollectionPage', ...page, mainEntity: itemList(worksOf(category.key).map((item) => workNode(language, item))) });
    } else if (LEGAL_PAGES.some((legal) => legal.path === path)) {
      graph.push({ '@type': 'WebPage', ...page });
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ------------------------------------------------------------------ llms.txt

const llmsWork = (language, item, withCategory) => {
  const details = [workCharacter(item, language), withCategory && categoryName(language, item.category), item.year].filter(Boolean);
  return `- ${item.title}: ${details.join(', ')}`;
};

// About me texts' markup → Markdown with absolute links
const markdown = (language, text) => parseRichText(text).map((part) => {
  if (part.em) return `*${part.text}*`;
  if (part.href) return `[${part.text}](${part.href.startsWith('/') ? url(language, part.href) : part.href})`;
  return part.text;
}).join('');

export function llmsTxt() {
  const es = 'es';
  const about = aboutContent(es);
  const pages = [
    `- [${t(es, 'nav.doblajes')}](${url(es, WORKS_PATH)}): ${t(es, 'meta.doblajes.description')}`,
    ...CATEGORIES.map(({ key, slug }) => `- [${categoryName(es, key)}](${url(es, categoryPath(slug))}): ${t(es, `meta.doblajesCategory.${key}`)}`),
    `- [${t(es, 'nav.contacto')}](${url(es, '/contacto')}): ${t(es, 'meta.contacto.description')}`,
    `- [${t(es, 'footer.privacyLink')}](${url(es, PRIVACY_PATH)}): ${t(es, 'meta.privacidad.description')}`,
    `- [${t(es, 'footer.legalLink')}](${url(es, LEGAL_PATH)}): ${t(es, 'meta.avisoLegal.description')}`,
  ];
  const english = [
    `- [Home](${url('en', '/')}): ${t('en', 'meta.home.description')}`,
    `- [${t('en', 'nav.doblajes')}](${url('en', WORKS_PATH)}): ${t('en', 'meta.doblajes.description')}`,
    `- [${t('en', 'nav.contacto')}](${url('en', '/contacto')}): ${t('en', 'meta.contacto.description')}`,
  ];
  const allWorks = CATEGORIES.flatMap(({ key }) => [
    '',
    `### ${categoryName(es, key)}`,
    ...sortWorks(doblajesData.filter((item) => item.category === key)).map((item) => llmsWork(es, item, false)),
  ]);
  return [
    `# ${PROFILE.alias} — ${PROFILE.name}, ${t(es, 'home.subtitle').toLowerCase()}`,
    '',
    `> ${t(es, 'meta.home.description')}`,
    '',
    ...t(es, 'home.description').split('\n'),
    '',
    `Web: ${SITE_URL}/ (español) · ${url('en', '/')} (English)`,
    '',
    `## ${about.title}`,
    ...about.bio.flatMap((text) => [markdown(es, text), '']),
    `## ${about.faqTitle}`,
    ...about.faq.flatMap(({ question, answer }) => ['', `### ${question}`, markdown(es, answer)]),
    '',
    '## Páginas',
    ...pages,
    '',
    '## English',
    ...english,
    '',
    `## ${t(es, 'home.featuredWorks')}`,
    ...featuredWorks().map((item) => llmsWork(es, item, true)),
    '',
    `## ${t(es, 'doblajes.fullListTitle')}`,
    ...allWorks,
    '',
    `## ${t(es, 'contact.title')}`,
    `- Email: ${PROFILE.email}`,
    `- WhatsApp: ${PROFILE.whatsapp}`,
    `- Telegram: ${PROFILE.telegram}`,
    ...PROFILE.social.map(({ name, url: href }) => `- ${name}: ${href}`),
    `- ElDoblaje.com: ${PROFILE.eldoblaje}`,
    `- ${t(es, 'contact.location')}`,
    '',
  ].join('\n');
}
