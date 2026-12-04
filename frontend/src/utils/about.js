import doblajesData from '../data/doblajes.json' with { type: 'json' };
import { t } from './translations.js';
import { fillText } from './richText.js';

// The home page's "About me" and FAQ texts (translations.js, about.*), shared
// by the page (components/AboutSection.jsx) and by what the build writes for
// search engines and AI assistants (plugins/staticContent.js).

// The section's id on the home page: the menu's "About me" goes to /#sobre-mi
export const ABOUT_ID = 'sobre-mi';

// The photo beside the first paragraph, uploaded to Cloudinary without its
// metadata: a 4:5 portrait cropped around the face. On the page it fills the
// paragraph's height (object-fit: cover, style.css), up to about 375px tall,
// so it's served at twice that. The original (1080×1350) is the Person's
// image in the structured data.
const PHOTO_URL = 'https://res.cloudinary.com/db3hkkeai/image/upload';
const PHOTO_ID = 'carloren_sobre_mi.jpg';
export const ABOUT_PHOTO = {
  src: `${PHOTO_URL}/c_fill,g_face,w_600,h_750,q_auto,f_auto/${PHOTO_ID}`,
  width: 300,
  height: 375,
  original: `${PHOTO_URL}/${PHOTO_ID}`,
};

// "More than 170 works": the count rounded down to tens, and always below it
export const worksCount = () => Math.floor((doblajesData.length - 1) / 10) * 10;

// The texts in a language, with {works}, {email}… filled in (still with their
// *Title* and [link](href) markup: utils/richText.js)
export function aboutContent(language) {
  const fill = (text) => fillText(text, { works: worksCount() });
  return {
    title: t(language, 'about.title'),
    photoAlt: t(language, 'about.photoAlt'),
    bio: t(language, 'about.bio').map(fill),
    faqTitle: t(language, 'about.faqTitle'),
    faq: t(language, 'about.faq').map(({ question, answer }) => ({ question, answer: fill(answer) })),
  };
}
