import {
  TRACK_HOME,
  SatSkillStandings,
  SatWeekSummary,
  TRACK_NAMES,
  type Track,
  UnitDetail,
  UnitSummary,
  unitLabel,
} from '@storyforge/shared';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { serverApi } from '@/lib/server-api';
import { SidePanel } from './course-frame';
import { navFocus } from './course-styles';
import { ALGEBRA } from '@/features/math/psat-algebra-guide';
import { GEOMETRY } from '@/features/math/psat-geometry-guide';
import { NUMBER_SENSE } from '@/features/math/psat-number-sense-guide';
import { FACTORING } from '@/features/math/psat-factoring-guide';
import { INEQUALITIES } from '@/features/math/psat-inequalities-guide';
import { QUADRATICS } from '@/features/math/psat-quadratics-guide';
import { RADICALS } from '@/features/math/psat-radicals-guide';
import { EXPONENT_RULES } from '@/features/math/psat-exponent-rules-guide';
import { PARALLEL_LINES } from '@/features/math/psat-parallel-lines-guide';
import { GEOMETRY_EOC } from '@/features/math/psat-geometry-eoc-guide';
import { FUNCTIONS } from '@/features/math/psat-functions-guide';
import { POWERS } from '@/features/math/psat-powers-guide';
import { FRACTION_EQUATIONS } from '@/features/math/psat-fraction-equations-guide';
import { MathFactSheets, PsatReviewLink } from './math-fact-sheets';
import { MentalCheatSheets } from './mental-cheat-sheets';
import { ProgressBar } from './progress-bar';
import { SatChapterNav, SatProgress } from './sat-side';

/** PSAT Math study guides, below the units in the Chapters menu; a guide's sub-modules unfold on its pages. */
const PSAT_GUIDES = [
  { guide: GEOMETRY, icon: '📐' },
  { guide: ALGEBRA, icon: '🧮' },
  { guide: NUMBER_SENSE, icon: '🔢' },
  { guide: QUADRATICS, icon: '📈' },
  { guide: FACTORING, icon: '✂️' },
  { guide: INEQUALITIES, icon: '≷' },
  { guide: RADICALS, icon: '√' },
  { guide: FUNCTIONS, icon: 'ƒ' },
  { guide: POWERS, icon: '10ⁿ' },
  { guide: EXPONENT_RULES, icon: 'xⁿ' },
  { guide: PARALLEL_LINES, icon: '∥' },
  { guide: FRACTION_EQUATIONS, icon: '½' },
  { guide: GEOMETRY_EOC, icon: '△' },
].map(({ guide, icon }) => ({
  href: guide.href,
  title: guide.title,
  icon,
  subs: guide.topics
    .filter((t) => guide.problems?.[t.id])
    .map((t) => ({ href: `${guide.href}/${t.id}`, title: t.title })),
}));

const pct = (done: number, total: number) => (total === 0 ? 0 : Math.round((done / total) * 100));

/**
 * The course frame around a track's home, unit and lesson pages: the track's chapters (units) and
 * the current unit's lessons on the left, progress on the right. From md up the frame spans the
 * window's width and fills its height below the header (globals.css, data-course-shell): each
 * column scrolls on its own. Below md both panels collapse above and below the page.
 */
export async function CourseShell({
  track,
  unitSlug,
  lessonId,
  wide = false,
  extra,
  panelTop,
  navCurrent,
  children,
}: {
  track: Track;
  /** The open unit; omitted on the track's home page. */
  unitSlug?: string;
  lessonId?: string;
  /** Pages that need room, like the writing workspace: both side panels fold. */
  wide?: boolean;
  /** More for the Progress panel, below the progress bars (the Math home's fact sheets). */
  extra?: ReactNode;
  /** For the top of the Progress panel (a timed test's clock). */
  panelTop?: ReactNode;
  /** The page open in the Chapters menu's extra links (PSAT study guides). */
  navCurrent?: string;
  children: ReactNode;
}) {
  const [units, unit, satWeeks, satSkills] = await Promise.all([
    serverApi(`/units?track=${track}`, UnitSummary.array()),
    unitSlug ? serverApi(`/units/${encodeURIComponent(unitSlug)}`, UnitDetail) : null,
    track === 'SAT' ? serverApi('/sat/weeks', SatWeekSummary.array()) : null,
    track === 'SAT' ? serverApi('/sat/practice/skills', SatSkillStandings) : null,
  ]);
  const chapters = units ?? [];
  const lesson = lessonId ? unit?.lessons.find((l) => l.id === lessonId) : undefined;
  const trackDone = chapters.reduce((n, u) => n + u.completedLessons, 0);
  const trackTotal = chapters.reduce((n, u) => n + u.lessonCount, 0);
  const unitDone = unit?.lessons.filter((l) => l.completed).length ?? 0;

  const chapterNav = (
    <nav aria-label="Chapters">
      {unitSlug && (
        <Link href={TRACK_HOME[track]} className={`text-sm text-brand underline ${navFocus}`}>
          ← {TRACK_NAMES[track]}
        </Link>
      )}
      <ol className={`flex flex-col gap-1 ${unitSlug ? 'mt-3' : ''}`}>
        {chapters.map((u) => {
          const current = u.slug === unitSlug;
          const done = u.lessonCount > 0 && u.completedLessons >= u.lessonCount;
          return (
            <li key={u.id}>
              {u.available ? (
                <Link
                  href={`/units/${u.slug}`}
                  aria-current={current && !lessonId ? 'page' : undefined}
                  className={`flex gap-2 rounded-xl px-2 text-sm hover:bg-brand/10 ${navFocus} ${current ? 'min-h-11 items-start bg-brand/10 py-2 font-semibold' : 'min-h-9 items-center py-1'}`}
                >
                  <span aria-hidden="true" className="w-4 shrink-0">
                    {done ? '✓' : ''}
                  </span>
                  {/* Only the open unit shows its label line and lessons; the others stay one line. */}
                  {current ? (
                    <span>
                      <span className="block text-xs text-muted">{unitLabel(track, u.number)}</span>
                      {u.title}
                      {done && <span className="sr-only"> (completed)</span>}
                    </span>
                  ) : (
                    <span className="truncate">
                      <span className="sr-only">{unitLabel(track, u.number)}: </span>
                      <span aria-hidden="true">{u.number} · </span>
                      {u.title}
                      {done && <span className="sr-only"> (completed)</span>}
                    </span>
                  )}
                </Link>
              ) : (
                <p className="flex min-h-9 items-center gap-2 px-2 py-1 text-sm text-muted">
                  <span aria-hidden="true" className="w-4 shrink-0">
                    🔒
                  </span>
                  <span className="truncate">
                    <span className="sr-only">{unitLabel(track, u.number)}: </span>
                    <span aria-hidden="true">{u.number} · </span>
                    {u.title}
                    <span className="sr-only"> (locked)</span>
                  </span>
                </p>
              )}
              {current && unit?.available && unit.lessons.length > 0 && (
                <ol
                  aria-label={`${unit.title} lessons`}
                  className="mt-1 mb-2 ml-6 border-l border-brand/30"
                >
                  {unit.lessons.map((l) => (
                    <li key={l.id}>
                      {l.locked ? (
                        <p className="py-1.5 pl-3 text-sm text-muted">
                          <span aria-hidden="true">🔒 </span>
                          {l.order}. {l.title}
                          <span className="sr-only"> (locked)</span>
                        </p>
                      ) : (
                        <Link
                          href={`/lessons/${l.id}`}
                          aria-current={l.id === lessonId ? 'page' : undefined}
                          className={`-ml-px flex min-h-11 items-center gap-1 border-l-2 py-1.5 pl-3 text-sm hover:underline ${navFocus} ${l.id === lessonId ? 'border-brand font-semibold' : 'border-transparent'}`}
                        >
                          {l.completed && (
                            <span aria-hidden="true" className="text-ok">
                              ✓
                            </span>
                          )}
                          <span>
                            {l.order}. {l.title}
                            {l.completed && <span className="sr-only"> (completed)</span>}
                          </span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
      {track === 'PSAT' && (
        <div className="mt-4 border-t border-brand/30 pt-3">
          <h3 id="psat-guides" className="px-2 text-xs font-semibold text-muted uppercase">
            Study guides
          </h3>
          <ul aria-labelledby="psat-guides" className="mt-1 flex flex-col gap-1">
            {PSAT_GUIDES.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  aria-current={g.href === navCurrent ? 'page' : undefined}
                  className={`flex min-h-9 items-center gap-2 rounded-xl px-2 py-1 text-sm hover:bg-brand/10 ${navFocus} ${g.href === navCurrent ? 'bg-brand/10 font-semibold' : ''}`}
                >
                  <span aria-hidden="true" className="w-4 shrink-0">
                    {g.icon}
                  </span>
                  {g.title}
                </Link>
                {g.subs.length > 0 && navCurrent?.startsWith(g.href) && (
                  <ol
                    aria-label={`${g.title} sub-modules`}
                    className="mt-1 mb-2 ml-6 border-l border-brand/30"
                  >
                    {g.subs.map((sub, i) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          aria-current={sub.href === navCurrent ? 'page' : undefined}
                          className={`-ml-px flex min-h-11 items-center border-l-2 py-1.5 pl-3 text-sm hover:underline ${navFocus} ${sub.href === navCurrent ? 'border-brand font-semibold' : 'border-transparent'}`}
                        >
                          {i + 1}. {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );

  const progress = (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-sm font-semibold">{TRACK_NAMES[track]}</p>
        <ProgressBar
          onCyan
          value={trackDone}
          max={trackTotal}
          label={`${TRACK_NAMES[track]} progress`}
        />
        <p className="mt-1 text-sm">
          {trackDone} of {trackTotal} lessons · {pct(trackDone, trackTotal)}%
        </p>
      </div>
      {unit && (
        <div>
          <p className="text-sm font-semibold">
            {unitLabel(track, unit.number)}: {unit.title}
          </p>
          <ProgressBar
            onCyan
            value={unitDone}
            max={unit.lessons.length}
            label={`${unit.title} progress`}
          />
          <p className="mt-1 text-sm">
            {unitDone} of {unit.lessons.length} lessons
          </p>
        </div>
      )}
      {lesson && (
        <div>
          <p className="text-sm font-semibold">This lesson</p>
          <ProgressBar
            onCyan
            value={lesson.completedSteps}
            max={lesson.totalSteps}
            label={`${lesson.title} progress`}
          />
          <p className="mt-1 text-sm">
            {lesson.completed
              ? '✓ Completed'
              : `${lesson.completedSteps} of ${lesson.totalSteps} steps · about ${lesson.estMinutes} min`}
          </p>
        </div>
      )}
    </div>
  );

  // Only the side panels are client components (they fold); each gets its content as one child.
  // A folded panel carries data-folded, and the grid narrows its column with :has().
  return (
    <div
      data-course-shell
      className="grid w-full flex-1 gap-4 px-4 py-6 [--left:13rem] [--right:12rem] md:min-h-0 md:grid-cols-[var(--left)_minmax(0,1fr)_var(--right)] md:grid-rows-[minmax(0,1fr)] md:px-3 md:py-3 lg:[--left:16rem] lg:[--right:15rem] xl:[--left:17rem] xl:[--right:18rem] has-[[data-folded=chapters]]:[--left:3.75rem] has-[[data-folded=progress]]:[--right:3.75rem]"
    >
      <aside className="md:overflow-y-auto md:[&>div]:min-h-full">
        <SidePanel name="chapters" title="Chapters" side="left" collapsible={wide} mobileFold>
          {track === 'SAT' ? (
            <SatChapterNav weeks={satWeeks ?? []} current={navCurrent} />
          ) : (
            chapterNav
          )}
        </SidePanel>
      </aside>

      <main
        id="course-main"
        className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-sm md:overflow-y-auto md:p-6"
      >
        {children}
      </main>

      <aside
        aria-label="Progress"
        className="order-last md:order-none md:overflow-y-auto md:[&>div]:min-h-full"
      >
        <SidePanel name="progress" title="Progress" side="right" tone="cyan" collapsible={wide}>
          {panelTop}
          {track === 'SAT' ? (
            <SatProgress weeks={satWeeks ?? []} skills={satSkills ?? []} />
          ) : (
            progress
          )}
          {extra}
          {track === 'MATH' && <MathFactSheets />}
          {track === 'MENTAL' && <MentalCheatSheets />}
          {track === 'PSAT' && <PsatReviewLink />}
        </SidePanel>
      </aside>
    </div>
  );
}
