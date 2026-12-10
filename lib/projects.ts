import type { CategoryId } from './categories';
import type { Picture } from './images';
import { site } from './site';
import { localize, projectPath, type L, type Locale, type Localized } from './i18n';

/**
 * PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Every project page, card, category list and the prev/next navigation is
 * generated from this list. To add a project:
 *   1. put its photos in assets/photos/ (JPG/PNG, at least 2000 px wide)
 *   2. add an entry below — no layout code needs to change.
 * The order of this list is the order on the site.
 * Texts are written as { pl: '…', en: '…' }.
 *
 * Text in [square brackets] is a placeholder from the approved design that
 * still needs real information.
 */

type Pic = Picture | { src: Extract<Picture, { src: unknown }>['src']; alt: L; position?: string } | { placeholder: L };

interface ProjectData {
  slug: string;
  title: L;
  category: CategoryId;
  /** Marks a clearly replaceable placeholder slot from the design */
  placeholder?: boolean;
  location: L;
  area?: string;
  scope?: L;
  year?: L;
  rooms?: L;
  /** One sentence for cards, category lists and page metadata */
  summary: L;
  /** Large opening sentence on the project page */
  lead: L;
  body: L[];
  cover: Pic;
  gallery: { image: Pic; caption?: L; /** Full-bleed image */ wide?: boolean }[];
  /** Optional drawing shown next to the materials list */
  plan?: { drawing: 'house-by-the-field'; caption: L };
  materials?: { name: L; use: L; /** Swatch colour (approximation for screen) */ color: string }[];
}

const loc = { pl: '[Lokalizacja]', en: '[Location]' };
const yr = { pl: '[Rok]', en: '[Year]' };
const pkg = { pl: '[Pakiet]', en: '[Package]' };
const blackMatte = { pl: 'Czarny mat', en: 'Matte black' };
const photoPh = { placeholder: { pl: 'Zdjęcie projektu', en: 'Project photo' } };
const capPh = { pl: '[Podpis]', en: '[Caption]' };
const namePh = { pl: '[Nazwa projektu]', en: '[Project name]' };
const summaryPh = { pl: '[Krótki opis projektu.]', en: '[Short description of the project.]' };
const bodyPh = { pl: '[Kilka zdań o projekcie, oczekiwaniach i zastosowanych rozwiązaniach.]', en: '[A few sentences about the project, the brief and the solutions.]' };

const allProjects: ProjectData[] = [
  {
    slug: 'house-by-the-field',
    title: { pl: 'Dom przy polu', en: 'House by the Field' },
    category: 'residential',
    location: loc,
    area: '[000 m²]',
    scope: { pl: 'Pełny projekt wnętrza', en: 'Full Interior Design' },
    year: yr,
    rooms: { pl: 'Kuchnia, salon, jadalnia', en: 'Kitchen, living, dining' },
    summary: {
      pl: 'Jedno otwarte wnętrze do gotowania, jedzenia i odpoczynku — zwrócone w stronę pól.',
      en: 'One open room for cooking, eating and resting — turned towards the fields.',
    },
    lead: {
      pl: 'Jedno otwarte wnętrze do gotowania, jedzenia i odpoczynku — zwrócone w stronę pól.',
      en: 'One open room for cooking, eating and resting — turned towards the fields.',
    },
    body: [
      {
        pl: 'Fornir dębowy biegnie od wysokiej zabudowy kuchennej po szafki dolne i półwysep, zrównoważony jasnym kamiennym blatem i miękkimi lnianymi zasłonami. Lampy wiszące wyznaczają stół i kuchnię, więc wieczorem każda część pomieszczenia ma własne światło. [Jedno lub dwa zdania o klientach i ich oczekiwaniach.]',
        en: 'Oak veneer runs from the tall kitchen wall down to the base units and peninsula, balanced by a pale stone worktop and soft linen curtains. Pendant lights mark the dining table and the kitchen, so each part of the room has its own light in the evening. [One or two sentences about the clients and their brief.]',
      },
    ],
    cover: {
      src: 'kitchen-open-plan',
      alt: {
        pl: 'Otwarta kuchnia z fornirem dębowym, kamiennym półwyspem, stołem i sofą zwróconymi do wysokich okien',
        en: 'Open-plan kitchen in oak veneer with a stone peninsula, dining table and sofa facing tall windows',
      },
    },
    gallery: [
      {
        image: {
          src: 'kitchen-wall',
          alt: { pl: 'Dębowa zabudowa od podłogi do sufitu z wbudowanym czarnym piekarnikiem i lodówką', en: 'Floor-to-ceiling oak cabinetry with built-in black oven and fridge' },
        },
        caption: { pl: 'Ściana kuchenna — dębowe fronty bez uchwytów, sprzęty w jednej linii.', en: 'Kitchen wall — handleless oak fronts, appliances set in one line.' },
      },
      {
        image: {
          src: 'kitchen-open-plan',
          alt: { pl: 'Detal dębowych szafek dolnych w padającym świetle', en: 'Detail of oak base units with light falling across the fronts' },
          position: '78% 75%',
        },
        caption: { pl: 'Dębowe fronty z ramką w popołudniowym świetle.', en: 'Framed oak fronts in late-afternoon light.' },
      },
      {
        image: {
          src: 'kitchen-open-plan',
          alt: { pl: 'Stół pod rzeźbiarskimi lampami wiszącymi obok dużego okna', en: 'Dining table under sculptural pendants beside a large window' },
          position: '30% 55%',
        },
        wide: true,
      },
    ],
    plan: {
      drawing: 'house-by-the-field',
      caption: { pl: 'Zatwierdzony układ funkcjonalny — kuchnia, jadalnia i salon.', en: 'Approved functional layout — kitchen, dining and living.' },
    },
    materials: [
      { name: { pl: 'Fornir dębowy', en: 'Oak veneer' }, use: { pl: 'Fronty kuchenne i wysoka zabudowa', en: 'Kitchen fronts & tall units' }, color: '#9C7A58' },
      { name: { pl: 'Ciepły biały kamień', en: 'Warm white stone' }, use: { pl: 'Blat i ściana nad blatem', en: 'Worktop & splashback' }, color: '#ECE6DC' },
      { name: { pl: 'Naturalny len', en: 'Natural linen' }, use: { pl: 'Zasłony do podłogi', en: 'Floor-length curtains' }, color: '#D3C8B8' },
      { name: blackMatte, use: { pl: 'Piekarnik, lodówka, zlew', en: 'Oven, fridge, sink' }, color: '#242321' },
      { name: { pl: 'Farba ścienna', en: 'Wall paint' }, use: { pl: '[Kod NCS]', en: '[NCS code]' }, color: '#CFC7BC' },
    ],
  },
  {
    slug: 'brick-and-oak-bathroom',
    title: { pl: 'Łazienka z cegłą i dębem', en: 'Brick & Oak Bathroom' },
    category: 'individual-rooms',
    location: loc,
    area: '[00 m²]',
    scope: pkg,
    year: yr,
    rooms: { pl: 'Łazienka', en: 'Bathroom' },
    summary: {
      pl: 'Ciepła łazienka zbudowana wokół ściany z odsłoniętej cegły i umywalki na litym dębie.',
      en: 'A warm bathroom built around an exposed brick wall and a solid oak washstand.',
    },
    lead: { pl: 'Ciepła łazienka zbudowana wokół ściany z odsłoniętej cegły.', en: 'A warm bathroom built around an exposed brick wall.' },
    body: [
      {
        pl: 'Ceglana ściana biegnie przez całą długość pomieszczenia, a na jej tle stoją dębowa szafka, umywalka nablatowa i lustro w drewnianej ramie. Dwie szklane lampy wiszą nisko nad umywalką, a czarne matowe baterie, czarny grzejnik drabinkowy i żaluzje spinają detale. Wzorzysta płytka na podłodze i wanna pod oknem dopełniają wnętrze. [Jedno lub dwa zdania o klientach i ich oczekiwaniach.]',
        en: 'The brick wall runs the full length of the room, with an oak washstand, a vessel basin and a wood-framed mirror set against it. Two glass pendants hang low over the basin, while matte black taps, a black ladder radiator and slatted blinds tie the details together. A patterned floor tile and a bath under the window complete the room. [One or two sentences about the clients and their brief.]',
      },
    ],
    cover: {
      src: 'bathroom-brick',
      alt: { pl: 'Łazienka ze ścianą z odsłoniętej cegły, dębową szafką i szklanymi lampami wiszącymi', en: 'Bathroom with an exposed brick wall, oak vanity and glass pendant lamps' },
    },
    gallery: [
      {
        image: {
          src: 'bathroom-brick',
          alt: { pl: 'Dębowa szafka z białą umywalką nablatową i czarną baterią ścienną', en: 'Oak washstand with a white vessel basin and black wall-mounted tap' },
          position: '45% 62%',
        },
        caption: { pl: 'Dębowa szafka z szufladami i otwartą półką z listew.', en: 'Oak washstand with drawers and an open slatted shelf.' },
      },
      {
        image: {
          src: 'bathroom-brick',
          alt: { pl: 'Szklana lampa wisząca na tle ceglanej ściany', en: 'Glass pendant lamp in front of the brick wall' },
          position: '22% 35%',
        },
        caption: { pl: 'Szklane lampy zawieszone nisko na tle cegły.', en: 'Glass pendants hung low against the brick.' },
      },
    ],
    materials: [
      { name: { pl: 'Odsłonięta cegła', en: 'Exposed brick' }, use: { pl: 'Ściana główna', en: 'Feature wall' }, color: '#9A5B3E' },
      { name: { pl: 'Olejowany dąb', en: 'Oiled oak' }, use: { pl: 'Szafka i rama lustra', en: 'Washstand & mirror frame' }, color: '#A9774A' },
      { name: { pl: 'Płytka ze wzorem', en: 'Patterned tile' }, use: { pl: 'Podłoga', en: 'Floor' }, color: '#D9D0C3' },
      { name: blackMatte, use: { pl: 'Baterie, grzejnik, żaluzje', en: 'Taps, radiator, blinds' }, color: '#242321' },
    ],
  },
  {
    slug: 'under-the-eaves',
    title: { pl: 'Pod skosem', en: 'Under the Eaves' },
    category: 'individual-rooms',
    location: loc,
    area: '[00 m²]',
    scope: pkg,
    year: yr,
    rooms: { pl: 'Łazienka na poddaszu', en: 'Attic bathroom' },
    summary: {
      pl: 'Łazienka na poddaszu w ciepłym dębie i płytkach imitujących kamień, oświetlona okrągłym podświetlanym lustrem.',
      en: 'An attic bathroom in warm oak and stone-look tiles, lit by a round backlit mirror.',
    },
    lead: { pl: 'Łazienka na poddaszu, która w pełni wykorzystuje skos dachu.', en: 'An attic bathroom that makes the most of a sloping ceiling.' },
    body: [
      {
        pl: 'Pionowo układane płytki imitujące kamień podążają za linią dachu, a w centrum znajdują się okrągłe podświetlane lustro i kuliste kinkiety. Dębowa zabudowa obiega narożnik pod jasnym blatem, a szczotkowane mosiężne baterie dodają ciepłego akcentu na tle płytek. [Jedno lub dwa zdania o klientach i ich oczekiwaniach.]',
        en: 'Vertical stone-look tiles follow the line of the roof, with a round backlit mirror and globe wall lights at its centre. Oak cabinetry wraps the corner beneath a pale worktop, and brushed brass taps add a warm accent against the tile. [One or two sentences about the clients and their brief.]',
      },
    ],
    cover: {
      src: 'bathroom-attic',
      alt: {
        pl: 'Łazienka na poddaszu z dębową zabudową, pionowymi płytkami imitującymi kamień i okrągłym podświetlanym lustrem',
        en: 'Attic bathroom with oak cabinetry, stone-look vertical tiles and a round backlit mirror',
      },
    },
    gallery: [
      {
        image: {
          src: 'bathroom-attic',
          alt: { pl: 'Szczotkowana mosiężna bateria ścienna nad umywalką podblatową', en: 'Brushed brass wall-mounted tap above an undermount basin' },
          position: '45% 52%',
        },
        caption: { pl: 'Szczotkowana mosiężna armatura w ścianie z płytek.', en: 'Brushed brass fittings set into the tiled wall.' },
      },
      {
        image: {
          src: 'bathroom-attic',
          alt: { pl: 'Dębowe szuflady szafki z ciemną linią frezowanego uchwytu', en: 'Oak vanity drawers with a dark recessed handle line' },
          position: '70% 82%',
        },
        caption: { pl: 'Dębowe fronty bez uchwytów pod jasnym blatem.', en: 'Handleless oak fronts under a pale worktop.' },
      },
    ],
    materials: [
      { name: { pl: 'Fornir dębowy', en: 'Oak veneer' }, use: { pl: 'Szafka i wysoka zabudowa', en: 'Vanity & tall units' }, color: '#B48B62' },
      { name: { pl: 'Płytka imitująca kamień', en: 'Stone-look tile' }, use: { pl: 'Ściana, układana pionowo', en: 'Wall, laid vertically' }, color: '#A9A391' },
      { name: { pl: 'Szczotkowany mosiądz', en: 'Brushed brass' }, use: { pl: 'Baterie i prysznic', en: 'Taps & shower' }, color: '#B08D57' },
      { name: { pl: 'Ciepła biel', en: 'Warm white' }, use: { pl: 'Blat i sufit', en: 'Worktop & ceiling' }, color: '#ECE6DC' },
    ],
  },
  {
    slug: 'commercial-project',
    title: namePh,
    category: 'commercial',
    placeholder: true,
    location: loc,
    area: '[000 m²]',
    scope: pkg,
    year: yr,
    rooms: { pl: '[Projektowane pomieszczenia]', en: '[Rooms designed]' },
    summary: summaryPh,
    lead: { pl: '[Jedno zdanie o przestrzeni.]', en: '[One sentence about the space.]' },
    body: [bodyPh],
    cover: { placeholder: { pl: 'Zdjęcie projektu komercyjnego', en: 'Commercial project photo' } },
    gallery: [{ image: photoPh, caption: capPh }, { image: photoPh, caption: capPh }],
  },
  {
    slug: 'room-project',
    title: namePh,
    category: 'individual-rooms',
    placeholder: true,
    location: loc,
    area: '[00 m²]',
    scope: pkg,
    year: yr,
    rooms: { pl: '[Pomieszczenie]', en: '[Room]' },
    summary: summaryPh,
    lead: { pl: '[Jedno zdanie o pomieszczeniu.]', en: '[One sentence about the room.]' },
    body: [bodyPh],
    cover: { placeholder: { pl: 'Zdjęcie wnętrza', en: 'Room project photo' } },
    gallery: [{ image: photoPh, caption: capPh }, { image: photoPh, caption: capPh }],
  },
  {
    slug: 'residential-project',
    title: namePh,
    category: 'residential',
    placeholder: true,
    location: loc,
    area: '[000 m²]',
    scope: pkg,
    year: yr,
    rooms: { pl: '[Projektowane pomieszczenia]', en: '[Rooms designed]' },
    summary: summaryPh,
    lead: { pl: '[Jedno zdanie o domu.]', en: '[One sentence about the home.]' },
    body: [bodyPh],
    cover: { placeholder: { pl: 'Zdjęcie projektu mieszkalnego', en: 'Residential project photo' } },
    gallery: [{ image: photoPh, caption: capPh }, { image: photoPh, caption: capPh }],
  },
];

export type Project = Omit<Localized<ProjectData>, 'cover' | 'gallery'> & {
  cover: Picture;
  gallery: { image: Picture; caption?: string; wide?: boolean }[];
};
export type GalleryImage = Project['gallery'][number];

const visible = allProjects.filter((p) => site.showPlaceholderProjects || !p.placeholder);

export function getProjects(locale: Locale): Project[] {
  return visible.map((p) => localize(p, locale) as unknown as Project);
}

export function getProject(slug: string, locale: Locale) {
  return getProjects(locale).find((p) => p.slug === slug);
}

export function projectsIn(category: CategoryId, locale: Locale) {
  return getProjects(locale).filter((p) => p.category === category);
}

export const projectSlugs = visible.map((p) => p.slug);
export const realProjectSlugs = visible.filter((p) => !p.placeholder).map((p) => p.slug);

export function projectHref(p: Pick<Project, 'slug'>, locale: Locale) {
  return projectPath(locale, p.slug);
}

export function neighbours(slug: string, locale: Locale) {
  const list = getProjects(locale);
  const i = list.findIndex((p) => p.slug === slug);
  const n = list.length;
  return { prev: list[(i - 1 + n) % n], next: list[(i + 1) % n] };
}

/** Two-digit index used throughout the design ("01", "02"…) */
export function pad(n: number) {
  return String(n).padStart(2, '0');
}
