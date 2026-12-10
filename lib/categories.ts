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

export const categories: Category[] = [
  {
    id: 'residential',
    name: 'Residential Buildings',
    label: 'Residential',
    singular: 'Residential Building',
    intro: 'Whole houses and apartments, planned from the floor plan up.',
    href: '/portfolio/residential/',
  },
  {
    id: 'commercial',
    name: 'Commercial & Service Spaces',
    label: 'Commercial',
    singular: 'Commercial & Service Space',
    intro: 'Places of work and service — designed for the people who use them every day.',
    href: '/portfolio/commercial/',
  },
  {
    id: 'individual-rooms',
    name: 'Individual Rooms',
    label: 'Room',
    singular: 'Individual Room',
    intro: 'Kitchens, bathrooms and single rooms — one space, thought through in detail.',
    href: '/portfolio/individual-rooms/',
  },
];

export function getCategory(id: CategoryId): Category {
  const c = categories.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown category ${id}`);
  return c;
}
