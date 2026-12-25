import { ALGEBRA } from './psat-algebra-guide';
import { EXPONENT_RULES } from './psat-exponent-rules-guide';
import { FACTORING } from './psat-factoring-guide';
import { FRACTION_EQUATIONS } from './psat-fraction-equations-guide';
import { FUNCTIONS } from './psat-functions-guide';
import { GEOMETRY } from './psat-geometry-guide';
import { GEOMETRY_EOC } from './psat-geometry-eoc-guide';
import { GEOMETRY_EOC_2 } from './psat-geometry-eoc-2-guide';
import { INEQUALITIES } from './psat-inequalities-guide';
import { NUMBER_SENSE } from './psat-number-sense-guide';
import { PARALLEL_LINES } from './psat-parallel-lines-guide';
import { POWERS } from './psat-powers-guide';
import { QUADRATICS } from './psat-quadratics-guide';
import { RADICALS } from './psat-radicals-guide';
import { TRIGONOMETRY } from './psat-trigonometry-guide';
import type { Guide } from './study-guide';

/**
 * The PSAT Math study guides in one order (psat-design.md §1), newest last: the "Study guides" list
 * below the units in the Chapters menu (CourseShell) and the tiles on the PSAT home page both read
 * this list, so a new guide is added here once.
 */
export const PSAT_GUIDES: { guide: Guide; icon: string }[] = [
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
  { guide: GEOMETRY_EOC_2, icon: '◎' },
  { guide: TRIGONOMETRY, icon: 'θ' },
];
