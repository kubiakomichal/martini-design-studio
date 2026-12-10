import manifest from './image-manifest.json';

type Entry = { width: number; height: number; widths: number[]; blurDataURL: string };
const images = manifest as Record<string, Entry>;
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Maps a photo key + requested width to the closest pre-generated WebP file. */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const entry = images[src];
  if (!entry) return src;
  const w = entry.widths.find((x) => x >= width) ?? entry.widths[entry.widths.length - 1];
  return `${base}/img/${src}-${w}.webp`;
}
