import doblajesData from '../data/doblajes.json' with { type: 'json' };
import { PROFILE } from '../data/profile.js';
import { WORKS_PATH } from '../data/categories.js';
import { t } from './translations.js';

// The home page's "About me" and FAQ texts (translations.js, about.*), shared
// by the page (components/AboutSection.jsx) and by what the build writes for
// search engines and AI assistants (plugins/staticContent.js).

// "More than 170 works": the count rounded down to tens, and always below it
export const worksCount = () => Math.floor((doblajesData.length - 1) / 10) * 10;

const fill = (text, values) =>
  text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));

// The texts in a language, with {works}, {email}, {worksPath} and
// {contactPath} filled in (still with their *Title* and [link](href) markup)
export function aboutContent(language) {
  const values = { works: worksCount(), email: PROFILE.email, worksPath: WORKS_PATH, contactPath: '/contacto' };
  return {
    title: t(language, 'about.title'),
    bio: t(language, 'about.bio').map((text) => fill(text, values)),
    faqTitle: t(language, 'about.faqTitle'),
    faq: t(language, 'about.faq').map(({ question, answer }) => ({ question, answer: fill(answer, values) })),
  };
}

// The texts' markup: *Title* (a work's title, in italics) and [text](href),
// where href is a page path without language (/contacto), a URL or mailto:.
// → [{ text }, { text, em: true }, { text, href }]
const MARKUP = /\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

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
