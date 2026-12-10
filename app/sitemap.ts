import type { MetadataRoute } from 'next';
import { siteRoot } from '@/lib/site';
import { href, locales, projectPath, type PageKey } from '@/lib/i18n';
import { realProjectSlugs } from '@/lib/projects';

export const dynamic = 'force-static';

const pages: PageKey[] = ['home', 'portfolio', 'residential', 'commercial', 'individual-rooms', 'about', 'process', 'services', 'contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { get: (l: (typeof locales)[number]) => string; home: boolean }[] = [
    ...pages.map((k) => ({ get: (l: (typeof locales)[number]) => href(l, k), home: k === 'home' })),
    ...realProjectSlugs.map((s) => ({ get: (l: (typeof locales)[number]) => projectPath(l, s), home: false })),
  ];
  return entries.flatMap((e) =>
    locales.map((l) => ({
      url: siteRoot + e.get(l),
      changeFrequency: 'monthly' as const,
      priority: e.home ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, siteRoot + e.get(x)])) },
    })),
  );
}
