import { ProjectCard } from './ProjectCard';
import type { Project } from '@/lib/projects';
import type { Locale } from '@/lib/i18n';

/**
 * Editorial layout from the approved design. Projects are placed in rows of two
 * and the three row patterns repeat, so any number of projects fits.
 */
const rows = [
  [
    { col: '1 / 9', ratio: '16 / 10', sizes: '(max-width: 820px) 100vw, 64vw' },
    { col: '9 / 13', ratio: '3 / 4', mt: 'clamp(80px, 11vw, 160px)', sizes: '(max-width: 820px) 100vw, 32vw' },
  ],
  [
    { col: '2 / 7', ratio: '4 / 5', sizes: '(max-width: 820px) 100vw, 40vw' },
    { col: '8 / 13', ratio: '4 / 3', mt: 'clamp(100px, 15vw, 220px)', sizes: '(max-width: 820px) 100vw, 40vw' },
  ],
  [
    { col: '1 / 6', ratio: '1 / 1', sizes: '(max-width: 820px) 100vw, 40vw' },
    { col: '7 / 13', ratio: '16 / 11', mt: 'clamp(80px, 11vw, 160px)', sizes: '(max-width: 820px) 100vw, 48vw' },
  ],
];

export function PortfolioGrid({ locale, items }: { locale: Locale; items: Project[] }) {
  const pairs: Project[][] = [];
  for (let i = 0; i < items.length; i += 2) pairs.push(items.slice(i, i + 2));
  return (
    <div className="pf-grid">
      {pairs.map((pair, r) => {
        const pattern = rows[r % rows.length];
        return (
          <div className="g12" key={r}>
            {pair.map((p, k) => {
              const slot = pattern[k];
              return (
                <ProjectCard
                  locale={locale}
                  key={p.slug}
                  project={p}
                  index={r * 2 + k + 1}
                  ratio={slot.ratio}
                  sizes={slot.sizes}
                  showLocation
                  priority={r === 0}
                  style={{ gridColumn: slot.col, marginTop: 'mt' in slot ? slot.mt : undefined }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
