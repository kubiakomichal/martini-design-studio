/**
 * Languages
 * ---------------------------------------------------------------------------
 * Polish is the default language and lives at the root of the site (/).
 * English lives under /en/. Every text that differs per language is written
 * as { pl: '…', en: '…' } and picked with `localize()`.
 */
export const locales = ['pl', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pl';

export type L<T = string> = { pl: T; en: T };

/** Replaces every { pl, en } pair inside a value with the text for one language. */
export type Localized<T> = T extends L<infer U>
  ? Localized<U>
  : T extends readonly (infer I)[]
    ? Localized<I>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

function isPair(v: unknown): v is L<unknown> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const k = Object.keys(v);
  return k.length === 2 && 'pl' in v && 'en' in v;
}

export function localize<T>(value: T, locale: Locale): Localized<T> {
  if (isPair(value)) return localize(value[locale], locale) as Localized<T>;
  if (Array.isArray(value)) return value.map((v) => localize(v, locale)) as Localized<T>;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = localize(v, locale);
    return out as Localized<T>;
  }
  return value as Localized<T>;
}

/* ---------------------------------------------------------------- routes */

export type PageKey =
  | 'home' | 'portfolio' | 'residential' | 'commercial' | 'individual-rooms'
  | 'about' | 'process' | 'services' | 'contact';

const paths: Record<Locale, Record<PageKey, string>> = {
  pl: {
    home: '/',
    portfolio: '/portfolio/',
    residential: '/portfolio/mieszkalne/',
    commercial: '/portfolio/komercyjne/',
    'individual-rooms': '/portfolio/pojedyncze-wnetrza/',
    about: '/o-mnie/',
    process: '/proces/',
    services: '/uslugi/',
    contact: '/kontakt/',
  },
  en: {
    home: '/en/',
    portfolio: '/en/portfolio/',
    residential: '/en/portfolio/residential/',
    commercial: '/en/portfolio/commercial/',
    'individual-rooms': '/en/portfolio/individual-rooms/',
    about: '/en/about/',
    process: '/en/process/',
    services: '/en/services/',
    contact: '/en/contact/',
  },
};

export function href(locale: Locale, key: PageKey) {
  return paths[locale][key];
}

export function projectPath(locale: Locale, slug: string) {
  return `${locale === 'en' ? '/en' : ''}/portfolio/${slug}/`;
}

/** canonical + hreflang links for a page */
export function alternates(locale: Locale, page: PageKey | { project: string }) {
  const get = (l: Locale) => (typeof page === 'string' ? href(l, page) : projectPath(l, page.project));
  return {
    canonical: get(locale),
    languages: { pl: get('pl'), en: get('en'), 'x-default': get('pl') },
  };
}

const norm = (p: string) => (p.endsWith('/') ? p : p + '/');

export function localeOf(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'pl';
}

/** Which page a path belongs to (pathname from usePathname, without the base path) */
export function pageOf(pathname: string): { key: PageKey } | { project: string } | null {
  const p = norm(pathname);
  const l = localeOf(p);
  for (const [k, v] of Object.entries(paths[l]) as [PageKey, string][]) if (v === p) return { key: k };
  const m = p.match(/^(?:\/en)?\/portfolio\/([^/]+)\/$/);
  return m ? { project: m[1] } : null;
}

/** The same page in another language (falls back to that language's homepage) */
export function switchPath(pathname: string, to: Locale) {
  const page = pageOf(pathname);
  if (!page) return href(to, 'home');
  return 'key' in page ? href(to, page.key) : projectPath(to, page.project);
}

export const ogLocale: Record<Locale, string> = { pl: 'pl_PL', en: 'en_GB' };
