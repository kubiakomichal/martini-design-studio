'use client';

import { useState } from 'react';
import { getStages } from '@/lib/process';
import type { Locale } from '@/lib/i18n';
import { StageThumb, StageVisual } from './illustrations/ProcessVisuals';

/** Accordion of the five design stages — one stage open at a time. */
export function ProcessStages({ locale }: { locale: Locale }) {
  const stages = getStages(locale);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="stages">
      {stages.map((s, i) => {
        const isOpen = open === i;
        const id = `stage-${s.id}`;
        return (
          <article key={s.id} className="stage" id={s.id}>
            <h2 style={{ margin: 0, font: 'inherit' }}>
              <button
                type="button"
                className="stage-row g12"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <span className="txt">
                  <span className="tt">{s.title}</span>
                  <span className="sd">{s.summary}</span>
                </span>
                <StageThumb id={s.id} />
                <span className="pm" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
            </h2>
            <div
              id={`${id}-panel`}
              role="region"
              aria-labelledby={`${id}-btn`}
              className={`stage-panel ${isOpen ? 'is-open' : ''}`}
              inert={!isOpen}
            >
              <div>
                <div className="stage-body g12">
                  <StageVisual id={s.id} locale={locale} />
                  <div className="stage-copy">
                    <p className="lab">{s.label}</p>
                    <p className="body-text">{s.intro}</p>
                    {!s.listLast && <List items={s.list} />}
                    {s.outro && <p className="body-text">{s.outro}</p>}
                    {s.listLast && <List items={s.list} />}
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}
