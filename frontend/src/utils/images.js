// Work images on Cloudinary are stored as they were uploaded (some are 2–3 MB
// PNGs), but a card shows them at most ~414px wide. So ask Cloudinary for a
// resized copy (c_limit: never enlarged) in the best format for each browser
// (f_auto: AVIF or WebP), with a srcset so each screen takes only the width it
// needs. SVGs stay as they are (vector), and so does any URL that already has
// its own transformation (e.g. a video frame as poster) or isn't on Cloudinary.
const UPLOAD = '/image/upload/';
const RASTER = /\.(jpe?g|png|webp|avif)$/i;
const WIDTHS = [400, 600, 800, 1200];

// The card's width at each Bootstrap breakpoint (col-lg-4 / col-md-6 inside
// .container); below 576px, the screen minus the gutters.
const CARD_SIZES = [
  '(min-width: 1400px) 414px',
  '(min-width: 1200px) 354px',
  '(min-width: 992px) 294px',
  '(min-width: 768px) 334px',
  '(min-width: 576px) 514px',
  'calc(100vw - 24px)',
].join(', ');

// Only "upload/v123/name.ext" or "upload/name.ext": nothing between upload/
// and the version or the file.
const isResizable = (src) => {
  if (!src?.startsWith('https://res.cloudinary.com/') || !RASTER.test(src)) return false;
  const rest = src.split(UPLOAD)[1];
  return rest !== undefined && (/^v\d+\//.test(rest) || !rest.includes('/'));
};

const resized = (src, width) => src.replace(UPLOAD, `${UPLOAD}c_limit,w_${width},q_auto,f_auto/`);

// Props for an <img> that fills a work card: { src, srcSet, sizes }, or just
// { src } when the image can't be resized.
export function cardImage(src) {
  if (!isResizable(src)) return { src };
  return {
    src: resized(src, 800),
    srcSet: WIDTHS.map((width) => `${resized(src, width)} ${width}w`).join(', '),
    sizes: CARD_SIZES,
  };
}
