import type { MetadataRoute } from 'next';
import { siteRoot } from '@/lib/site';
import { indexable } from '@/lib/release';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteRoot}/sitemap.xml`,
  };
}
