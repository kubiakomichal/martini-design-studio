export type PackageId = 'full' | 'essential';

export interface ServicePackage {
  id: PackageId;
  name: string;
  short: string;
  color: string;
  description: string;
  includes: string[];
  focus?: string[];
  idealFor: string;
}

export const packages: ServicePackage[] = [
  {
    id: 'full',
    name: 'Full Interior Design',
    short: 'All five stages',
    color: 'var(--accent-olive)',
    description: 'Complete support through the whole process — from our first conversation to the final technical documentation.',
    includes: [
      'Initial Consultation',
      'Functional Layout',
      '3D Modelling with 360° panoramas',
      'Material Selection',
      'Final Visualizations & Technical Documentation',
    ],
    idealFor: 'want one person to guide every decision — style, layout, materials and the drawings your contractors build from.',
  },
  {
    id: 'essential',
    name: 'Essential Design',
    short: 'Layout & technical',
    color: 'var(--accent-slate)',
    description: 'For when you already know the look you want, and need a professional to make it work in practice.',
    includes: ['Initial Consultation', 'Functional Layout', 'Basic Technical Documentation'],
    focus: [
      'Furniture arrangement',
      'Space optimisation',
      'Electrical installation planning',
      'Plumbing layout',
      'Functional & ergonomic solutions',
    ],
    idealFor: 'know what you want aesthetically, and need help making those ideas work day to day.',
  },
];

/** Comparison table — empty string means "not included" */
export const comparison = [
  { stage: 'Initial consultation & questionnaire', full: 'Included', essential: 'Included' },
  { stage: 'On-site measurements, if needed', full: 'Included', essential: 'Included' },
  { stage: 'Alternative functional layouts', full: 'Included', essential: 'Included' },
  { stage: '3D model & 360° panoramas of every room', full: 'Included', essential: '' },
  { stage: 'Material & finish selection', full: 'Included', essential: '' },
  { stage: 'Photorealistic visualizations', full: 'Included', essential: '' },
  { stage: 'Electrical & plumbing plans', full: 'Included', essential: 'Included' },
  { stage: 'Technical drawings & elevations', full: 'Complete set', essential: 'Basic set' },
  { stage: 'Shopping list with links & specifications', full: 'Included', essential: '' },
];
