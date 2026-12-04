import doblajesData from '../data/doblajes.json' with { type: 'json' };
import { t } from './translations.js';
import { fillText } from './richText.js';

// The home page's "About me" and FAQ texts (translations.js, about.*), shared
// by the page (components/AboutSection.jsx) and by what the build writes for
// search engines and AI assistants (plugins/staticContent.js).

// "More than 170 works": the count rounded down to tens, and always below it
export const worksCount = () => Math.floor((doblajesData.length - 1) / 10) * 10;

// The texts in a language, with {works}, {email}… filled in (still with their
// *Title* and [link](href) markup: utils/richText.js)
export function aboutContent(language) {
  const fill = (text) => fillText(text, { works: worksCount() });
  return {
    title: t(language, 'about.title'),
    bio: t(language, 'about.bio').map(fill),
    faqTitle: t(language, 'about.faqTitle'),
    faq: t(language, 'about.faq').map(({ question, answer }) => ({ question, answer: fill(answer) })),
  };
}
