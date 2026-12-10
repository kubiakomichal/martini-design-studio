import type { MetadataRoute } from 'next';
import { siteRoot } from '@/lib/site';
import { categories } from '@/lib/categories';
import { projects, projectHref } from '@/lib/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteRoot;
  const paths = [
    '/',
    '/portfolio/',
    ...categories.map((c) => c.href),
    ...projects.filter((p) => !p.placeholder).map(projectHref),
    '/about/',
    '/process/',
    '/services/',
    '/contact/',
  ];
  return paths.map((p) => ({ url: base + p, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
