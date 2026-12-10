'use client';

import { useState, type ReactNode } from 'react';
import clsx from 'clsx';
import { Icon } from './icons';

export type SolutionItem = { icon: string; text: string; content?: ReactNode };
export type SolutionGroup = { heading: string; items: SolutionItem[] };

/** Folio3 Solution groups (shared core + ERP adapters) as selectable tabs —
 *  same tab-bar styling as the other case-study SolutionTabs, with inline icons. */
export function SolutionTabs({ groups }: { groups: SolutionGroup[] }) {
  const [active, setActive] = useState(0);
  const g = groups[active];
  return (
    <div className="mt-12">
      <div role="tablist" className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {groups.map((t, i) => (
          <button key={t.heading} type="button" role="tab" id={`sol-tab-${i}`} aria-selected={active === i} aria-controls={`sol-panel-${i}`}
            onClick={() => setActive(i)}
            className={clsx('rounded-md px-5 py-3 text-left text-sm font-semibold transition-colors sm:text-center lg:text-base',
              active === i ? 'bg-brand text-white shadow-card' : 'bg-white text-ink hover:bg-surface-chip')}>
            {t.heading}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`sol-panel-${active}`} aria-labelledby={`sol-tab-${active}`} key={active} className="mt-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {g.items.map((t) => (
            <div key={t.text} className="flex h-full flex-col items-center rounded-2xl border border-surface-line bg-white p-7 text-center shadow-card card-hover">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Icon name={t.icon} className="[&>svg]:h-8 [&>svg]:w-8" />
              </span>
              <p className="mt-5 text-sm leading-relaxed text-body">{t.content ?? t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
