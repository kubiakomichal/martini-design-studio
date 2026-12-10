/**
 * Builds the QA site into release/ for GitHub Pages; `npm run publish:pages` pushes it to the `release` branch.
 *
 *   npm run release:pages
 *
 * Defaults to https://kubiakomichal.github.io/martini-design-studio/ — override with
 * PAGES_SITE_URL and PAGES_BASE_PATH (use an empty base path for a custom domain).
 * Then run `npm run publish:pages`.
 */
import { execSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync } from 'node:fs';

const env = {
  ...process.env,
  NEXT_PUBLIC_SITE_URL: process.env.PAGES_SITE_URL ?? 'https://kubiakomichal.github.io',
  NEXT_PUBLIC_BASE_PATH: process.env.PAGES_BASE_PATH ?? '/martini-design-studio',
};

execSync('node scripts/release.mjs qa', { stdio: 'inherit', env });

rmSync('release', { recursive: true, force: true });
cpSync('out', 'release', { recursive: true });
// Without this file GitHub runs Jekyll, which drops the _next/ folder and breaks the site.
writeFileSync('release/.nojekyll', '');
console.log(`\n✓ release/ ready for ${env.NEXT_PUBLIC_SITE_URL}${env.NEXT_PUBLIC_BASE_PATH}/ — now run: npm run publish:pages`);
