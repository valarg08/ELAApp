// Shared helpers for the Geometry EOC guide generator: problem builders, the chapter filler,
// Pythagorean triples and the small figure builders. The transversal helpers come from the
// Parallel Lines generator (the eight numbered angles and how any two are related).
const L = require('../parallel-lines/lib.cjs');

const { MINUS, ANG, sg, rng, make, frac, fa, lin, POS, measure, rel, REL, pairsOf, gcd } = L;

const ok = () => true;
/** A problem: question, typed answer, worked steps, and an independent check. */
const P = (q, a, steps, extra = {}) => ({ q, a: String(a), steps, _check: ok, ...extra });
/** A problem whose answer is an exact fraction (or a whole number). */
const PF = (q, f, steps, extra = {}) =>
  P(q, fa(f), steps, { ...(f.d === 1 ? {} : { form: 'fraction' }), ...extra });
const pt = (x, y) => `(${sg(x)}, ${sg(y)})`;
const ft = (f) => (f.d === 1 ? sg(f.n) : `${sg(f.n)}/${f.d}`);
const near = (x, y) => Math.abs(x - y) < 1e-9;

// ───────── building a chapter ─────────
const seen = new Set();
/** Draws from each tier's function until it has that many different questions (across the whole guide). */
function chapter(name, plan) {
  const R = make(rng(`geometry-eoc:${name}`));
  const out = [];
  for (const [count, fn] of plan) {
    let added = 0;
    let tries = 0;
    while (added < count) {
      tries += 1;
      if (tries > 4000)
        throw new Error(`${name}: could not fill a group of ${count} (got ${added})`);
      const p = fn(R, added);
      if (!p || seen.has(p.q)) continue;
      seen.add(p.q);
      out.push(p);
      added += 1;
    }
  }
  if (out.length !== 50) throw new Error(`${name} has ${out.length}`);
  return out;
}
/** A tier made of several families: [[how many, family], …]; the family is picked by position. */
const split = (parts) => (R, i) => {
  let c = 0;
  for (const [n, f] of parts) {
    c += n;
    if (i < c) return f(R, i);
  }
  return null;
};
const total = (parts) => parts.reduce((s, [n]) => s + n, 0);
/** Shuffled copy, using the seeded generator. */
function shuffle(R, xs) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = R.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ───────── numbers ─────────
const TRI = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
  [12, 35, 37],
  [11, 60, 61],
  [28, 45, 53],
  [16, 63, 65],
  [20, 99, 101],
];
/** a (scaled) Pythagorean triple [leg, leg, hypotenuse], legs in random order */
function tri(R, maxHyp = 130) {
  for (;;) {
    const t = R.pick(TRI);
    const k = R.int(1, 6);
    const s = t.map((v) => v * k);
    if (s[2] <= maxHyp) return R.int(0, 1) ? [s[0], s[1], s[2]] : [s[1], s[0], s[2]];
  }
}
/** a small primitive triple with legs in random order */
function baseTri(R) {
  const t = R.pick(TRI.slice(0, 8));
  return R.int(0, 1) ? [t[0], t[1], t[2]] : [t[1], t[0], t[2]];
}
const yes = (b) => (b ? 1 : 0);

// ───────── figures ─────────
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/** Right triangle JKL, right angle at L: LK along the bottom (a), LJ up the left (b), JK the hypotenuse (c). */
const rtFig = (a, b, c) => {
  const r = clamp(a / b, 0.45, 2.2);
  return {
    kind: 'poly',
    pts: [
      [0, 0],
      [r * 4, 0],
      [0, 4],
    ],
    v: ['L', 'K', 'J'],
    s: [String(a), String(c), String(b)],
    right: [0],
  };
};
/** Points on a coordinate grid that fits them, joined in order. */
function gridFig(points, names, o = {}) {
  const xs = points.map((p) => p[0]).concat(0);
  const ys = points.map((p) => p[1]).concat(0);
  return {
    kind: 'grid',
    x: [Math.floor(Math.min(...xs)) - 1, Math.ceil(Math.max(...xs)) + 1],
    y: [Math.floor(Math.min(...ys)) - 1, Math.ceil(Math.max(...ys)) + 1],
    pts: points.map((p, i) => ({ at: p, ...(names[i] ? { label: names[i] } : {}) })),
    ...(o.shape
      ? { shapes: [{ pts: points }] }
      : o.join === false
        ? {}
        : { lines: [{ pts: points }] }),
  };
}
/** The transversal figure with some angles labelled (by angle number 1–8), leaning like angle A. */
const transFig = (A, labels) => ({
  kind: 'transversal',
  angle: clamp(A, 28, 152),
  marks: Object.entries(labels).map(([k, text]) => ({ line: POS[k][0], quad: POS[k][1], text })),
});
const dpt = (deg, r = 1) => [
  r * Math.cos((deg * Math.PI) / 180),
  r * Math.sin((deg * Math.PI) / 180),
];
/** A circle with chord AB at the bottom (arc AB = `arc` degrees), C on top, O the centre. */
const inscFig = (arc, t) => ({
  kind: 'circle',
  p: { O: [0, 0], A: dpt(270 - arc / 2), B: dpt(270 + arc / 2), C: dpt(90) },
  segs: [
    { from: 'O', to: 'A' },
    { from: 'O', to: 'B' },
    { from: 'C', to: 'A' },
    { from: 'C', to: 'B' },
  ],
  t,
});

module.exports = {
  MINUS,
  ANG,
  sg,
  frac,
  fa,
  lin,
  POS,
  measure,
  rel,
  REL,
  pairsOf,
  gcd,
  P,
  PF,
  pt,
  ft,
  near,
  chapter,
  split,
  total,
  shuffle,
  TRI,
  tri,
  baseTri,
  yes,
  clamp,
  rtFig,
  gridFig,
  transFig,
  inscFig,
  dpt,
};
