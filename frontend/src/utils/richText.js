import { PROFILE } from '../data/profile.js';
import { WORKS_PATH } from '../data/categories.js';

// Small markup for the longer texts in translations.js ("About me", FAQ,
// privacy page), shared by the pages (components/RichText.jsx) and by what
// the build writes for search engines and AI assistants
// (plugins/staticContent.js):
// - *Title*: a work's title, in italics;
// - [text](href): a link; href is a page path without language (/contacto), a
//   URL or mailto:;
// - {email}, {legalName}, {worksPath}, {contactPath}, {privacyPath},
//   {legalPath}: filled in by fillText.

export const PRIVACY_PATH = '/privacidad';
export const LEGAL_PATH = '/aviso-legal';

const VALUES = {
  email: PROFILE.email,
  legalName: PROFILE.legalName,
  worksPath: WORKS_PATH,
  contactPath: '/contacto',
  privacyPath: PRIVACY_PATH,
  legalPath: LEGAL_PATH,
};

export const fillText = (text, values = {}) =>
  text.replace(/\{(\w+)\}/g, (match, name) => {
    const all = { ...VALUES, ...values };
    return name in all ? String(all[name]) : match;
  });

const MARKUP = /\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

// → [{ text }, { text, em: true }, { text, href }]
export function parseRichText(text) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(MARKUP)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push(match[1] !== undefined ? { text: match[1], em: true } : { text: match[2], href: match[3] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

// Without markup, for structured data
export const plainText = (text) => parseRichText(text).map((part) => part.text).join('');
