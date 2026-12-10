import type { CategoryId } from './categories';
import type { Picture } from './images';
import { site } from './site';

/**
 * PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Every project page, card, category list and the prev/next navigation is
 * generated from this list. To add a project:
 *   1. put its photos in assets/photos/ (JPG/PNG, at least 2000 px wide)
 *   2. add an entry below — no layout code needs to change.
 * The order of this list is the order on the site.
 *
 * Text in [square brackets] is a placeholder from the approved design that
 * still needs real information.
 */

export interface GalleryImage {
  image: Picture;
  caption?: string;
  /** Full-bleed, edge-to-edge image instead of the two-column layout */
  wide?: boolean;
}

export interface Material {
  name: string;
  use: string;
  /** Swatch colour (approximation for screen) */
  color: string;
}

export interface Project {
  slug: string;
  title: string;
  category: CategoryId;
  /** Marks a clearly replaceable placeholder slot from the design */
  placeholder?: boolean;
  location: string;
  area?: string;
  scope?: string;
  year?: string;
  rooms?: string;
  /** One sentence for cards, category lists and page metadata */
  summary: string;
  /** Large opening sentence on the project page */
  lead: string;
  body: string[];
  cover: Picture;
  gallery: GalleryImage[];
  /** Optional drawing shown next to the materials list */
  plan?: { drawing: 'house-by-the-field'; caption: string };
  materials?: Material[];
}

const allProjects: Project[] = [
  {
    slug: 'house-by-the-field',
    title: 'House by the Field',
    category: 'residential',
    location: '[Location]',
    area: '[000 m²]',
    scope: 'Full Interior Design',
    year: '[Year]',
    rooms: 'Kitchen, living, dining',
    summary: 'One open room for cooking, eating and resting — turned towards the fields.',
    lead: 'One open room for cooking, eating and resting — turned towards the fields.',
    body: [
      'Oak veneer runs from the tall kitchen wall down to the base units and peninsula, balanced by a pale stone worktop and soft linen curtains. Pendant lights mark the dining table and the kitchen, so each part of the room has its own light in the evening. [One or two sentences about the clients and their brief.]',
    ],
    cover: {
      src: 'kitchen-open-plan',
      alt: 'Open-plan kitchen in oak veneer with a stone peninsula, dining table and sofa facing tall windows',
    },
    gallery: [
      {
        image: { src: 'kitchen-wall', alt: 'Floor-to-ceiling oak cabinetry with built-in black oven and fridge' },
        caption: 'Kitchen wall — handleless oak fronts, appliances set in one line.',
      },
      {
        image: {
          src: 'kitchen-open-plan',
          alt: 'Detail of oak base units with light falling across the fronts',
          position: '78% 75%',
        },
        caption: 'Framed oak fronts in late-afternoon light.',
      },
      {
        image: {
          src: 'kitchen-open-plan',
          alt: 'Dining table under sculptural pendants beside a large window',
          position: '30% 55%',
        },
        wide: true,
      },
    ],
    plan: { drawing: 'house-by-the-field', caption: 'Approved functional layout — kitchen, dining and living.' },
    materials: [
      { name: 'Oak veneer', use: 'Kitchen fronts & tall units', color: '#9C7A58' },
      { name: 'Warm white stone', use: 'Worktop & splashback', color: '#ECE6DC' },
      { name: 'Natural linen', use: 'Floor-length curtains', color: '#D3C8B8' },
      { name: 'Matte black', use: 'Oven, fridge, sink', color: '#242321' },
      { name: 'Wall paint', use: '[NCS code]', color: '#CFC7BC' },
    ],
  },
  {
    slug: 'brick-and-oak-bathroom',
    title: 'Brick & Oak Bathroom',
    category: 'individual-rooms',
    location: '[Location]',
    area: '[00 m²]',
    scope: '[Package]',
    year: '[Year]',
    rooms: 'Bathroom',
    summary: 'A warm bathroom built around an exposed brick wall and a solid oak washstand.',
    lead: 'A warm bathroom built around an exposed brick wall.',
    body: [
      'The brick wall runs the full length of the room, with an oak washstand, a vessel basin and a wood-framed mirror set against it. Two glass pendants hang low over the basin, while matte black taps, a black ladder radiator and slatted blinds tie the details together. A patterned floor tile and a bath under the window complete the room. [One or two sentences about the clients and their brief.]',
    ],
    cover: { src: 'bathroom-brick', alt: 'Bathroom with an exposed brick wall, oak vanity and glass pendant lamps' },
    gallery: [
      {
        image: {
          src: 'bathroom-brick',
          alt: 'Oak washstand with a white vessel basin and black wall-mounted tap',
          position: '45% 62%',
        },
        caption: 'Oak washstand with drawers and an open slatted shelf.',
      },
      {
        image: {
          src: 'bathroom-brick',
          alt: 'Glass pendant lamp in front of the brick wall',
          position: '22% 35%',
        },
        caption: 'Glass pendants hung low against the brick.',
      },
    ],
    materials: [
      { name: 'Exposed brick', use: 'Feature wall', color: '#9A5B3E' },
      { name: 'Oiled oak', use: 'Washstand & mirror frame', color: '#A9774A' },
      { name: 'Patterned tile', use: 'Floor', color: '#D9D0C3' },
      { name: 'Matte black', use: 'Taps, radiator, blinds', color: '#242321' },
    ],
  },
  {
    slug: 'under-the-eaves',
    title: 'Under the Eaves',
    category: 'individual-rooms',
    location: '[Location]',
    area: '[00 m²]',
    scope: '[Package]',
    year: '[Year]',
    rooms: 'Attic bathroom',
    summary: 'An attic bathroom in warm oak and stone-look tiles, lit by a round backlit mirror.',
    lead: 'An attic bathroom that makes the most of a sloping ceiling.',
    body: [
      'Vertical stone-look tiles follow the line of the roof, with a round backlit mirror and globe wall lights at its centre. Oak cabinetry wraps the corner beneath a pale worktop, and brushed brass taps add a warm accent against the tile. [One or two sentences about the clients and their brief.]',
    ],
    cover: {
      src: 'bathroom-attic',
      alt: 'Attic bathroom with oak cabinetry, stone-look vertical tiles and a round backlit mirror',
    },
    gallery: [
      {
        image: {
          src: 'bathroom-attic',
          alt: 'Brushed brass wall-mounted tap above an undermount basin',
          position: '45% 52%',
        },
        caption: 'Brushed brass fittings set into the tiled wall.',
      },
      {
        image: { src: 'bathroom-attic', alt: 'Oak vanity drawers with a dark recessed handle line', position: '70% 82%' },
        caption: 'Handleless oak fronts under a pale worktop.',
      },
    ],
    materials: [
      { name: 'Oak veneer', use: 'Vanity & tall units', color: '#B48B62' },
      { name: 'Stone-look tile', use: 'Wall, laid vertically', color: '#A9A391' },
      { name: 'Brushed brass', use: 'Taps & shower', color: '#B08D57' },
      { name: 'Warm white', use: 'Worktop & ceiling', color: '#ECE6DC' },
    ],
  },
  {
    slug: 'commercial-project',
    title: '[Project name]',
    category: 'commercial',
    placeholder: true,
    location: '[Location]',
    area: '[000 m²]',
    scope: '[Package]',
    year: '[Year]',
    rooms: '[Rooms designed]',
    summary: '[Short description of the project.]',
    lead: '[One sentence about the space.]',
    body: ['[A few sentences about the project, the brief and the solutions.]'],
    cover: { placeholder: 'Commercial project photo' },
    gallery: [
      { image: { placeholder: 'Project photo' }, caption: '[Caption]' },
      { image: { placeholder: 'Project photo' }, caption: '[Caption]' },
    ],
  },
  {
    slug: 'room-project',
    title: '[Project name]',
    category: 'individual-rooms',
    placeholder: true,
    location: '[Location]',
    area: '[00 m²]',
    scope: '[Package]',
    year: '[Year]',
    rooms: '[Room]',
    summary: '[Short description of the project.]',
    lead: '[One sentence about the room.]',
    body: ['[A few sentences about the project, the brief and the solutions.]'],
    cover: { placeholder: 'Room project photo' },
    gallery: [
      { image: { placeholder: 'Project photo' }, caption: '[Caption]' },
      { image: { placeholder: 'Project photo' }, caption: '[Caption]' },
    ],
  },
  {
    slug: 'residential-project',
    title: '[Project name]',
    category: 'residential',
    placeholder: true,
    location: '[Location]',
    area: '[000 m²]',
    scope: '[Package]',
    year: '[Year]',
    rooms: '[Rooms designed]',
    summary: '[Short description of the project.]',
    lead: '[One sentence about the home.]',
    body: ['[A few sentences about the project, the brief and the solutions.]'],
    cover: { placeholder: 'Residential project photo' },
    gallery: [
      { image: { placeholder: 'Project photo' }, caption: '[Caption]' },
      { image: { placeholder: 'Project photo' }, caption: '[Caption]' },
    ],
  },
];

export const projects: Project[] = allProjects.filter((p) => site.showPlaceholderProjects || !p.placeholder);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsIn(category: CategoryId) {
  return projects.filter((p) => p.category === category);
}

export function projectHref(p: Pick<Project, 'slug'>) {
  return `/portfolio/${p.slug}/`;
}

export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

/** Two-digit index used throughout the design ("01", "02"…) */
export function pad(n: number) {
  return String(n).padStart(2, '0');
}
