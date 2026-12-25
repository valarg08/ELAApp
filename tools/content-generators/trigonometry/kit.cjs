// Shared machinery for the Trigonometry chapters: seeded numbers, tiers and answer records.
const { gcd, vAns, vText, vVal, vForm, piText, piVal, fracText } = require('./lib.cjs');

/** Seeded, so a rebuild gives the same questions. */
function rng(seed) {
  let h = 2166136261;
  for (const ch of seed) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  let s = h >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const mk = (r) => ({
  ri: (lo, hi) => lo + Math.floor(r() * (hi - lo + 1)),
  nz: (lo, hi) => {
    let v = 0;
    while (v === 0) v = lo + Math.floor(r() * (hi - lo + 1));
    return v;
  },
  pk: (a) => a[Math.floor(r() * a.length)],
});
const setup = (name) => mk(rng(`trigonometry:${name}`));

function many(n, f) {
  const out = [];
  const seen = new Set();
  for (let i = 0; i < n * 400 && out.length < n; i += 1) {
    const it = f(i);
    if (!it || seen.has(it.q)) continue;
    seen.add(it.q);
    out.push(it);
  }
  return out;
}
function mix(...lists) {
  const out = [];
  for (let i = 0; lists.some((l) => i < l.length); i += 1)
    for (const l of lists) if (i < l.length) out.push(l[i]);
  return out;
}
function pick(items, n, seen, label) {
  const out = [];
  for (const item of items) {
    if (!item || seen.has(item.q)) continue;
    if (!Number.isFinite(item.val)) continue;
    if (item.steps.some((s) => s.includes('  ') || s.trim() === '')) continue;
    seen.add(item.q);
    out.push(item);
    if (out.length === n) return out;
  }
  throw new Error(`${label}: only ${out.length} of ${n}`);
}
/** 25 a chapter: 1–8 warm-up, 9–17 core, 18–25 challenge. */
function bands({ warm, core, chal }, label, seen) {
  return [
    ...pick(warm, 8, seen, `${label} warm`),
    ...pick(core, 9, seen, `${label} core`),
    ...pick(chal, 8, seen, `${label} challenge`),
  ];
}

// ───────── answer records ─────────
/** An exact trig value: √3/2 and the like. */
const AV = (v) => ({ a: vAns(v), disp: vText(v), val: vVal(v), form: vForm(v) });
/** A whole number. */
const AI = (n) => ({ a: String(n), disp: n < 0 ? `−${-n}` : String(n), val: n });
/** A fraction, written in lowest terms. */
function AF(n, d) {
  const g = gcd(Math.abs(n), d) || 1;
  const a = n / g;
  const b = d / g;
  return {
    a: fracText(a, b),
    disp: (a < 0 ? `−${fracText(-a, b)}` : fracText(a, b)).replace('--', ''),
    val: a / b,
    ...(b === 1 ? {} : { form: 'fraction' }),
  };
}
/** kπ/d, for radians. */
const API = (k, d = 1) => ({
  a: piText(k, d),
  disp: piText(k, d).replace('-', '−'),
  val: piVal(k, d),
  form: 'pi',
});

/** A problem: the question, the answer record, the steps (the answer line is added). */
function P(q, ans, steps, extra = {}) {
  return {
    q,
    a: ans.a,
    ...(ans.form ? { form: ans.form } : {}),
    val: ans.val,
    steps: [...steps, `Answer: ${ans.disp}`],
    ...extra,
  };
}

module.exports = { rng, mk, setup, many, mix, pick, bands, AV, AI, AF, API, P };
