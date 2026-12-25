'use client';

import Link from 'next/link';
import { useState } from 'react';
import { navFocus } from './course-styles';

/** One study guide in the menu: its page, its name, its icon and the chapters that have problems. */
export type GuideNavItem = {
  href: string;
  title: string;
  icon: string;
  subs: { href: string; title: string }[];
};

/**
 * The "Study guides" part of the PSAT Chapters menu, below the units. A guide's chapters unfold
 * while the student is reading it; ▾ beside its name folds them away and ▸ brings them back, and so
 * does clicking the guide itself when its own page is the one open, which is the only time its link
 * has nowhere to go. The choice lasts for the visit and is kept per guide, so opening another guide
 * shows its chapters as usual.
 */
export function GuideNav({ items, current }: { items: GuideNavItem[]; current?: string }) {
  const [folded, setFolded] = useState<string | null>(null);

  return (
    <div className="mt-4 border-t border-brand/30 pt-3">
      <h3 id="psat-guides" className="px-2 text-xs font-semibold text-muted uppercase">
        Study guides
      </h3>
      <ul aria-labelledby="psat-guides" className="mt-1 flex flex-col gap-1">
        {items.map((g) => {
          const inside = g.subs.length > 0 && (current?.startsWith(g.href) ?? false);
          const open = inside && folded !== g.href;
          const listId = `${g.href.slice(1).replaceAll('/', '-')}-chapters`;
          const toggle = () => setFolded((f) => (f === g.href ? null : g.href));
          return (
            <li key={g.href}>
              <div className="flex items-center">
                <Link
                  href={g.href}
                  aria-current={g.href === current ? 'page' : undefined}
                  aria-expanded={inside && g.href === current ? open : undefined}
                  aria-controls={inside && g.href === current ? listId : undefined}
                  onClick={
                    inside && g.href === current
                      ? (e) => {
                          // Already on this page: the link has nowhere to go, so it folds instead.
                          e.preventDefault();
                          toggle();
                        }
                      : undefined
                  }
                  className={`flex min-h-9 flex-1 items-center gap-2 rounded-xl px-2 py-1 text-sm hover:bg-brand/10 ${navFocus} ${g.href === current ? 'bg-brand/10 font-semibold' : ''}`}
                >
                  <span aria-hidden="true" className="w-4 shrink-0">
                    {g.icon}
                  </span>
                  {g.title}
                </Link>
                {inside && (
                  <button
                    type="button"
                    onClick={toggle}
                    aria-expanded={open}
                    aria-controls={listId}
                    className={`ml-1 flex size-9 shrink-0 items-center justify-center rounded-xl text-xs hover:bg-brand/10 ${navFocus}`}
                  >
                    <span aria-hidden="true">{open ? '▾' : '▸'}</span>
                    <span className="sr-only">
                      {open ? 'Hide' : 'Show'} {g.title} chapters
                    </span>
                  </button>
                )}
              </div>
              {open && (
                <ol
                  id={listId}
                  aria-label={`${g.title} sub-modules`}
                  className="mt-1 mb-2 ml-6 border-l border-brand/30"
                >
                  {g.subs.map((sub, i) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        aria-current={sub.href === current ? 'page' : undefined}
                        className={`-ml-px flex min-h-11 items-center border-l-2 py-1.5 pl-3 text-sm hover:underline ${navFocus} ${sub.href === current ? 'border-brand font-semibold' : 'border-transparent'}`}
                      >
                        {i + 1}. {sub.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
