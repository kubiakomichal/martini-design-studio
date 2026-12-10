export type StageId = 'consultation' | 'layout' | 'modelling' | 'materials' | 'documentation';

export interface Stage {
  id: StageId;
  title: string;
  /** Short name used in lists */
  short: string;
  summary: string;
  label: string;
  intro: string;
  list: string[];
  outro?: string;
  /** Show the list after the outro paragraph instead of between paragraphs */
  listLast?: boolean;
}

export const stages: Stage[] = [
  {
    id: 'consultation',
    title: 'Initial Consultation',
    short: 'Initial Consultation',
    summary: 'It starts with your floor plan. I prepare an individual estimate, then we get to know your home and your habits.',
    label: 'What happens',
    intro:
      "You send me a floor plan of your property and I prepare an individual price estimate. Once it's accepted, I send you a comprehensive questionnaire covering:",
    list: [
      'Interior style preferences',
      'Inspirations and aesthetic preferences',
      'Lifestyle and everyday habits',
      'Functional requirements',
      'Technical details of the space',
    ],
    outro: 'Then we talk it through together, with your inspirations on the table. If needed, I visit the property to take measurements.',
  },
  {
    id: 'layout',
    title: 'Functional Layout',
    short: 'Functional Layout',
    summary: 'Several alternative layouts for your space. We compare them and choose the best one together.',
    label: 'What happens',
    intro: 'I prepare several alternative functional layouts. Each proposal focuses on:',
    list: ['Space planning', 'Furniture arrangement', 'Functionality and ergonomics', 'Circulation and practical solutions'],
    outro: 'You review the options and we work together to select the best solution for the way you live.',
  },
  {
    id: 'modelling',
    title: '3D Modelling',
    short: '3D Modelling',
    summary: 'Your interior in 3D, with a 360° panorama of every designed room — refined together until it feels right.',
    label: 'What happens',
    intro:
      'Once the layout is approved, I build a 3D model of your interior and prepare 360-degree panoramas for every designed room — so you can look around and understand the atmosphere, materials, colours and furnishings.',
    outro: 'Your feedback is welcome throughout. We refine the design together until we reach a result everyone is happy with.',
    list: ['3D model of each designed room', '360° panoramas to explore on any device', 'Rounds of revisions based on your feedback'],
    listLast: true,
  },
  {
    id: 'materials',
    title: 'Material Selection',
    short: 'Material Selection',
    summary: 'A detailed selection of materials and finishes — reviewed together, in person if you like.',
    label: 'What happens',
    intro: 'I prepare a detailed selection of materials and finishes, which may include:',
    list: ['Flooring', 'Wall finishes', 'Tiles', 'Paint colours', 'Furniture materials', 'Lighting', 'Fixtures and fittings'],
    outro: 'If you wish, we can meet in person to review the samples together.',
  },
  {
    id: 'documentation',
    title: 'Final Visualizations & Technical Documentation',
    short: 'Visualizations & Documentation',
    summary: 'Photorealistic visualizations and everything your contractors need to build it.',
    label: 'What you receive',
    intro: 'Once the 3D design is approved, I prepare the final photorealistic visualizations and complete technical documentation:',
    list: [
      'A detailed shopping list with product links and specifications',
      'Architectural and functional floor plans',
      'Electrical plans',
      'Plumbing plans',
      'Detailed technical drawings and elevations for contractors',
    ],
    outro: 'Everything needed to turn the design into reality.',
  },
];
