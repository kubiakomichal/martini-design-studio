import { site, siteRoot } from '@/lib/site';

const isReal = (v: string | null | undefined) => !!v && !/^\[.*\]$/.test(v);

/** schema.org data for search engines. Placeholder values are left out automatically. */
export function StructuredData() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    description: site.description,
    url: siteRoot + '/',
    image: `${siteRoot}/og-image.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.town,
      addressRegion: site.location.region,
      addressCountry: 'PL',
    },
    areaServed: ['Poland', 'Europe'],
    knowsAbout: ['Interior design', 'Space planning', '3D visualization', 'Technical documentation'],
  };
  if (isReal(site.phone.label)) data.telephone = site.phone.label;
  if (isReal(site.email.label)) data.email = site.email.label;
  if (site.instagram.href) data.sameAs = [site.instagram.href];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
