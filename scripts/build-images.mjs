/**
 * Generates responsive WebP variants + a manifest for every photo in assets/photos.
 * Add a new photo to assets/photos/, run `npm run images`, then reference it by
 * its file name (without extension) in lib/projects.ts.
 */
import sharp from 'sharp';
import { readdir, mkdir, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve('assets/photos');
const OUT = path.resolve('public/img');
const WIDTHS = [320, 480, 640, 960, 1280, 1920, 2560];
const QUALITY = 76;

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = file.replace(/\.[^.]+$/, '');
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (!widths.includes(meta.width) && meta.width < WIDTHS.at(-1)) widths.push(meta.width);
  for (const w of widths) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    try {
      const [o, i] = await Promise.all([stat(out), stat(input)]);
      if (o.mtimeMs > i.mtimeMs) continue;
    } catch {}
    await sharp(input).resize({ width: w }).webp({ quality: QUALITY }).toFile(out);
  }
  const blur = await sharp(input).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    width: meta.width,
    height: meta.height,
    widths,
    blurDataURL: `data:image/webp;base64,${blur.toString('base64')}`,
  };
  console.log(`✓ ${name} (${widths.join(', ')})`);
}

// Open Graph image (1200×630) from the first homepage photo.
await sharp(path.join(SRC, 'kitchen-open-plan.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 82 })
  .toFile(path.resolve('public/og-image.jpg'));

await writeFile(path.resolve('lib/image-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Manifest written for ${files.length} photos.`);
