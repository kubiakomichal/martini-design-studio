import { localize, type Locale } from './i18n';

/**
 * Studio details shown in the header, menu, footer and contact page.
 *
 * Values in [square brackets] are placeholders from the approved design.
 * Replace them with real details — while `href` is null the item is shown as
 * plain text, so there are never dead links.
 * Texts written as { pl, en } are shown in that language.
 */
export const site = {
  name: 'Martini Design Studio',
  /** Origin of the live site, without the sub-folder, e.g. https://martinidesign.pl */
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com').replace(/\/$/, ''),
  description: {
    pl: 'Studio projektowania wnętrz ze Zduńskiej Woli. Domy, mieszkania, lokale usługowe i pojedyncze pomieszczenia — projektowane do prawdziwego życia, w całej Polsce i za granicą.',
    en: 'Interior design studio from Zduńska Wola, Poland. Homes, apartments, service spaces and single rooms — designed for real life, across Poland and abroad.',
  },
  tagline: {
    pl: 'Projektowanie wnętrz — Zduńska Wola, Polska i zagranica',
    en: 'Interior design — Zduńska Wola, Poland & abroad',
  },
  location: {
    town: 'Zduńska Wola',
    region: { pl: 'województwo łódzkie', en: 'Łódź Voivodeship' },
    country: { pl: 'Polska', en: 'Poland' },
    reach: { pl: 'Projekty w całej Polsce i za granicą', en: 'Projects across Poland & abroad' },
    short: { pl: 'Polska i zagranica', en: 'Poland & abroad' },
  },
  designerName: { pl: '[Twoje imię]', en: '[Your name]' },
  phone: { label: '[+48 000 000 000]', href: null as string | null },
  email: { label: '[hello@yourdomain.pl]', href: null as string | null },
  instagram: { label: '[@martini.design.studio]', href: null as string | null },
  /** Show the empty, clearly marked project slots from the design. Set to false at launch. */
  showPlaceholderProjects: true,
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '',
  responseTime: { pl: '24 godzin', en: '24 hours' },
};

export function getSite(locale: Locale) {
  return localize(site, locale);
}

/** Full public address of the site including any sub-folder (GitHub Pages: /<repo>) */
export const siteRoot = site.url + (process.env.NEXT_PUBLIC_BASE_PATH || '');
