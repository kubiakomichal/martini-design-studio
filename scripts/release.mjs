/**
 * Builds a release package for one environment.
 *
 *   npm run release:qa          → release/martini-qa-<version>.zip (not indexable, QA badge)
 *   npm run release:production  → release/martini-production-<version>.zip
 *
 * Environment variables are read from .env.<env> (see .env.example) and the shell.
 * The production release refuses to build while [placeholders] remain on the site.
 */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync, rmSync, appendFileSync } from 'node:fs';
import path from 'node:path';

const env = process.argv[2];
if (!['qa', 'production'].includes(env)) {
  console.error('Usage: node scripts/release.mjs <qa|production>');
  process.exit(1);
}

// Load .env.<env> without extra dependencies
const envFile = `.env.${env}`;
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const builtAt = new Date().toISOString();
let commit = '';
try { commit = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch {}

Object.assign(process.env, {
  NEXT_PUBLIC_RELEASE_ENV: env,
  NEXT_PUBLIC_APP_VERSION: pkg.version,
  NEXT_PUBLIC_BUILD_TIME: builtAt,
});

const warn = [];
if (!process.env.NEXT_PUBLIC_SITE_URL) warn.push('NEXT_PUBLIC_SITE_URL is not set — canonical links, sitemap and social previews will use the default address from lib/site.ts.');
if (!process.env.NEXT_PUBLIC_CONTACT_ENDPOINT) warn.push('NEXT_PUBLIC_CONTACT_ENDPOINT is not set — the contact form will show "not sent" (by design).');

console.log(`\n▸ Building ${env} release v${pkg.version}\n`);
rmSync('out', { recursive: true, force: true });
execSync('npm run build', { stdio: 'inherit', env: process.env });

// Scan the built pages for placeholders
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = path.join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })('out');
const found = new Map();
for (const f of files) {
  const text = readFileSync(f, 'utf8')
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&');
  for (const m of text.matchAll(/\[[^\]\n]{1,80}\]/g)) found.set(m[0], (found.get(m[0]) || 0) + 1);
}

// Environment-specific hosting tweaks
if (env !== 'production') {
  appendFileSync('out/_headers', '\n/*\n  X-Robots-Tag: noindex, nofollow\n');
  appendFileSync('out/.htaccess', '\n<IfModule mod_headers.c>\n  Header always set X-Robots-Tag "noindex, nofollow"\n</IfModule>\n');
}
writeFileSync('out/version.json', JSON.stringify({ name: pkg.name, version: pkg.version, env, builtAt, commit: commit || undefined }, null, 2) + '\n');

// Package
mkdirSync('release', { recursive: true });
const zip = `release/martini-${env}-${pkg.version}.zip`;
rmSync(zip, { force: true });
execSync(`cd out && zip -qr ../${zip} . -x '.DS_Store'`);

console.log(`\n✓ ${env} release v${pkg.version} → ${zip}  (${files.length} pages)`);
warn.forEach((w) => console.log(`  ! ${w}`));
if (found.size) {
  console.log(`\n  Placeholders still on the site (${found.size} kinds):`);
  [...found.entries()].sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log(`   ${String(n).padStart(4)} × ${k}`));
  if (env === 'production') {
    console.error('\n✗ Production release blocked: replace the placeholders above first.\n');
    process.exit(1);
  }
}
console.log('');
