import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// Content-Security-Policy, which the build adds to the "/*" block of Netlify's
// headers (public/_headers → dist/_headers). The site only loads its own files,
// Cloudinary's images, audio and video, and YouTube's thumbnails and player;
// anything else (an injected script, a third-party tracker) is blocked. The
// inline script of index.html (theme and language before the first paint) is
// allowed by its hash, taken from the built file, so editing it can't break
// it; inline styles are allowed (React's style={…} and the critical <style>).
// Something new from another site (an embed, a font…) needs its host here.
const POLICY = {
  'default-src': ["'self'"],
  'script-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'https://res.cloudinary.com', 'https://i.ytimg.com'],
  'media-src': ["'self'", 'https://res.cloudinary.com'],
  'frame-src': ['https://www.youtube-nocookie.com', 'https://www.youtube.com'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"],
};

// Inline <script>s that run (not JSON-LD, not src=…)
const inlineScripts = (html) =>
  [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attributes]) => !/type="application\/ld\+json"/.test(attributes))
    .map(([, , code]) => code);

const sha256 = (code) => `'sha256-${crypto.createHash('sha256').update(code, 'utf8').digest('base64')}'`;

function contentSecurityPolicy(html) {
  const hashes = [...new Set(inlineScripts(html).map(sha256))];
  const policy = { ...POLICY, 'script-src': [...POLICY['script-src'], ...hashes] };
  return Object.entries(policy).map(([directive, sources]) => `${directive} ${sources.join(' ')}`).join('; ');
}

// The "/*" block of dist/_headers as { name: value }, so `vite preview` sends
// the same headers as Netlify (and the CSP can be tried locally)
export function previewHeaders(outDir = path.resolve('dist')) {
  const file = path.join(outDir, '_headers');
  if (!fs.existsSync(file)) return {};
  const headers = {};
  let inAll = false;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (/^\S/.test(line)) inAll = line.trim() === '/*';
    else if (inAll && line.includes(':')) {
      const [name, ...value] = line.trim().split(':');
      headers[name.trim()] = value.join(':').trim();
    }
  }
  return headers;
}

export default function securityHeaders() {
  let outDir;
  return {
    name: 'security-headers',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const headersFile = path.join(outDir, '_headers');
      const lines = fs.readFileSync(headersFile, 'utf8').split(/\r?\n/);
      const all = lines.indexOf('/*');
      if (all === -1) throw new Error('[security-headers] public/_headers needs a "/*" block');
      // index.html and the pre-rendered pages (copies of it: the same script)
      const html = fs.readdirSync(outDir, { recursive: true })
        .filter((file) => file.endsWith('.html'))
        .map((file) => fs.readFileSync(path.join(outDir, file), 'utf8'))
        .join('\n');
      lines.splice(all + 1, 0, `  Content-Security-Policy: ${contentSecurityPolicy(html)}`);
      fs.writeFileSync(headersFile, lines.join('\n'));
    },
  };
}
