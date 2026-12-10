import { localize, type Locale } from './i18n';

export type StageId = 'consultation' | 'layout' | 'modelling' | 'materials' | 'documentation';

const happens = { pl: 'Co się dzieje', en: 'What happens' };

const stages = [
  {
    id: 'consultation' as StageId,
    title: { pl: 'Konsultacja wstępna', en: 'Initial Consultation' },
    short: { pl: 'Konsultacja wstępna', en: 'Initial Consultation' },
    summary: {
      pl: 'Wszystko zaczyna się od rzutu Twojego domu lub mieszkania. Przygotowuję indywidualną wycenę, a potem poznajemy Twój dom i Twoje przyzwyczajenia.',
      en: 'It starts with your floor plan. I prepare an individual estimate, then we get to know your home and your habits.',
    },
    label: happens,
    intro: {
      pl: 'Wysyłasz mi rzut swojej nieruchomości, a ja przygotowuję indywidualną wycenę. Po jej akceptacji przesyłam Ci szczegółową ankietę, która obejmuje:',
      en: "You send me a floor plan of your property and I prepare an individual price estimate. Once it's accepted, I send you a comprehensive questionnaire covering:",
    },
    list: [
      { pl: 'Preferencje dotyczące stylu wnętrza', en: 'Interior style preferences' },
      { pl: 'Inspiracje i upodobania estetyczne', en: 'Inspirations and aesthetic preferences' },
      { pl: 'Styl życia i codzienne nawyki', en: 'Lifestyle and everyday habits' },
      { pl: 'Wymagania funkcjonalne', en: 'Functional requirements' },
      { pl: 'Szczegóły techniczne przestrzeni', en: 'Technical details of the space' },
    ],
    outro: {
      pl: 'Następnie omawiamy wszystko razem, z Twoimi inspiracjami na stole. W razie potrzeby przyjeżdżam na miejsce, żeby wykonać pomiary.',
      en: 'Then we talk it through together, with your inspirations on the table. If needed, I visit the property to take measurements.',
    },
    listLast: false,
  },
  {
    id: 'layout' as StageId,
    title: { pl: 'Układ funkcjonalny', en: 'Functional Layout' },
    short: { pl: 'Układ funkcjonalny', en: 'Functional Layout' },
    summary: {
      pl: 'Kilka alternatywnych układów Twojej przestrzeni. Porównujemy je i razem wybieramy najlepszy.',
      en: 'Several alternative layouts for your space. We compare them and choose the best one together.',
    },
    label: happens,
    intro: {
      pl: 'Przygotowuję kilka alternatywnych układów funkcjonalnych. Każda propozycja skupia się na:',
      en: 'I prepare several alternative functional layouts. Each proposal focuses on:',
    },
    list: [
      { pl: 'Planowaniu przestrzeni', en: 'Space planning' },
      { pl: 'Ustawieniu mebli', en: 'Furniture arrangement' },
      { pl: 'Funkcjonalności i ergonomii', en: 'Functionality and ergonomics' },
      { pl: 'Komunikacji i praktycznych rozwiązaniach', en: 'Circulation and practical solutions' },
    ],
    outro: {
      pl: 'Przeglądasz propozycje, a potem wspólnie wybieramy rozwiązanie najlepiej dopasowane do Twojego sposobu życia.',
      en: 'You review the options and we work together to select the best solution for the way you live.',
    },
    listLast: false,
  },
  {
    id: 'modelling' as StageId,
    title: { pl: 'Modelowanie 3D', en: '3D Modelling' },
    short: { pl: 'Modelowanie 3D', en: '3D Modelling' },
    summary: {
      pl: 'Twoje wnętrze w 3D, z panoramą 360° każdego projektowanego pomieszczenia — dopracowywane razem, aż będzie dokładnie takie, jak trzeba.',
      en: 'Your interior in 3D, with a 360° panorama of every designed room — refined together until it feels right.',
    },
    label: happens,
    intro: {
      pl: 'Po zatwierdzeniu układu buduję model 3D Twojego wnętrza i przygotowuję panoramy 360° każdego projektowanego pomieszczenia — możesz się po nich rozejrzeć i poczuć atmosferę, materiały, kolory i wyposażenie.',
      en: 'Once the layout is approved, I build a 3D model of your interior and prepare 360-degree panoramas for every designed room — so you can look around and understand the atmosphere, materials, colours and furnishings.',
    },
    outro: {
      pl: 'Twoje uwagi są mile widziane na każdym etapie. Dopracowujemy projekt wspólnie, aż osiągniemy efekt, z którego wszyscy są zadowoleni.',
      en: 'Your feedback is welcome throughout. We refine the design together until we reach a result everyone is happy with.',
    },
    list: [
      { pl: 'Model 3D każdego projektowanego pomieszczenia', en: '3D model of each designed room' },
      { pl: 'Panoramy 360° do obejrzenia na dowolnym urządzeniu', en: '360° panoramas to explore on any device' },
      { pl: 'Rundy poprawek na podstawie Twoich uwag', en: 'Rounds of revisions based on your feedback' },
    ],
    listLast: true,
  },
  {
    id: 'materials' as StageId,
    title: { pl: 'Dobór materiałów', en: 'Material Selection' },
    short: { pl: 'Dobór materiałów', en: 'Material Selection' },
    summary: {
      pl: 'Szczegółowy dobór materiałów i wykończeń — omawiany razem, jeśli chcesz, także na żywo.',
      en: 'A detailed selection of materials and finishes — reviewed together, in person if you like.',
    },
    label: happens,
    intro: {
      pl: 'Przygotowuję szczegółowy dobór materiałów i wykończeń, który może obejmować:',
      en: 'I prepare a detailed selection of materials and finishes, which may include:',
    },
    list: [
      { pl: 'Podłogi', en: 'Flooring' },
      { pl: 'Wykończenie ścian', en: 'Wall finishes' },
      { pl: 'Płytki', en: 'Tiles' },
      { pl: 'Kolory farb', en: 'Paint colours' },
      { pl: 'Materiały mebli', en: 'Furniture materials' },
      { pl: 'Oświetlenie', en: 'Lighting' },
      { pl: 'Armaturę i dodatki', en: 'Fixtures and fittings' },
    ],
    outro: {
      pl: 'Jeśli chcesz, możemy spotkać się osobiście i razem obejrzeć próbki.',
      en: 'If you wish, we can meet in person to review the samples together.',
    },
    listLast: false,
  },
  {
    id: 'documentation' as StageId,
    title: { pl: 'Wizualizacje końcowe i dokumentacja techniczna', en: 'Final Visualizations & Technical Documentation' },
    short: { pl: 'Wizualizacje i dokumentacja', en: 'Visualizations & Documentation' },
    summary: {
      pl: 'Fotorealistyczne wizualizacje i wszystko, czego potrzebują wykonawcy, żeby zrealizować projekt.',
      en: 'Photorealistic visualizations and everything your contractors need to build it.',
    },
    label: { pl: 'Co otrzymujesz', en: 'What you receive' },
    intro: {
      pl: 'Po zatwierdzeniu projektu 3D przygotowuję końcowe fotorealistyczne wizualizacje i kompletną dokumentację techniczną:',
      en: 'Once the 3D design is approved, I prepare the final photorealistic visualizations and complete technical documentation:',
    },
    list: [
      { pl: 'Szczegółową listę zakupów z linkami do produktów i specyfikacją', en: 'A detailed shopping list with product links and specifications' },
      { pl: 'Rzuty architektoniczne i funkcjonalne', en: 'Architectural and functional floor plans' },
      { pl: 'Projekt instalacji elektrycznej', en: 'Electrical plans' },
      { pl: 'Projekt instalacji wod.-kan.', en: 'Plumbing plans' },
      { pl: 'Szczegółowe rysunki techniczne i widoki ścian dla wykonawców', en: 'Detailed technical drawings and elevations for contractors' },
    ],
    outro: {
      pl: 'Wszystko, czego potrzeba, żeby projekt stał się rzeczywistością.',
      en: 'Everything needed to turn the design into reality.',
    },
    listLast: false,
  },
];

export function getStages(locale: Locale) {
  return localize(stages, locale);
}
export type Stage = ReturnType<typeof getStages>[number];
