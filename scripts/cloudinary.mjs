#!/usr/bin/env node
// Cloudinary helper without dependencies (Node 18+).
// Credentials: CLOUDINARY_URL env var (cloudinary://KEY:SECRET@CLOUD), or the
// "Cloud name / API key / API secret" lines of the local, git-ignored CLAUDE.md.
//
//   node scripts/cloudinary.mjs usage
//   node scripts/cloudinary.mjs list [image|video|raw] [prefix] [n]
//   node scripts/cloudinary.mjs upload <file|url> [--folder f] [--id name] [--type image|video|raw|auto]

import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function loadCredentials() {
  const url = process.env.CLOUDINARY_URL;
  if (url) {
    const m = url.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
    if (!m) throw new Error('CLOUDINARY_URL no tiene el formato cloudinary://KEY:SECRET@CLOUD');
    return { apiKey: m[1], apiSecret: m[2], cloud: m[3] };
  }
  const file = join(ROOT, 'CLAUDE.md');
  if (!existsSync(file)) throw new Error('Falta CLAUDE.md en la raíz (o la variable CLOUDINARY_URL)');
  const text = readFileSync(file, 'utf8');
  const field = (label) => text.match(new RegExp(`${label}:\\s*\`?([^\`\\s]+)`, 'i'))?.[1];
  const creds = { cloud: field('Cloud name'), apiKey: field('API key'), apiSecret: field('API secret') };
  if (!creds.cloud || !creds.apiKey || !creds.apiSecret) {
    throw new Error('No encuentro Cloud name / API key / API secret en CLAUDE.md');
  }
  return creds;
}

const { cloud, apiKey, apiSecret } = loadCredentials();
const API = `https://api.cloudinary.com/v1_1/${cloud}`;
const adminAuth = 'Basic ' + Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

async function call(url, init = {}) {
  const res = await fetch(url, init);
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) {
    throw new Error(`HTTP ${res.status}: ${body.error?.message || JSON.stringify(body)}`);
  }
  return body;
}

const admin = (path) => call(`${API}${path}`, { headers: { Authorization: adminAuth } });

// Signed upload: sha1 of the sorted params (without file/api_key/resource_type) + secret.
function sign(params) {
  const toSign = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== '')
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  return createHash('sha1').update(toSign + apiSecret).digest('hex');
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

async function usage() {
  const u = await admin('/usage');
  console.log(`Cloud: ${cloud} · plan: ${u.plan}`);
  if (u.credits) console.log(`Créditos: ${u.credits.usage} de ${u.credits.limit} (${u.credits.used_percent}%)`);
  console.log(`Almacenamiento: ${mb(u.storage?.usage || 0)} · ancho de banda: ${mb(u.bandwidth?.usage || 0)}`);
  console.log(`Recursos: ${u.resources} · transformaciones: ${u.transformations?.usage ?? '-'}`);
}

async function list(type = 'image', prefix = '', n = '20') {
  const qs = new URLSearchParams({ type: 'upload', max_results: '500' });
  if (prefix) qs.set('prefix', prefix);
  const { resources } = await admin(`/resources/${type}?${qs}`);
  resources
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, Number(n))
    .forEach((r) => {
      console.log(`${r.created_at.slice(0, 10)}  ${r.public_id}.${r.format}  ${mb(r.bytes)}\n  ${r.secure_url}`);
    });
  console.log(`(${Math.min(resources.length, Number(n))} de ${resources.length} ${type})`);
}

// <file> can be a local path or an http(s) URL (Cloudinary fetches it itself).
async function upload(file, opts) {
  const isUrl = /^https?:\/\//i.test(file || '');
  if (!isUrl && (!file || !existsSync(file))) throw new Error(`No existe el archivo: ${file}`);
  const resourceType = opts.type || 'auto';
  const params = {
    timestamp: Math.floor(Date.now() / 1000),
    folder: opts.folder,
    public_id: opts.id,
    use_filename: opts.id ? undefined : 'true',
    unique_filename: opts.id ? undefined : 'true',
    overwrite: 'false',
  };
  const form = new FormData();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') form.set(k, String(v));
  form.set('api_key', apiKey);
  form.set('signature', sign(params));
  if (isUrl) form.set('file', file);
  else form.set('file', new Blob([readFileSync(file)]), basename(file));

  const r = await call(`${API}/${resourceType}/upload`, { method: 'POST', body: form });
  console.log(`Subido: ${r.public_id} (${r.resource_type}/${r.format}, ${mb(r.bytes)})`);
  console.log(r.secure_url);
}

function parseFlags(args) {
  const opts = {};
  const rest = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) opts[args[i].slice(2)] = args[++i];
    else rest.push(args[i]);
  }
  return { opts, rest };
}

const [cmd, ...args] = process.argv.slice(2);
try {
  if (cmd === 'usage') await usage();
  else if (cmd === 'list') await list(...args);
  else if (cmd === 'upload') {
    const { opts, rest } = parseFlags(args);
    await upload(rest[0], opts);
  } else {
    console.log('Uso: node scripts/cloudinary.mjs usage | list [image|video|raw] [prefijo] [n] | upload <archivo|url> [--folder f] [--id nombre] [--type image|video|raw|auto]');
    process.exit(cmd ? 1 : 0);
  }
} catch (e) {
  console.error('Error:', e.message);
  process.exit(1);
}
