// Builds the Trigonometry study-guide problem file (psat-design.md). Every answer is computed, and
// every value is checked a second way — as a float, against what math-check reads from the typed
// answer — so nothing in the guide depends on a number being typed in by hand.
const fs = require('fs');
const path = require('path');
const { bands } = require('./kit.cjs');
const one = require('./chapters1.cjs');
const two = require('./chapters2.cjs');

const ROOT = path.resolve(__dirname, '../../..');
const ORDER = [
  'similar',
  'sohcahtoa',
  'laws',
  'special',
  'unitcircle',
  'beyond90',
  'graphs',
  'radians',
  'identities',
  'equations',
];
const BUILD = { ...one, ...two };

// The video's own worked examples stay in the notes; no practice question may repeat one.
const NOTES = [
  'A triangle has sides 3, 4 and 5. A similar triangle has its shortest side 6. How long is its longest side?',
  'In a right triangle the side opposite θ is 3, the side next to θ is 4 and the hypotenuse is 5. What is sin θ?',
  'A triangle has sides 5 and 8 with an angle of 60° between them. How long is the third side?',
  'A 30-60-90 triangle has hypotenuse 10. How long is the side across from the 30° angle?',
  'What is the exact value of cos 210°?',
  'Find the exact value of sin 240°.',
  'What is the period of y = 3sin(2x) + 1, in degrees?',
  'Write 135° in radians, in terms of π.',
  'θ is acute and sin θ = 3/5. What is cos θ?',
  'Solve sin θ = 1/2 for 0° ≤ θ < 360°. What is the smallest solution, in degrees?',
];

async function main() {
  const { readAnswer, contentValue, approx, hasForm } = await import(
    path
      .join(ROOT, 'packages/math-check/dist/index.js')
      .replace(/\\/g, '/')
      .replace(/^/, 'file:///')
  );

  const seen = new Set(NOTES);
  const out = {};
  const problems = [];
  for (const id of ORDER) {
    const built = BUILD[id]();
    out[id] = bands(built, id, seen);
    out[id].forEach((p, i) => {
      const where = `${id} #${i + 1}`;
      if (!p.q.endsWith('?') && !p.q.endsWith('.')) problems.push(`${where} question ends oddly`);
      if (p.q.includes('  ') || p.a.includes(' ')) problems.push(`${where} spacing in "${p.a}"`);
      const read = readAnswer(p.a);
      if (!read.ok) {
        problems.push(`${where} math-check rejects "${p.a}": ${read.message}`);
        return;
      }
      try {
        const v = approx(contentValue(p.a));
        if (Math.abs(v - p.val) > 1e-9) problems.push(`${where} value ${v} vs ${p.val} (${p.a})`);
      } catch (e) {
        problems.push(`${where} value ${e.message}`);
      }
      if (p.form && !hasForm(p.a, p.form))
        problems.push(`${where} form ${p.form} rejects "${p.a}"`);
    });
  }
  if (problems.length) {
    console.log(problems.join('\n'));
    process.exitCode = 1;
    return;
  }

  const dump = Object.fromEntries(
    ORDER.map((id) => [
      id,
      out[id].map((p) => ({
        q: p.q,
        a: p.a,
        ...(p.form ? { form: p.form } : {}),
        steps: p.steps,
        ...(p.fig ? { fig: p.fig } : {}),
      })),
    ]),
  );
  fs.writeFileSync(
    path.join(ROOT, 'apps/web/features/math/psat-trigonometry-problems.ts'),
    `import type { GuideProblem } from './guide-problem';\n\n/** 25 problems per Trigonometry chapter, simple to complex: 1–8 warm-up, 9–17 core, 18–25 challenge. Generated from small templates, so every answer is computed and exact — no rounded decimals. */\nexport const TRIGONOMETRY_PROBLEMS: Record<string, GuideProblem[]> = ${JSON.stringify(dump, null, 1)};\n`,
  );
  console.log(
    'written trigonometry problems:',
    ORDER.map((id) => `${id}:${out[id].length}`).join(' '),
  );
}

main();
