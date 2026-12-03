import { t } from './translations.js';

// Small helpers shared by the work cards and the compact list.

const hasText = (value) => typeof value === 'string' && value.trim() !== '';

// Has something to show on a card (video or image); the rest go in the
// compact list under the grid.
export const hasMedia = (item) => hasText(item.video) || hasText(item.image);

// The character line: the role, or a default by category.
export const workCharacter = (item, language) =>
  item.mainCharacter ||
  t(language, item.category === 'Locuciones' ? 'card.corporateCharacter' : 'card.defaultCharacter');

// Search: case and accents don't matter ("dragon" finds "Dragón").
const normalize = (text) => (text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const searchTerms = (query) => normalize(query).split(/\s+/).filter(Boolean);

// Every term must appear in the title or the character.
export const matchesSearch = (item, terms) => {
  const text = normalize(`${item.title} ${item.mainCharacter || ''}`);
  return terms.every((term) => text.includes(term));
};
