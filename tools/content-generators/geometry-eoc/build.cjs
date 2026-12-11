// Builds the Geometry EOC study-guide problems (psat-design.md): 50 per chapter and a 50-problem
// final test. Every answer is computed, then re-checked another way (each problem carries its own
// `_check`) and read by math-check.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chapter } = require('./lib.cjs');
const A = require('./chapters1.cjs');
const B = require('./chapters2.cjs');
const C = require('./chapters3.cjs');

const ROOT = path.resolve(__dirname, '../../..');
const CHAPTERS = [
  ['trig', A.TRIG],
  ['segment', A.SEGMENT],
  ['dilation', A.DILATION],
  ['transversal', A.TRANSVERSAL],
  ['parallelogram', A.PARALLELOGRAM],
  ['logic', B.LOGIC],
  ['congruence', B.CONGRUENCE],
  ['circles', B.CIRCLES],
  ['coordinates', B.COORD],
  ['solids', B.SOLIDS],
  ['trapezoid', C.TRAPEZOID],
  ['similar', C.SIMILAR],
  ['circleeq', C.CIRCLEEQ],
  ['chords', C.CHORDS],
  ['revolve', C.REVOLVE],
];
const disp = (a) => a.replace(/^-/, '−');

/** The final test: 15 warm-up, 15 core and 20 challenge problems drawn round the chapters (every chapter at least three times). */
function finalPlan() {
  const plan = [[0, null]];
  plan.length = 0;
  const tiers = [
    [0, 15],
    [1, 15],
    [2, 20],
  ];
  for (const [t, n] of tiers)
    plan.push([
      n,
      (R, i) => {
        const [, chap] = CHAPTERS[i % CHAPTERS.length];
        const [count, fn] = chap[t];
        return fn(R, R.int(0, count - 1));
      },
    ]);
  return plan;
}

async function main() {
  const { readAnswer, checkAnswer } = await import(
    pathToFileURL(path.join(ROOT, 'packages/math-check/dist/index.js')).href
  );
  const problems = [];
  const all = {};
  const lists = CHAPTERS.map(([id, tiers]) => [id, chapter(id, tiers)]);
  lists.push(['final', chapter('final', finalPlan())]);
  for (const [id, list] of lists) {
    if (list.length !== 50) problems.push(`${id} has ${list.length}`);
    list.forEach((p, i) => {
      const where = `${id}#${i + 1}`;
      if (/undefined|NaN|null|\[object|Infinity/.test(JSON.stringify([p.q, p.a, p.steps])))
        problems.push(`${where} bad token: ${p.q}`);
      if (!p._check || !p._check()) problems.push(`${where} fails its own check: ${p.q}`);
      const r = readAnswer(p.a);
      if (!r.ok) problems.push(`${where} unreadable answer ${p.a}`);
      else if (checkAnswer(p.a, [p.a], p.form ?? 'any').status !== 'correct')
        problems.push(`${where} answer ${p.a} does not check`);
      if (p.steps.some((s) => s.trim() === '' || s.includes('  ')))
        problems.push(`${where} empty or double-spaced step`);
      if (/\b-\d/.test(p.q) || /(^|[^\d])-[0-9]/.test(p.steps.join(' ')))
        problems.push(`${where} ASCII minus in text: ${p.q}`);
    });
    all[id] = list.map((p) => ({
      q: p.q,
      a: p.a,
      ...(p.form ? { form: p.form } : {}),
      steps: [...p.steps, `Answer: ${disp(p.a)}`],
      ...(p.fig ? { fig: p.fig } : {}),
    }));
  }
  if (problems.length) {
    console.log(problems.join('\n'));
    process.exitCode = 1;
  }
  if (process.argv.includes('--list')) {
    for (const [id, list] of Object.entries(all))
      list.forEach((p, i) => console.log(`${id}#${i + 1} ${p.q} => ${p.a}`));
    return;
  }
  fs.writeFileSync(
    path.join(ROOT, 'apps/web/features/math/psat-geometry-eoc-problems.ts'),
    `import type { GuideProblem } from './guide-problem';\n\n/**\n * 50 problems per Geometry EOC chapter, simple to complex (1–16 warm-up, 17–34 core, 35–50 challenge),\n * and a 50-problem final test that mixes every chapter. Generated from small templates, so every answer is computed.\n */\nexport const GEOMETRY_EOC_PROBLEMS: Record<string, GuideProblem[]> = ${JSON.stringify(all, null, 1)};\n`,
  );
  console.log('written; problems found:', problems.length);
}
main();
