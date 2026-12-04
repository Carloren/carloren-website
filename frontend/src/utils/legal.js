import { t } from './translations.js';
import { fillText, PRIVACY_PATH, LEGAL_PATH } from './richText.js';

// The legal pages and their texts in translations.js: privacy and cookies,
// and the legal notice (LSSI). Shared by the page (pages/LegalPage.jsx), the
// routes and the build (plugins/staticContent.js).
export const LEGAL_PAGES = [
  { path: PRIVACY_PATH, key: 'privacy' },
  { path: LEGAL_PATH, key: 'legal' },
];

// A legal page's texts with {email}, {legalName}… filled in. Each section's blocks
// are paragraphs, or a list when they're an array.
export function legalContent(language, key) {
  const content = t(language, key);
  return {
    ...content,
    sections: content.sections.map((section) => ({
      ...section,
      blocks: section.blocks.map((block) => (Array.isArray(block) ? block.map((item) => fillText(item)) : fillText(block))),
    })),
  };
}
