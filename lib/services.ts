import { localize, type L, type Locale } from './i18n';

export type PackageId = 'full' | 'essential';

const packages = [
  {
    id: 'full' as PackageId,
    name: { pl: 'Pełny projekt wnętrza', en: 'Full Interior Design' },
    short: { pl: 'Wszystkie pięć etapów', en: 'All five stages' },
    color: 'var(--accent-olive)',
    description: {
      pl: 'Kompleksowe wsparcie przez cały proces — od pierwszej rozmowy po końcową dokumentację techniczną.',
      en: 'Complete support through the whole process — from our first conversation to the final technical documentation.',
    },
    includes: [
      { pl: 'Konsultacja wstępna', en: 'Initial Consultation' },
      { pl: 'Układ funkcjonalny', en: 'Functional Layout' },
      { pl: 'Modelowanie 3D z panoramami 360°', en: '3D Modelling with 360° panoramas' },
      { pl: 'Dobór materiałów', en: 'Material Selection' },
      { pl: 'Wizualizacje końcowe i dokumentacja techniczna', en: 'Final Visualizations & Technical Documentation' },
    ],
    focus: undefined as L[] | undefined,
    idealFor: {
      pl: 'chcesz, żeby jedna osoba prowadziła Cię przez każdą decyzję — styl, układ, materiały i rysunki, z których korzystają wykonawcy.',
      en: 'want one person to guide every decision — style, layout, materials and the drawings your contractors build from.',
    },
  },
  {
    id: 'essential' as PackageId,
    name: { pl: 'Projekt podstawowy', en: 'Essential Design' },
    short: { pl: 'Układ i część techniczna', en: 'Layout & technical' },
    color: 'var(--accent-slate)',
    description: {
      pl: 'Gdy wiesz już, jak ma wyglądać Twoje wnętrze, i potrzebujesz kogoś, kto sprawi, że zadziała w praktyce.',
      en: 'For when you already know the look you want, and need a professional to make it work in practice.',
    },
    includes: [
      { pl: 'Konsultacja wstępna', en: 'Initial Consultation' },
      { pl: 'Układ funkcjonalny', en: 'Functional Layout' },
      { pl: 'Podstawowa dokumentacja techniczna', en: 'Basic Technical Documentation' },
    ],
    focus: [
      { pl: 'Ustawienie mebli', en: 'Furniture arrangement' },
      { pl: 'Optymalizacja przestrzeni', en: 'Space optimisation' },
      { pl: 'Projekt instalacji elektrycznej', en: 'Electrical installation planning' },
      { pl: 'Rozmieszczenie instalacji wod.-kan.', en: 'Plumbing layout' },
      { pl: 'Rozwiązania funkcjonalne i ergonomiczne', en: 'Functional & ergonomic solutions' },
    ] as L[] | undefined,
    idealFor: {
      pl: 'wiesz, czego chcesz pod względem estetyki, i potrzebujesz pomocy, żeby te pomysły sprawdzały się na co dzień.',
      en: 'know what you want aesthetically, and need help making those ideas work day to day.',
    },
  },
];

const yes = { pl: 'W cenie', en: 'Included' };
const no = { pl: '', en: '' };

/** Comparison table — empty string means "not included" */
const comparison = [
  { stage: { pl: 'Konsultacja wstępna i ankieta', en: 'Initial consultation & questionnaire' }, full: yes, essential: yes },
  { stage: { pl: 'Pomiary na miejscu, jeśli potrzebne', en: 'On-site measurements, if needed' }, full: yes, essential: yes },
  { stage: { pl: 'Alternatywne układy funkcjonalne', en: 'Alternative functional layouts' }, full: yes, essential: yes },
  { stage: { pl: 'Model 3D i panoramy 360° każdego pomieszczenia', en: '3D model & 360° panoramas of every room' }, full: yes, essential: no },
  { stage: { pl: 'Dobór materiałów i wykończeń', en: 'Material & finish selection' }, full: yes, essential: no },
  { stage: { pl: 'Fotorealistyczne wizualizacje', en: 'Photorealistic visualizations' }, full: yes, essential: no },
  { stage: { pl: 'Projekt instalacji elektrycznej i wod.-kan.', en: 'Electrical & plumbing plans' }, full: yes, essential: yes },
  {
    stage: { pl: 'Rysunki techniczne i widoki ścian', en: 'Technical drawings & elevations' },
    full: { pl: 'Pełny zestaw', en: 'Complete set' },
    essential: { pl: 'Zestaw podstawowy', en: 'Basic set' },
  },
  { stage: { pl: 'Lista zakupów z linkami i specyfikacją', en: 'Shopping list with links & specifications' }, full: yes, essential: no },
];

export function getPackages(locale: Locale) {
  return localize(packages, locale);
}
export type ServicePackage = ReturnType<typeof getPackages>[number];

export function getComparison(locale: Locale) {
  return localize(comparison, locale);
}
