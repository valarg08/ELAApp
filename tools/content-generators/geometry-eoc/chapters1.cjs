// Chapters 1–5 of the Geometry EOC guide: right-triangle trig, points on a segment, dilations,
// parallel lines and a transversal, parallelograms. 1–16 warm-up, 17–34 core, 35–50 challenge.
const H = require('./lib.cjs');
const {
  MINUS,
  sg,
  frac,
  fa,
  lin,
  POS,
  measure,
  rel,
  REL,
  pairsOf,
  P,
  PF,
  pt,
  ft,
  near,
  split,
  total,
  tri,
  baseTri,
  yes,
  rtFig,
  gridFig,
  transFig,
} = H;

const tier = (parts) => [total(parts), split(parts)];

// ═════════ 1. Right-triangle trigonometry ═════════
// Triangle JKL, right angle at L, LK = a (opposite J), LJ = b (opposite K), JK = c.
const TRIG_WORD = { sin: 'sine', cos: 'cosine', tan: 'tangent' };
const TRIG_RULE = {
  sin: 'opposite ÷ hypotenuse (SOH)',
  cos: 'adjacent ÷ hypotenuse (CAH)',
  tan: 'opposite ÷ adjacent (TOA)',
};
function ratioOf(f, A, a, b, c) {
  const opp = A === 'J' ? a : b;
  const adj = A === 'J' ? b : a;
  const [n, d] = f === 'sin' ? [opp, c] : f === 'cos' ? [adj, c] : [opp, adj];
  return { opp, adj, n, d };
}
const degOf = (A, a, b) => (Math.atan2(A === 'J' ? a : b, A === 'J' ? b : a) * 180) / Math.PI;
const rad = (d) => (d * Math.PI) / 180;

const trigRatio = (R) => {
  const [a, b, c] = tri(R);
  const f = R.pick(['sin', 'cos', 'tan']);
  const A = R.pick(['J', 'K']);
  const { opp, adj, n, d } = ratioOf(f, A, a, b, c);
  const g = frac(n, d);
  return PF(
    `In right triangle JKL the right angle is at L, LK = ${a}, LJ = ${b} and JK = ${c}. What is the ${TRIG_WORD[f]} of angle ${A}? Give a fraction in lowest terms.`,
    g,
    [
      `For angle ${A}, the opposite leg is ${opp}, the adjacent leg is ${adj} and the hypotenuse is ${c}.`,
      `${TRIG_WORD[f]} = ${TRIG_RULE[f]} = ${n}/${d}.`,
      g.n === n ? 'It is already in lowest terms.' : `Simplify: ${n}/${d} = ${ft(g)}.`,
    ],
    {
      fig: rtFig(a, b, c),
      _check: () => near(Math[f](rad(degOf(A, a, b))), n / d),
    },
  );
};

const complement = (R) => {
  const [a, b, c] = tri(R);
  const f = R.pick(['sin', 'cos', 'tan']);
  const A = R.pick(['J', 'K']);
  const B = A === 'J' ? 'K' : 'J';
  const ask = f === 'sin' ? 'cos' : f === 'cos' ? 'sin' : 'tan';
  const r1 = ratioOf(f, A, a, b, c);
  const r2 = ratioOf(ask, B, a, b, c);
  const g1 = frac(r1.n, r1.d);
  const g2 = frac(r2.n, r2.d);
  const why =
    f === 'tan'
      ? `The acute angles are complementary, so the opposite and adjacent legs swap: tan ${B} = 1 ÷ tan ${A}.`
      : `The acute angles are complementary, and the ${TRIG_WORD[f]} of one equals the ${TRIG_WORD[ask]} of the other: ${ask} ${B} = ${f} ${A}.`;
  return PF(
    `In right triangle JKL the right angle is at L and ${f} ${A} = ${ft(g1)}. What is ${ask} ${B}?`,
    g2,
    [why, `${ask} ${B} = ${ft(g2)}.`],
    {
      _check: () => {
        const th = degOf(A, a, b);
        return near(Math[f](rad(th)), g1.n / g1.d) && near(Math[ask](rad(90 - th)), g2.n / g2.d);
      },
    },
  );
};

const findSide = (R) => {
  const [a, b, c] = baseTri(R);
  const m = R.int(2, 9);
  const f = R.pick(['sin', 'cos', 'tan']);
  if (f === 'sin')
    return P(
      `In right triangle ABC the right angle is at C and sin A = ${a}/${c}. The hypotenuse AB is ${c * m}. How long is BC?`,
      a * m,
      [
        `sin A = opposite ÷ hypotenuse = BC ÷ AB, so BC = ${a}/${c} × ${c * m}.`,
        `${c * m} ÷ ${c} = ${m}, and ${m} × ${a} = ${a * m}.`,
      ],
      { _check: () => near((a * m) / (c * m), a / c) },
    );
  if (f === 'cos')
    return P(
      `In right triangle ABC the right angle is at C and cos A = ${b}/${c}. The hypotenuse AB is ${c * m}. How long is AC?`,
      b * m,
      [
        `cos A = adjacent ÷ hypotenuse = AC ÷ AB, so AC = ${b}/${c} × ${c * m}.`,
        `${c * m} ÷ ${c} = ${m}, and ${m} × ${b} = ${b * m}.`,
      ],
      { _check: () => near((b * m) / (c * m), b / c) },
    );
  return P(
    `In right triangle ABC the right angle is at C and tan A = ${a}/${b}. The leg AC is ${b * m}. How long is BC?`,
    a * m,
    [
      `tan A = opposite ÷ adjacent = BC ÷ AC, so BC = ${a}/${b} × ${b * m}.`,
      `${b * m} ÷ ${b} = ${m}, and ${m} × ${a} = ${a * m}.`,
    ],
    { _check: () => near((a * m) / (b * m), a / b) },
  );
};

const sinCosX = (R) => {
  const x = R.int(3, 24);
  const a = R.int(1, 4);
  const c = R.int(1, 4);
  const b = R.int(0, 20);
  const d = 90 - b - (a + c) * x;
  if (d < 0 || d > 40) return null;
  return P(
    `If sin (${lin(a, b)})° = cos (${lin(c, d)})°, what is x?`,
    x,
    [
      'The sine of an angle equals the cosine of its complement, so the two angles add up to 90°.',
      `(${lin(a, b)}) + (${lin(c, d)}) = 90.`,
      `${a + c}x + ${b + d} = 90, so ${a + c}x = ${90 - b - d}.`,
      `x = ${x}.`,
    ],
    {
      _check: () =>
        near(Math.sin(rad(a * x + b)), Math.cos(rad(c * x + d))) && a * x + b + c * x + d === 90,
    },
  );
};

const tanToSin = (R) => {
  const [a, b, c] = baseTri(R);
  const f = R.pick(['sin', 'cos']);
  const g = f === 'sin' ? frac(a, c) : frac(b, c);
  return PF(
    `In a right triangle, tan A = ${a}/${b}. What is ${f} A? Give a fraction.`,
    g,
    [
      `tan A = ${a}/${b}, so take opposite = ${a} and adjacent = ${b}.`,
      `The hypotenuse is √(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`,
      `${f} A = ${f === 'sin' ? `opposite ÷ hypotenuse = ${a}/${c}` : `adjacent ÷ hypotenuse = ${b}/${c}`}.`,
    ],
    { _check: () => near(Math[f](Math.atan(a / b)), g.n / g.d) },
  );
};

const ladder = (R) => {
  const [a, b, c] = tri(R, 150);
  const kind = R.pick(['height', 'sin', 'cos']);
  const item = R.pick(['ladder', 'wire', 'ramp']);
  const where =
    item === 'ramp'
      ? `A ${c}-foot ramp rises from level ground to a platform. The ramp's base is ${b} feet from the platform's wall`
      : `A ${c}-foot ${item} reaches from level ground to a vertical wall. Its base is ${b} feet from the wall`;
  if (kind === 'height')
    return P(
      `${where}. How many feet above the ground does it touch the wall?`,
      a,
      [
        'The wall, the ground and the line form a right triangle, with the line as the hypotenuse.',
        `height² = ${c}² ${MINUS} ${b}² = ${c * c} ${MINUS} ${b * b} = ${a * a}.`,
        `height = ${a}.`,
      ],
      { _check: () => a * a + b * b === c * c },
    );
  const g = kind === 'sin' ? frac(a, c) : frac(b, c);
  return PF(
    `${where}. What is the ${kind === 'sin' ? 'sine' : 'cosine'} of the angle it makes with the ground? Give a fraction.`,
    g,
    [
      `The height is √(${c}² ${MINUS} ${b}²) = √${a * a} = ${a}.`,
      kind === 'sin'
        ? `sine = opposite ÷ hypotenuse = ${a}/${c} = ${ft(g)}.`
        : `cosine = adjacent ÷ hypotenuse = ${b}/${c} = ${ft(g)}.`,
    ],
    { _check: () => near(Math[kind](Math.atan2(a, b)), g.n / g.d) },
  );
};

const sinToAdj = (R) => {
  const [a, b, c] = baseTri(R);
  const m = R.int(2, 9);
  return P(
    `In right triangle ABC the right angle is at C, sin A = ${a}/${c} and the hypotenuse is ${c * m}. How long is the leg AC?`,
    b * m,
    [
      `Scale the ${a}-${b}-${c} triangle: ${c * m} ÷ ${c} = ${m}.`,
      `The side opposite A is ${a * m} and the hypotenuse is ${c * m}.`,
      `AC² = ${c * m}² ${MINUS} ${a * m}² = ${c * c * m * m - a * a * m * m}, so AC = ${b * m}.`,
    ],
    { _check: () => (a * m) ** 2 + (b * m) ** 2 === (c * m) ** 2 },
  );
};

const TRIG = [
  tier([[16, trigRatio]]),
  tier([
    [6, complement],
    [6, findSide],
    [6, sinCosX],
  ]),
  tier([
    [6, tanToSin],
    [6, ladder],
    [4, sinToAdj],
  ]),
];

// ═════════ 2. Points on a segment ═════════
const RATIOS = [
  [2, 1],
  [1, 2],
  [3, 1],
  [1, 3],
  [1, 4],
  [4, 1],
  [2, 3],
  [3, 2],
  [3, 4],
  [4, 3],
];
const segFig = (M, N, P2) => gridFig([M, P2, N], [`M ${pt(...M)}`, 'P', `N ${pt(...N)}`]);
function segPoints(R, s) {
  const t = R.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
  const u = R.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
  const M = [R.int(-9, 9), R.int(-9, 9)];
  return { M, N: [M[0] + s * t, M[1] + s * u], t, u };
}
const ratioPoint = (R) => {
  const [m, n] = R.pick(RATIOS);
  const s = m + n;
  const { M, N, t, u } = segPoints(R, s);
  const axis = R.pick(['x', 'y']);
  const i = axis === 'x' ? 0 : 1;
  const d = N[i] - M[i];
  const ans = M[i] + m * (d / s);
  return P(
    `Segment MN has endpoints M${pt(...M)} and N${pt(...N)}. Point P is on MN so that MP : PN = ${m} : ${n}. What is the ${axis}-coordinate of P?`,
    ans,
    [
      `MP : PN = ${m} : ${n}, so the segment is ${m} + ${n} = ${s} equal steps and P is ${m} of them from M.`,
      `The change in ${axis} from M to N is ${sg(N[i])} ${MINUS} ${sg(M[i])} = ${sg(d)}.`,
      `P is ${m}/${s} of the way: ${m}/${s} × ${sg(d)} = ${sg(m * (d / s))}.`,
      `${sg(M[i])} + ${sg(m * (d / s))} = ${sg(ans)}.`,
    ],
    {
      fig: segFig(
        M,
        N,
        axis === 'x'
          ? [ans, M[1] + (m * (N[1] - M[1])) / s]
          : [M[0] + (m * (N[0] - M[0])) / s, ans],
      ),
      _check: () => near((n * M[i] + m * N[i]) / s, ans),
    },
  );
};
const FRACS = [
  [1, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
];
const wayPoint = (R) => {
  const [p, q] = R.pick(FRACS);
  const { M, N } = segPoints(R, q);
  const axis = R.pick(['x', 'y']);
  const i = axis === 'x' ? 0 : 1;
  const d = N[i] - M[i];
  const ans = M[i] + p * (d / q);
  return P(
    `Point P is ${p}/${q} of the way from M${pt(...M)} to N${pt(...N)} along segment MN. What is the ${axis}-coordinate of P?`,
    ans,
    [
      `The change in ${axis} from M to N is ${sg(N[i])} ${MINUS} ${sg(M[i])} = ${sg(d)}.`,
      `${p}/${q} of ${sg(d)} is ${sg(p * (d / q))}.`,
      `${sg(M[i])} + ${sg(p * (d / q))} = ${sg(ans)}.`,
    ],
    { _check: () => near(M[i] * (1 - p / q) + N[i] * (p / q), ans) },
  );
};
const sumPoint = (R) => {
  const [m, n] = R.pick(RATIOS);
  const s = m + n;
  const { M, N } = segPoints(R, s);
  const X = M[0] + (m * (N[0] - M[0])) / s;
  const Y = M[1] + (m * (N[1] - M[1])) / s;
  return P(
    `M is ${pt(...M)} and N is ${pt(...N)}. Point P is on segment MN with MP : PN = ${m} : ${n}. What is the sum of the coordinates of P?`,
    X + Y,
    [
      `P is ${m}/${s} of the way from M to N.`,
      `x: ${sg(M[0])} + ${m}/${s} × ${sg(N[0] - M[0])} = ${sg(X)}.`,
      `y: ${sg(M[1])} + ${m}/${s} × ${sg(N[1] - M[1])} = ${sg(Y)}.`,
      `${sg(X)} + ${sg(Y)} = ${sg(X + Y)}.`,
    ],
    { _check: () => near((n * M[0] + m * N[0]) / s + (n * M[1] + m * N[1]) / s, X + Y) },
  );
};
const flatLength = (R) => {
  const [m, n] = R.pick(RATIOS);
  const s = m + n;
  const unit = R.int(1, 6);
  const len = s * unit;
  const x1 = R.int(-8, 8);
  const y = R.int(-8, 8);
  const horiz = R.int(0, 1) === 1;
  const A = horiz ? [x1, y] : [y, x1];
  const B = horiz ? [x1 + len, y] : [y, x1 + len];
  return P(
    `Points M${pt(...A)} and N${pt(...B)} are the endpoints of a segment. P is on MN with MP : PN = ${m} : ${n}. How long is MP?`,
    m * unit,
    [
      `The segment is ${horiz ? 'horizontal' : 'vertical'}, so MN = ${len}.`,
      `${m} + ${n} = ${s} equal parts, each ${len} ÷ ${s} = ${unit}.`,
      `MP = ${m} × ${unit} = ${m * unit}.`,
    ],
    { _check: () => near((m / s) * len, m * unit) },
  );
};
const findEnd = (R) => {
  const [m, n] = R.pick(RATIOS);
  const s = m + n;
  const M = [R.int(-9, 9), R.int(-9, 9)];
  const u = R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const v = R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const Pp = [M[0] + m * u, M[1] + m * v];
  const axis = R.pick(['x', 'y']);
  const i = axis === 'x' ? 0 : 1;
  const ans = M[i] + s * (i === 0 ? u : v);
  return P(
    `Point P${pt(...Pp)} is on segment MN with MP : PN = ${m} : ${n}. M is ${pt(...M)}. What is the ${axis}-coordinate of N?`,
    ans,
    [
      `The ${axis}-change from M to P is ${sg(Pp[i])} ${MINUS} ${sg(M[i])} = ${sg(Pp[i] - M[i])}, which is ${m} of the ${s} equal parts.`,
      `One part is ${sg(Pp[i] - M[i])} ÷ ${m} = ${sg((Pp[i] - M[i]) / m)}.`,
      `All ${s} parts: ${s} × ${sg((Pp[i] - M[i]) / m)} = ${sg(s * ((Pp[i] - M[i]) / m))}, so N is ${sg(M[i])} + ${sg(s * ((Pp[i] - M[i]) / m))} = ${sg(ans)}.`,
    ],
    { _check: () => near(M[i] + ((Pp[i] - M[i]) * s) / m, ans) },
  );
};
const findRatio = (R) => {
  const [m, n] = R.pick(RATIOS.filter(([a, b]) => a !== b));
  const s = m + n;
  const { M, N } = segPoints(R, s);
  const Pp = [M[0] + (m * (N[0] - M[0])) / s, M[1] + (m * (N[1] - M[1])) / s];
  const k = frac(m, n);
  return PF(
    `Segment MN has endpoints M${pt(...M)} and N${pt(...N)}, and P${pt(...Pp)} is on it. What is MP ÷ PN? Give a fraction.`,
    k,
    [
      `Use the x-values: MP is ${sg(Pp[0])} ${MINUS} ${sg(M[0])} = ${sg(Pp[0] - M[0])} and PN is ${sg(N[0])} ${MINUS} ${sg(Pp[0])} = ${sg(N[0] - Pp[0])}.`,
      `MP ÷ PN = ${sg(Pp[0] - M[0])}/${sg(N[0] - Pp[0])} = ${ft(k)}.`,
    ],
    { _check: () => near((Pp[1] - M[1]) / (N[1] - Pp[1]), k.n / k.d) },
  );
};
const fracCoord = (R) => {
  const [m, n] = R.pick(RATIOS.filter(([a, b]) => a + b > 3));
  const s = m + n;
  const M = [R.int(-8, 8), R.int(-8, 8)];
  const dx = R.int(-12, 12);
  if (dx % s === 0 || dx === 0) return null;
  const N = [M[0] + dx, M[1] + R.int(-9, 9)];
  const f = frac(M[0] * s + m * dx, s);
  return PF(
    `M is ${pt(...M)} and N is ${pt(...N)}. P is on segment MN with MP : PN = ${m} : ${n}. What is the x-coordinate of P? Give a fraction if it is not a whole number.`,
    f,
    [
      `P is ${m}/${s} of the way from M to N.`,
      `x-change: ${sg(N[0])} ${MINUS} ${sg(M[0])} = ${sg(dx)}, and ${m}/${s} × ${sg(dx)} = ${sg(m * dx)}/${s}.`,
      `${sg(M[0])} + ${sg(m * dx)}/${s} = ${ft(f)}.`,
    ],
    { _check: () => near((n * M[0] + m * N[0]) / s, f.n / f.d) },
  );
};

const SEGMENT = [
  tier([[16, ratioPoint]]),
  tier([
    [6, wayPoint],
    [6, sumPoint],
    [6, flatLength],
  ]),
  tier([
    [6, findEnd],
    [5, findRatio],
    [5, fracCoord],
  ]),
];

// ═════════ 3. Dilations and scale factor ═════════
const SF = [
  [2, 1],
  [3, 1],
  [4, 1],
  [5, 1],
  [1, 2],
  [1, 3],
  [2, 3],
  [3, 2],
  [3, 4],
  [4, 3],
  [5, 2],
  [1, 4],
  [2, 5],
];
const sfText = ([p, q]) => (q === 1 ? String(p) : `${p}/${q}`);
const dilLength = (R) => {
  const [p, q] = R.pick(SF);
  const L = q * R.int(2, 12);
  const what = R.pick(['side', 'radius', 'height', 'perimeter', 'diagonal']);
  return P(
    `A figure is dilated by a scale factor of ${sfText([p, q])}. A ${what} of the original figure is ${L} units. What is the matching length in the image?`,
    (L * p) / q,
    [
      'A dilation multiplies every length by the scale factor.',
      `${L} × ${sfText([p, q])} = ${(L * p) / q}.`,
    ],
    { _check: () => near(L * (p / q), (L * p) / q) },
  );
};
const dilKind = (R) => {
  const sfs = [
    [2, 1],
    [1, 2],
    [3, 2],
    [2, 3],
    [1, 1],
    [5, 1],
    [1, 10],
    [7, 2],
    [4, 5],
    [5, 4],
    [1, 5],
    [9, 1],
  ];
  const [p, q] = R.pick(sfs);
  const code = p === q ? 3 : p > q ? 1 : 2;
  const thing = R.pick(['figure', 'triangle', 'rectangle', 'solid', 'polygon']);
  return P(
    `A ${thing} is dilated by a scale factor of ${sfText([p, q])}. Is the image larger than the original (1), smaller than the original (2), or the same size (3)?`,
    code,
    [
      'Compare the scale factor with 1.',
      p === q
        ? 'A scale factor of 1 changes nothing, so the image is the same size.'
        : p > q
          ? `${sfText([p, q])} is greater than 1, so every length grows: the image is larger.`
          : `${sfText([p, q])} is between 0 and 1, so every length shrinks: the image is smaller.`,
    ],
    { _check: () => (p / q > 1 ? 1 : p / q < 1 ? 2 : 3) === code },
  );
};
const dilPoint = (R) => {
  const [p, q] = R.pick(SF);
  const x = q * R.int(-6, 6);
  const y = q * R.int(-6, 6);
  const axis = R.pick(['x', 'y']);
  const v = axis === 'x' ? x : y;
  if (v === 0) return null;
  return P(
    `Point (${sg(x)}, ${sg(y)}) is dilated about the origin by a scale factor of ${sfText([p, q])}. What is the ${axis}-coordinate of the image?`,
    (v * p) / q,
    [
      'A dilation about the origin multiplies both coordinates by the scale factor.',
      `${sg(v)} × ${sfText([p, q])} = ${sg((v * p) / q)}.`,
    ],
    { _check: () => near(v * (p / q), (v * p) / q) },
  );
};
const dilMeasure = (kind) => (R) => {
  const [p, q] = R.pick(SF);
  const exp = kind === 'volume' ? 3 : kind === 'perimeter' ? 1 : 2;
  const base = R.int(2, 9);
  const A = base * q ** exp;
  const what =
    kind === 'area'
      ? R.pick(['area', 'area'])
      : kind === 'surface'
        ? 'surface area'
        : kind === 'volume'
          ? 'volume'
          : 'perimeter';
  const nameOf = kind === 'volume' ? 'solid' : kind === 'perimeter' ? 'polygon' : 'figure';
  const ans = (A * p ** exp) / q ** exp;
  const unit = kind === 'volume' ? 'cubic' : kind === 'perimeter' ? '' : 'square';
  return P(
    `A ${nameOf} with ${/^[aeiou]/.test(what) ? 'an' : 'a'} ${what} of ${A}${unit ? ` ${unit}` : ''} units is dilated by a scale factor of ${sfText([p, q])}. What is the ${what} of the image?`,
    ans,
    [
      kind === 'perimeter'
        ? 'Lengths, and so perimeters, are multiplied by the scale factor.'
        : kind === 'volume'
          ? 'Volumes are multiplied by the scale factor cubed.'
          : 'Areas are multiplied by the scale factor squared.',
      `${sfText([p, q])}${exp === 1 ? '' : exp === 2 ? '²' : '³'} = ${exp === 1 ? sfText([p, q]) : `${p ** exp}/${q ** exp}`}.`,
      `${A} × ${exp === 1 ? sfText([p, q]) : `${p ** exp}/${q ** exp}`} = ${ans}.`,
    ],
    { _check: () => near(A * (p / q) ** exp, ans) },
  );
};
const dilFindK = (kind) => (R) => {
  const [p, q] = R.pick(SF.filter(([a, b]) => a !== b));
  const exp = kind === 'volume' ? 3 : 2;
  const m = R.int(1, 5);
  const orig = m * q ** exp;
  const img = m * p ** exp;
  const w = kind === 'volume' ? 'volume' : 'area';
  const g = frac(p, q);
  return PF(
    `A figure has ${w} ${orig} and its dilation has ${w} ${img}. What is the scale factor? Give a fraction or whole number.`,
    g,
    [
      `The ${w} ratio is ${img}/${orig} = ${p ** exp}/${q ** exp}.`,
      kind === 'volume'
        ? `The scale factor is the cube root: ∛(${p ** exp}/${q ** exp}) = ${ft(g)}.`
        : `The scale factor is the square root: √(${p ** exp}/${q ** exp}) = ${ft(g)}.`,
    ],
    { _check: () => near((img / orig) ** (1 / exp), p / q) },
  );
};
const dilTrue = (R) => {
  const ks = [
    [2, 3],
    [1, 10],
    [3, 2],
    [7, 2],
    [5, 4],
    [1, 2],
    [9, 1],
    [4, 5],
    [1, 1],
    [6, 1],
  ];
  const [p, q] = R.pick(ks);
  const what = R.pick(['surface area', 'volume', 'area']);
  const claim = R.pick(['increase', 'decrease', 'no change']);
  const real = p > q ? 'increase' : p < q ? 'decrease' : 'no change';
  return P(
    `A three-dimensional figure is dilated by a scale factor of ${sfText([p, q])}. Does this result in ${claim === 'no change' ? 'no change' : `an ${claim === 'increase' ? 'increase' : 'decrease'}`} in ${what}? Answer 1 for yes, 0 for no.`,
    yes(claim === real),
    [
      `${what[0].toUpperCase()}${what.slice(1)} is multiplied by a power of ${sfText([p, q])}, which is ${p > q ? 'greater than 1, so it grows' : p < q ? 'less than 1, so it shrinks' : 'equal to 1, so it stays the same'}.`,
      `So the true statement is "${real}", and this one is ${claim === real ? 'true' : 'false'}.`,
    ],
    {
      _check: () =>
        yes(claim === real) ===
        yes(claim === (p / q > 1 ? 'increase' : p / q < 1 ? 'decrease' : 'no change')),
    },
  );
};
const dilChange = (R) => {
  const [p, q] = R.pick(SF.filter(([a, b]) => a > b));
  const m = R.int(1, 5);
  const A = m * q * q;
  const B = (A * p * p) / (q * q);
  return P(
    `A figure has an area of ${A} square units. After a dilation by a scale factor of ${sfText([p, q])}, by how many square units does the area increase?`,
    B - A,
    [
      `New area = ${A} × (${sfText([p, q])})² = ${A} × ${p * p}/${q * q} = ${B}.`,
      `Increase = ${B} ${MINUS} ${A} = ${B - A}.`,
    ],
    { _check: () => near(A * (p / q) ** 2 - A, B - A) },
  );
};

const DILATION = [
  tier([
    [6, dilLength],
    [5, dilKind],
    [5, dilPoint],
  ]),
  tier([
    [6, dilMeasure('area')],
    [6, dilMeasure('volume')],
    [6, dilMeasure('perimeter')],
  ]),
  tier([
    [5, dilFindK('area')],
    [4, dilFindK('volume')],
    [4, dilTrue],
    [3, dilChange],
  ]),
];

// ═════════ 4. Parallel lines and a transversal ═════════
const RELS = [
  'altInterior',
  'altExterior',
  'corresponding',
  'consInterior',
  'consExterior',
  'vertical',
  'linear',
];
const NOTE = {
  altInterior: 'are equal',
  altExterior: 'are equal',
  corresponding: 'are equal',
  vertical: 'are equal',
  consInterior: 'add up to 180°',
  consExterior: 'add up to 180°',
  linear: 'add up to 180°',
};
const INTRO = 'In the figure, the two horizontal lines are parallel and are cut by a transversal.';
function relPair(R, r) {
  const prs = pairsOf(r);
  const [i, j] = R.pick(prs);
  return R.int(0, 1) ? [i, j] : [j, i];
}
const simpleRel = (R) => {
  const r = R.pick(RELS);
  const [i, j] = relPair(R, r);
  const A = R.int(40, 140);
  const vi = measure(i, A);
  const vj = measure(j, A);
  return P(
    `${INTRO} Angle ${i} and angle ${j} are ${REL[r].text}. Angle ${i} measures ${vi}°. What does angle ${j} measure?`,
    vj,
    [
      `${REL[r].text[0].toUpperCase()}${REL[r].text.slice(1)} ${NOTE[r]}.`,
      REL[r].eq ? `Angle ${j} = ${vi}°.` : `Angle ${j} = 180° ${MINUS} ${vi}° = ${vj}°.`,
    ],
    {
      fig: transFig(A, { [i]: `${vi}°`, [j]: '?' }),
      _check: () => (REL[r].eq ? vi === vj : vi + vj === 180) && rel(i, j) === r,
    },
  );
};
const exprRel = (askX) => (R) => {
  const r = R.pick(RELS);
  const [i, j] = relPair(R, r);
  const x = R.int(4, 30);
  const a1 = R.int(1, 6);
  const a2 = R.int(1, 6);
  const b1 = R.int(0, 30);
  if (REL[r].eq && a1 === a2) return null;
  const v1 = a1 * x + b1;
  const v2 = REL[r].eq ? v1 : 180 - v1;
  const b2 = v2 - a2 * x;
  if (v1 < 10 || v1 > 170 || Math.abs(b2) > 60) return null;
  const A = R.int(50, 130);
  const e1 = lin(a1, b1);
  const e2 = lin(a2, b2);
  return P(
    `${INTRO} Angle ${i} measures (${e1})° and angle ${j} measures (${e2})°. They are ${REL[r].text}. ${askX ? 'What is x?' : `What is the measure of angle ${i}, in degrees?`}`,
    askX ? x : v1,
    [
      `${REL[r].text[0].toUpperCase()}${REL[r].text.slice(1)} ${NOTE[r]}.`,
      REL[r].eq ? `${e1} = ${e2}.` : `(${e1}) + (${e2}) = 180.`,
      `Solve: x = ${x}.`,
      askX
        ? `Check: angle ${i} is ${v1}° and angle ${j} is ${v2}°.`
        : `Angle ${i} = ${a1}(${x}) + ${sg(b1)} = ${v1}°.`,
    ],
    {
      fig: transFig(A, { [i]: `(${e1})°`, [j]: `(${e2})°` }),
      _check: () =>
        a1 * x + b1 === v1 &&
        a2 * x + b2 === v2 &&
        (REL[r].eq ? v1 === v2 : v1 + v2 === 180) &&
        rel(i, j) === r,
    },
  );
};
const twoUnknown = (R) => {
  const i = R.int(1, 8);
  const others = [];
  for (let k = 1; k <= 8; k += 1) if (k !== i && rel(i, k)) others.push(k);
  const j = R.pick(others);
  const k = R.pick(others.filter((o) => o !== j));
  const A = R.int(45, 135);
  const c = measure(i, A);
  const u = measure(j, A);
  const w = measure(k, A);
  if (u === w) return null;
  const x = u;
  const y = w - u;
  const ask = R.pick(['x', 'y', 'y', 'x']);
  const rj = rel(i, j);
  const rk = rel(i, k);
  return P(
    `${INTRO} Angle ${i} measures ${c}°, angle ${j} measures x°, and angle ${k} measures (x + y)°. What is ${ask}?`,
    ask === 'x' ? x : y,
    [
      `Angles ${i} and ${j} are ${REL[rj].text}, so they ${NOTE[rj]}: ${REL[rj].eq ? `x = ${c}` : `x + ${c} = 180, so x = ${180 - c}`}.`,
      `Angles ${i} and ${k} are ${REL[rk].text}, so they ${NOTE[rk]}: ${REL[rk].eq ? `x + y = ${c}` : `x + y + ${c} = 180, so x + y = ${180 - c}`}.`,
      `So x = ${x} and x + y = ${w}, which gives y = ${w} ${MINUS} ${x} = ${sg(y)}.`,
    ],
    {
      fig: transFig(A, { [i]: `${c}°`, [j]: 'x°', [k]: '(x + y)°' }),
      _check: () =>
        (REL[rj].eq ? c === u : c + u === 180) &&
        (REL[rk].eq ? c === w : c + w === 180) &&
        x + y === w,
    },
  );
};

const TRANSVERSAL = [
  tier([[16, simpleRel]]),
  tier([
    [12, exprRel(true)],
    [6, exprRel(false)],
  ]),
  tier([[16, twoUnknown]]),
];

// ═════════ 5. Parallelograms ═════════
const SHAPES = ['parallelogram', 'rectangle', 'rhombus', 'square'];
const PROPS = [
  ['opposite sides are parallel', () => true],
  ['opposite sides are congruent', () => true],
  ['opposite angles are congruent', () => true],
  ['consecutive angles are supplementary', () => true],
  ['the diagonals bisect each other', () => true],
  ['the diagonals are congruent', (s) => s === 'rectangle' || s === 'square'],
  ['the diagonals are perpendicular', (s) => s === 'rhombus' || s === 'square'],
  ['all four sides are congruent', (s) => s === 'rhombus' || s === 'square'],
  ['all four angles are right angles', (s) => s === 'rectangle' || s === 'square'],
  ['each diagonal bisects a pair of opposite angles', (s) => s === 'rhombus' || s === 'square'],
];
const WHY_NOT = {
  'the diagonals are congruent': 'Only rectangles (and squares) have congruent diagonals.',
  'the diagonals are perpendicular': 'Only rhombuses (and squares) have perpendicular diagonals.',
  'all four sides are congruent': 'Only rhombuses (and squares) have four congruent sides.',
  'all four angles are right angles': 'Only rectangles (and squares) have four right angles.',
  'each diagonal bisects a pair of opposite angles':
    'Only rhombuses (and squares) have diagonals that bisect the angles.',
};
const parTruth = (R) => {
  const s = R.pick(SHAPES);
  const [prop, fn] = R.pick(PROPS);
  const truth = fn(s);
  const plural = s === 'rhombus' ? 'rhombuses' : `${s}s`;
  const wording = R.pick([
    `Is it true that in every ${s}, ${prop}? Answer 1 for yes, 0 for no.`,
    `A statement says that for all ${plural}, ${prop}. Is it always true? Answer 1 for yes, 0 for no.`,
  ]);
  const forAll = PROPS.find(([p]) => p === prop)[1]('parallelogram');
  return P(
    wording,
    yes(truth),
    [
      truth
        ? forAll
          ? `This is true for every parallelogram, and a ${s} is a parallelogram, so it is true here.`
          : `${WHY_NOT[prop]} A ${s} is one of those shapes, so it is true here.`
        : `${WHY_NOT[prop]} A ${s} does not always have this property.`,
    ],
    { _check: () => yes(fn(s)) === yes(truth) },
  );
};
const parAngles = (R) => {
  const A = R.int(40, 140);
  if (A === 90) return null;
  const ask = R.pick(['B', 'C', 'D']);
  const ans = ask === 'C' ? A : 180 - A;
  const why = {
    B: `Angles A and B are consecutive angles, so they are supplementary: 180° ${MINUS} ${A}° = ${180 - A}°.`,
    C: `Angles A and C are opposite angles, so they are congruent: ${A}°.`,
    D: `Angles A and D are consecutive angles, so they are supplementary: 180° ${MINUS} ${A}° = ${180 - A}°.`,
  };
  return P(
    `In parallelogram ABCD, angle A measures ${A}°. What is the measure of angle ${ask}?`,
    ans,
    [why[ask]],
    { _check: () => (ask === 'C' ? ans === A : ans + A === 180) },
  );
};
const parSides = (R) => {
  const x = R.int(2, 15);
  const a = R.int(2, 6);
  const c = R.int(1, 6);
  if (a === c) return null;
  const b = R.int(0, 12);
  const d = a * x + b - c * x;
  if (Math.abs(d) > 30 || a * x + b < 3) return null;
  const askLen = R.int(0, 1) === 1;
  return P(
    `In parallelogram ABCD, AB = ${lin(a, b)} and CD = ${lin(c, d)}. ${askLen ? 'How long is AB?' : 'What is x?'}`,
    askLen ? a * x + b : x,
    [
      'Opposite sides of a parallelogram are congruent, so AB = CD.',
      `${lin(a, b)} = ${lin(c, d)}, so x = ${x}.`,
      askLen ? `AB = ${a}(${x}) + ${sg(b)} = ${a * x + b}.` : `Check: both sides are ${a * x + b}.`,
    ],
    { _check: () => a * x + b === c * x + d },
  );
};
const parDiag = (R) => {
  const x = R.int(2, 14);
  const a = R.int(2, 6);
  const c = R.int(1, 6);
  if (a === c) return null;
  const b = R.int(0, 10);
  const d = a * x + b - c * x;
  if (Math.abs(d) > 25 || a * x + b < 2) return null;
  const askFull = R.int(0, 1) === 1;
  return P(
    `The diagonals of parallelogram ABCD meet at E. AE = ${lin(a, b)} and EC = ${lin(c, d)}. ${askFull ? 'How long is diagonal AC?' : 'What is x?'}`,
    askFull ? 2 * (a * x + b) : x,
    [
      'The diagonals of a parallelogram bisect each other, so AE = EC.',
      `${lin(a, b)} = ${lin(c, d)}, so x = ${x}.`,
      askFull
        ? `AE = ${a * x + b}, so AC = 2 × ${a * x + b} = ${2 * (a * x + b)}.`
        : `Check: AE = EC = ${a * x + b}.`,
    ],
    { _check: () => a * x + b === c * x + d },
  );
};
const rhombusSide = (R) => {
  const [a, b, c] = tri(R, 60);
  return P(
    `The diagonals of a rhombus are ${2 * a} and ${2 * b}. How long is one side of the rhombus?`,
    c,
    [
      'The diagonals of a rhombus are perpendicular and bisect each other, making four right triangles.',
      `Each right triangle has legs ${a} and ${b}.`,
      `Side² = ${a}² + ${b}² = ${a * a + b * b}, so the side is ${c}.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};
const rhombusArea = (R) => {
  const d1 = R.int(3, 16) * 2;
  const d2 = R.int(3, 20);
  return P(
    `A rhombus has diagonals of ${d1} and ${d2}. What is its area?`,
    (d1 * d2) / 2,
    [
      'The area of a rhombus is half the product of its diagonals.',
      `${d1} × ${d2} ÷ 2 = ${(d1 * d2) / 2}.`,
    ],
    { _check: () => near(0.5 * d1 * d2, (d1 * d2) / 2) },
  );
};
const parConsec = (R) => {
  const x = R.int(5, 25);
  const a = R.int(1, 5);
  const c = R.int(1, 5);
  const b = R.int(0, 30);
  const d = 180 - (a + c) * x - b;
  if (Math.abs(d) > 40) return null;
  return P(
    `In parallelogram ABCD, angle A measures (${lin(a, b)})° and angle B measures (${lin(c, d)})°. What is the measure of angle B?`,
    c * x + d,
    [
      'Angles A and B are consecutive angles, so they add up to 180°.',
      `(${lin(a, b)}) + (${lin(c, d)}) = 180, so x = ${x}.`,
      `Angle B = ${c}(${x}) + ${sg(d)} = ${c * x + d}°.`,
    ],
    { _check: () => a * x + b + c * x + d === 180 },
  );
};
const rectDiag = (R) => {
  const [a, b, c] = tri(R, 100);
  const ask = R.pick(['diagonal', 'width', 'length']);
  if (ask === 'diagonal')
    return P(
      `A rectangle is ${a} units wide and ${b} units long. How long is its diagonal?`,
      c,
      [`The diagonal is the hypotenuse of a right triangle: √(${a}² + ${b}²) = √${c * c} = ${c}.`],
      { _check: () => a * a + b * b === c * c },
    );
  const known = ask === 'width' ? b : a;
  const out = ask === 'width' ? a : b;
  return P(
    `A rectangle has a diagonal of ${c} and a ${ask === 'width' ? 'length' : 'width'} of ${known}. What is its ${ask}?`,
    out,
    [
      `The ${ask}² = ${c}² ${MINUS} ${known}² = ${c * c} ${MINUS} ${known * known} = ${out * out}.`,
      `So the ${ask} is ${out}.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};

const PARALLELOGRAM = [
  tier([[16, parTruth]]),
  tier([
    [6, parAngles],
    [6, parSides],
    [6, parDiag],
  ]),
  tier([
    [5, rhombusSide],
    [5, rhombusArea],
    [3, parConsec],
    [3, rectDiag],
  ]),
];

module.exports = { TRIG, SEGMENT, DILATION, TRANSVERSAL, PARALLELOGRAM, tier };
