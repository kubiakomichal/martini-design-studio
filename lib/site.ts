/**
 * Studio details shown in the header, menu, footer and contact page.
 *
 * Values in [square brackets] are placeholders from the approved design.
 * Replace them with real details — while `href` is null the item is shown as
 * plain text, so there are never dead links.
 */
export const site = {
  name: 'Martini Design Studio',
  /** Origin of the live site, without the sub-folder, e.g. https://martinidesign.pl */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com').replace(/\/$/, ''),
  description:
    'Interior design studio from Zduńska Wola, Poland. Homes, apartments, service spaces and single rooms — designed for real life, across Poland and abroad.',
  tagline: 'Interior design — Zduńska Wola, Poland & abroad',
  location: {
    town: 'Zduńska Wola',
    region: 'Łódź Voivodeship',
    country: 'Poland',
    reach: 'Projects across Poland & abroad',
  },
  designerName: '[Your name]',
  phone: { label: '[+48 000 000 000]', href: null as string | null },
  email: { label: '[hello@yourdomain.pl]', href: null as string | null },
  instagram: { label: '[@martini.design.studio]', href: null as string | null },
  /** Show the empty, clearly marked project slots from the design. Set to false at launch. */
  showPlaceholderProjects: true,
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '',
  responseTime: '24 hours',
} as const;

export const nav = [
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/about/', label: 'About Me' },
  { href: '/process/', label: 'Design Process' },
  { href: '/services/', label: 'Services & Contact' },
] as const;

/** Full public address of the site including any sub-folder (GitHub Pages: /<repo>) */
export const siteRoot = site.url + (process.env.NEXT_PUBLIC_BASE_PATH || '');
