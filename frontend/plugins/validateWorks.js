import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES } from '../src/data/categories.js';
import { isMediaFile } from '../src/utils/media.js';

// Checks src/data/doblajes.json, where the works are added by hand (README,
// "Adding a new work"): a typo stops the build with a clear message instead
// of reaching the site as a broken or missing card. In the dev server (which
// restarts whenever the file changes) they show up in the terminal and over
// the page instead.

const FILE = fileURLToPath(new URL('../src/data/doblajes.json', import.meta.url));
const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));
const CATEGORY_KEYS = CATEGORIES.map((category) => category.key);
const REQUIRED = ['id', 'title', 'year', 'category', 'image', 'video', 'mainCharacter', 'important'];
const OPTIONAL = ['month', 'poster'];
// The same YouTube URLs VideoEmbed recognises (it needs the /embed/ form)
const YOUTUBE_EMBED = /^https:\/\/www\.youtube(-nocookie)?\.com\/embed\/[\w-]{11}(\?.*)?$/;
const IMAGE_URL = /^https:\/\/res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/.+\.(jpe?g|png|webp|avif|svg)$/i;

const isText = (value) => typeof value === 'string';
const isInteger = (value) => Number.isInteger(value);

// A local image (/logos/…) has to exist in public/
const checkImage = (value, field) => {
  if (!isText(value)) return `"${field}" must be a text (a URL, a /logos/ path or "")`;
  if (value === '') return null;
  if (value.startsWith('/')) {
    return fs.existsSync(path.join(PUBLIC_DIR, value)) ? null : `"${field}" ${value} doesn't exist in frontend/public`;
  }
  return IMAGE_URL.test(value) ? null : `"${field}" should be a Cloudinary image URL (or a frame of a Cloudinary video): ${value}`;
};

function checkWork(work, seenIds, maxId) {
  const problems = [];
  for (const field of REQUIRED) {
    if (!(field in work)) problems.push(`"${field}" is missing`);
  }
  for (const field of Object.keys(work)) {
    if (!REQUIRED.includes(field) && !OPTIONAL.includes(field)) problems.push(`unknown field "${field}" (a typo?)`);
  }

  if ('id' in work) {
    if (!isInteger(work.id) || work.id < 1) problems.push(`"id" must be a whole number above 0 (next free one: ${maxId + 1})`);
    else if (seenIds.has(work.id)) problems.push(`"id" ${work.id} is repeated (next free one: ${maxId + 1})`);
    else seenIds.add(work.id);
  }
  if ('title' in work && (!isText(work.title) || !work.title.trim())) problems.push('"title" must be a non-empty text');
  const nextYear = new Date().getFullYear() + 1;
  if ('year' in work && (!isInteger(work.year) || work.year < 2000 || work.year > nextYear)) {
    problems.push(`"year" must be a year between 2000 and ${nextYear}`);
  }
  if ('month' in work && (!isInteger(work.month) || work.month < 1 || work.month > 12)) {
    problems.push('"month" must be a number from 1 to 12');
  }
  if ('category' in work && !CATEGORY_KEYS.includes(work.category)) {
    problems.push(`"category" "${work.category}" isn't one of: ${CATEGORY_KEYS.join(', ')}`);
  }
  if ('image' in work) {
    const problem = checkImage(work.image, 'image');
    if (problem) problems.push(problem);
  }
  if ('poster' in work) {
    const problem = work.poster === '' ? '"poster" is empty: remove it' : checkImage(work.poster, 'poster');
    if (problem) problems.push(problem);
  }
  if ('video' in work) {
    if (!isText(work.video)) problems.push('"video" must be a text (a URL or "")');
    else if (work.video && !YOUTUBE_EMBED.test(work.video) && !isMediaFile(work.video)) {
      const id = work.video.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/)([\w-]{11})/)?.[1];
      problems.push(id
        ? `"video" has to be YouTube's embed URL: https://www.youtube.com/embed/${id}`
        : `"video" should be https://www.youtube.com/embed/<id> or a Cloudinary .mp4/.mp3 URL: ${work.video}`);
    }
  }
  if ('mainCharacter' in work && !isText(work.mainCharacter)) problems.push('"mainCharacter" must be a text (it can be "")');
  if ('important' in work && work.important !== 0 && work.important !== 1) problems.push('"important" must be 0 or 1');
  return problems;
}

// Every problem in the file, as lines of text (none: it's fine)
export function validateWorks(file = FILE) {
  let works;
  try {
    works = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    return [`it isn't valid JSON: ${error.message}`];
  }
  if (!Array.isArray(works)) return ['it should be a list ([ … ]) of works'];

  const seenIds = new Set();
  const maxId = Math.max(0, ...works.map((work) => (isInteger(work?.id) ? work.id : 0)));
  return works.flatMap((work, index) => {
    if (!work || typeof work !== 'object' || Array.isArray(work)) return [`entry ${index + 1}: it isn't a work ({ … })`];
    const name = `${isText(work.title) && work.title ? work.title : `entry ${index + 1}`}${work.id ? ` (id ${work.id})` : ''}`;
    return checkWork(work, seenIds, maxId).map((problem) => `${name}: ${problem}`);
  });
}

const report = (problems) => `src/data/doblajes.json:\n  - ${problems.join('\n  - ')}`;

export default function validateWorksPlugin() {
  let command;
  return {
    name: 'validate-works',
    configResolved(config) {
      command = config.command;
    },
    buildStart() {
      const problems = validateWorks();
      if (!problems.length) return;
      if (command === 'build') this.error(report(problems));
      else this.warn(report(problems));
    },
    // Vite's error overlay, for each page that connects to the dev server
    configureServer(server) {
      const problems = validateWorks();
      if (!problems.length) return;
      server.ws.on('connection', () => {
        server.ws.send({ type: 'error', err: { message: report(problems), stack: '', plugin: 'validate-works' } });
      });
    },
  };
}
