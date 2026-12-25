// Exact trigonometry values for the Trigonometry study guide (psat-design.md).
// A value is n√r/d with r squarefree: that covers every ratio at a multiple of 30° or 45°, so no
// answer in the guide is ever a rounded decimal.
const M = '−';
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

/** n√r/d in lowest terms, r squarefree, d > 0. */
function V(n, r = 1, d = 1) {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  // Pull square factors out of r.
  for (let f = 2; f * f <= r; f += 1) {
    while (r % (f * f) === 0) {
      r /= f * f;
      n *= f;
    }
  }
  if (n === 0) return { n: 0, r: 1, d: 1 };
  const g = gcd(Math.abs(n), d) || 1;
  return { n: n / g, r, d: d / g };
}
const vVal = (v) => (v.n * Math.sqrt(v.r)) / v.d;
/** How the student sees it: √3/2, −1/2, 0, 1. */
function vText(v) {
  if (v.n === 0) return '0';
  const sign = v.n < 0 ? M : '';
  const n = Math.abs(v.n);
  const top = v.r === 1 ? String(n) : `${n === 1 ? '' : n}√${v.r}`;
  return `${sign}${top}${v.d === 1 ? '' : `/${v.d}`}`;
}
/** What the student types: the same, with an ASCII minus. */
const vAns = (v) => vText(v).replace(M, '-');
/** The answer form math-check should insist on. */
const vForm = (v) => (v.r > 1 ? 'radical' : v.d > 1 ? 'fraction' : 'integer');
const vEq = (a, b) => a.n === b.n && a.r === b.r && a.d === b.d;
const vMul = (a, b) =>
  V(a.n * b.n * (a.r === b.r ? a.r : 1), a.r === b.r ? 1 : a.r * b.r, a.d * b.d);
const vNeg = (a) => V(-a.n, a.r, a.d);

// The ratios at the quadrant angles and the three special angles.
const BASE = {
  0: { sin: V(0), cos: V(1), tan: V(0) },
  30: { sin: V(1, 1, 2), cos: V(1, 3, 2), tan: V(1, 3, 3) },
  45: { sin: V(1, 2, 2), cos: V(1, 2, 2), tan: V(1) },
  60: { sin: V(1, 3, 2), cos: V(1, 1, 2), tan: V(1, 3) },
  90: { sin: V(1), cos: V(0), tan: null },
};
/** The angles the guide uses, 0 to 330. */
const ANGLES = [];
for (let a = 0; a < 360; a += 15) if (a % 30 === 0 || a % 45 === 0) ANGLES.push(a);

/** Quadrant 1–4, or 0 on an axis. */
function quadrant(deg) {
  const a = ((deg % 360) + 360) % 360;
  if (a % 90 === 0) return 0;
  return Math.floor(a / 90) + 1;
}
/** The acute angle to the x-axis. */
function reference(deg) {
  const a = ((deg % 360) + 360) % 360;
  if (a <= 90) return a;
  if (a <= 180) return 180 - a;
  if (a <= 270) return a - 180;
  return 360 - a;
}
/** CAST: is this ratio positive at this angle? */
function positive(fn, deg) {
  const q = quadrant(deg);
  if (q === 0) return true;
  if (fn === 'sin') return q === 1 || q === 2;
  if (fn === 'cos') return q === 1 || q === 4;
  return q === 1 || q === 3;
}
/** The exact value of sin, cos or tan at a multiple of 30° or 45°, or null where it is undefined. */
function exact(fn, deg) {
  const a = ((deg % 360) + 360) % 360;
  const ref = reference(a);
  const base = BASE[ref];
  if (!base) throw new Error(`no exact value for ${deg}`);
  const v = base[fn];
  if (v === null) return null; // tan 90°, tan 270°
  if (fn === 'tan' && (a === 90 || a === 270)) return null;
  // On an axis CAST says nothing, so read the point straight off the circle.
  const axis = {
    0: { sin: V(0), cos: V(1), tan: V(0) },
    90: { sin: V(1), cos: V(0) },
    180: { sin: V(0), cos: V(-1), tan: V(0) },
    270: { sin: V(-1), cos: V(0) },
  };
  const val = a % 90 === 0 ? axis[a][fn] : positive(fn, a) ? v : vNeg(v);
  // Second check: against the floating-point value.
  const want = fn === 'sin' ? Math.sin : fn === 'cos' ? Math.cos : Math.tan;
  const f = want((a * Math.PI) / 180);
  if (Math.abs(vVal(val) - f) > 1e-9) throw new Error(`${fn} ${a}: ${vText(val)} is not ${f}`);
  return val;
}

/** kπ/d as a typed answer: π/6, 3π/4, 2π. */
function piText(k, d) {
  const g = gcd(Math.abs(k), d) || 1;
  const n = k / g;
  const q = d / g;
  if (n === 0) return '0';
  const top = `${Math.abs(n) === 1 ? '' : Math.abs(n)}π`;
  return `${n < 0 ? '-' : ''}${top}${q === 1 ? '' : `/${q}`}`;
}
const piVal = (k, d) => (k * Math.PI) / d;

/** Pythagorean triples, for right triangles whose sides are all whole numbers. */
const TRIPLES = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
  [12, 35, 37],
  [28, 45, 53],
  [11, 60, 61],
  [33, 56, 65],
];

/** A fraction in lowest terms as text, with no sign fuss. */
function fracText(n, d) {
  const g = gcd(Math.abs(n), d) || 1;
  const a = n / g;
  const b = d / g;
  return b === 1 ? String(a) : `${a}/${b}`;
}

module.exports = {
  M,
  gcd,
  V,
  vVal,
  vText,
  vAns,
  vForm,
  vEq,
  vMul,
  vNeg,
  BASE,
  ANGLES,
  quadrant,
  reference,
  positive,
  exact,
  piText,
  piVal,
  TRIPLES,
  fracText,
};
