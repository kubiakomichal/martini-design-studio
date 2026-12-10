import { href, localize, type L, type Locale } from './i18n';

export type CategoryId = 'residential' | 'commercial' | 'individual-rooms';

export interface Category {
  id: CategoryId;
  /** Full name used in navigation and headings */
  name: string;
  /** Short label used on project cards */
  label: string;
  /** Singular label used in project specifications */
  singular: string;
  intro: string;
  href: string;
}

const data: { id: CategoryId; name: L; label: L; singular: L; intro: L }[] = [
  {
    id: 'residential',
    name: { pl: 'Budynki mieszkalne', en: 'Residential Buildings' },
    label: { pl: 'Mieszkalne', en: 'Residential' },
    singular: { pl: 'Budynek mieszkalny', en: 'Residential Building' },
    intro: {
      pl: 'Całe domy i mieszkania, planowane od rzutu w górę.',
      en: 'Whole houses and apartments, planned from the floor plan up.',
    },
  },
  {
    id: 'commercial',
    name: { pl: 'Lokale komercyjne i usługowe', en: 'Commercial & Service Spaces' },
    label: { pl: 'Komercyjne', en: 'Commercial' },
    singular: { pl: 'Lokal komercyjny lub usługowy', en: 'Commercial & Service Space' },
    intro: {
      pl: 'Miejsca pracy i usług — projektowane dla ludzi, którzy korzystają z nich na co dzień.',
      en: 'Places of work and service — designed for the people who use them every day.',
    },
  },
  {
    id: 'individual-rooms',
    name: { pl: 'Pojedyncze wnętrza', en: 'Individual Rooms' },
    label: { pl: 'Wnętrze', en: 'Room' },
    singular: { pl: 'Pojedyncze wnętrze', en: 'Individual Room' },
    intro: {
      pl: 'Kuchnie, łazienki i pojedyncze pokoje — jedna przestrzeń, przemyślana w każdym detalu.',
      en: 'Kitchens, bathrooms and single rooms — one space, thought through in detail.',
    },
  },
];

export function getCategories(locale: Locale): Category[] {
  return data.map((c) => ({ ...localize(c, locale), href: href(locale, c.id) }));
}

export function getCategory(id: CategoryId, locale: Locale): Category {
  const c = getCategories(locale).find((x) => x.id === id);
  if (!c) throw new Error(`Unknown category ${id}`);
  return c;
}
