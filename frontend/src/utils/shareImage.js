import doblajesData from '../data/doblajes.json' with { type: 'json' };
import { sortWorks, featuredPriority } from './sortWorks.js';

// Image shown when a category page is shared (og:image): the category's name
// over its first covers in "Destacados" order, like the grid on the page.
// Cloudinary draws it from the URL, so it follows doblajes.json on every
// build. It is drawn over `carloren_og_base`, a dark 1200×630 image that must
// exist in Cloudinary.

const CLOUDINARY = 'https://res.cloudinary.com/db3hkkeai/';
const BASE = 'carloren_og_base.png';
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

// 3 columns of 16:9 tiles; 2 rows with 6 covers or more, else 1 row of 3.
const TILE_W = 372;
const TILE_H = 209;
const GAP = 18;
const MARGIN = 24;
const GRID_TOP = 162; // below the title and subtitle

// An image uploaded to Cloudinary, without transformations: its public id.
const UPLOADED_IMAGE = /^image\/upload\/(?:v\d+\/)?([^,]+?)\.\w+$/;

// Cloudinary text: commas and slashes need double escaping.
const layerText = (text) => encodeURIComponent(text).replace(/%2C/g, '%252C').replace(/%2F/g, '%252F');

// The layer that draws a work's cover in a tile, or null if Cloudinary can't
// layer it (local files, video frames, other sites). Brand logos (Locuciones)
// go whole on a light tile, like on their cards; anything else fills the tile.
function coverLayer(work, isLogo) {
  if (!work.image?.startsWith(CLOUDINARY)) return null;
  const id = work.image.slice(CLOUDINARY.length).match(UPLOADED_IMAGE)?.[1]?.replace(/\//g, ':');
  if (!id) return null;
  return isLogo
    ? `l_${id},c_fit,w_250,h_120/c_mpad,w_${TILE_W},h_${TILE_H},b_rgb:f8f9fa`
    : `l_${id},c_fill,g_auto,w_${TILE_W},h_${TILE_H}`;
}

// Returns { url, width, height }, or null when the category has fewer than
// 3 covers Cloudinary can use (the page then shares the site's logo).
export function categoryShareImage(categoryKey, title, subtitle) {
  const seen = new Set();
  const layers = sortWorks(doblajesData.filter((work) => work.category === categoryKey), featuredPriority)
    .map((work) => coverLayer(work, categoryKey === 'Locuciones'))
    .filter((layer) => layer && !seen.has(layer) && seen.add(layer)); // one tile per cover
  if (layers.length < 3) return null;

  const tiles = layers.slice(0, layers.length >= 6 ? 6 : 3);
  const rows = tiles.length / 3;
  const gridHeight = rows * TILE_H + (rows - 1) * GAP;
  const top = GRID_TOP + Math.round((SHARE_IMAGE_SIZE.height - MARGIN - GRID_TOP - gridHeight) / 2);

  const steps = tiles.flatMap((layer, i) => [
    layer,
    'r_12',
    `fl_layer_apply,g_north_west,x_${MARGIN + (i % 3) * (TILE_W + GAP)},y_${top + Math.floor(i / 3) * (TILE_H + GAP)}`,
  ]);
  steps.push(`l_text:Montserrat_60_bold:${layerText(title)},co_rgb:ffffff`, `fl_layer_apply,g_north_west,x_${MARGIN},y_34`);
  steps.push(`l_text:Montserrat_30:${layerText(subtitle)},co_rgb:0dcaf0`, `fl_layer_apply,g_north_west,x_${MARGIN + 2},y_108`);

  return { url: `${CLOUDINARY}image/upload/${steps.join('/')}/q_auto,f_jpg/${BASE}`, ...SHARE_IMAGE_SIZE };
}
