/**
 * Pushes the built release/ folder to the root of the `release` branch on origin,
 * for GitHub Pages "Deploy from a branch" → branch `release`, folder `/ (root)`.
 *
 *   npm run release:pages     # build into release/
 *   npm run publish:pages     # push release/ to the release branch
 *
 * The release branch holds the built site at its root plus the source code of the current commit
 * (one commit, replaced on every publish). Built files win on any name clash.
 * Your main branch and its history are not touched.
 */
import { execSync } from 'node:child_process';
import { existsSync, rmSync, mkdtempSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const run = (cmd, opts = {}) => execSync(cmd, { stdio: 'inherit', ...opts });
const out = (cmd) => execSync(cmd).toString().trim();

if (!existsSync('release/index.html')) {
  console.error('release/ is empty — run `npm run release:pages` first.');
  process.exit(1);
}

const remote = out('git remote get-url origin');
const name = out('git config user.name || echo "Martini release"');
const email = out('git config user.email || echo "release@localhost"');
const version = JSON.parse(execSync('cat package.json')).version;

// Add the source (committed files of HEAD) next to the built site, without overwriting built files
const src = mkdtempSync(path.join(tmpdir(), 'martini-src-'));
run(`git archive HEAD | tar -x -C "${src}"`);
cpSync(src, 'release', { recursive: true, force: false, errorOnExist: false });
rmSync(src, { recursive: true, force: true });

rmSync('release/.git', { recursive: true, force: true });
const git = (args) => run(`git -C release ${args}`);
git('init -q -b release');
git(`-c user.name="${name}" -c user.email="${email}" add -A`);
git(`-c user.name="${name}" -c user.email="${email}" commit -q -m "QA site v${version} (${new Date().toISOString()})"`);
git(`push -f "${remote}" release`);
rmSync('release/.git', { recursive: true, force: true });

console.log('\n✓ Pushed to branch "release". Pages: Settings → Pages → Deploy from a branch → release / (root).');
