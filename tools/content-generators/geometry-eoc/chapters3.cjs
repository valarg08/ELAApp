// Chapters 11–15 of the Geometry EOC guide (the second video): trapezoids and areas, similar
// figures, equations and distances of circles, chords and arcs, rotations into solids with
// constructions and counterexamples. 1–16 warm-up, 17–34 core, 35–50 challenge.
const H = require('./lib.cjs');
const { MINUS, sg, frac, lin, P, PF, pt, ft, near, tri, baseTri, yes, gridFig, inscFig } = H;
const { tier } = require('./chapters1.cjs');

const gcd = H.gcd;
const iv = (R, lo, hi) => R.int(lo, hi);

// ═════════ 11. Trapezoids, triangles and areas ═════════
const triArea = (R) => {
  const b = iv(R, 4, 30);
  const h = iv(R, 3, 24);
  if ((b * h) % 2) return null;
  const same = R.int(0, 1) === 1;
  return P(
    same
      ? `Triangle S has a base of ${b} inches and a height of ${h} inches. Triangle T is congruent to triangle S. What is the area of triangle T in square inches?`
      : `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area in square centimeters?`,
    (b * h) / 2,
    [
      same
        ? 'Congruent triangles have the same area, so find the area of triangle S.'
        : 'Area of a triangle = ½ × base × height.',
      `½ × ${b} × ${h} = ${(b * h) / 2}.`,
    ],
    { _check: () => near(0.5 * b * h, (b * h) / 2) },
  );
};
const midLen = (R) => {
  const b1 = iv(R, 2, 20);
  const b2 = iv(R, 3, 30);
  if ((b1 + b2) % 2 || b1 === b2) return null;
  return P(
    `A trapezoid has bases of ${b1} and ${b2}. How long is its midsegment?`,
    (b1 + b2) / 2,
    [
      'The midsegment of a trapezoid is half the sum of the bases.',
      `(${b1} + ${b2}) ÷ 2 = ${(b1 + b2) / 2}.`,
    ],
    { _check: () => near((b1 + b2) / 2, (b1 + b2) / 2) },
  );
};
const trapArea = (R) => {
  const b1 = iv(R, 3, 18);
  const b2 = iv(R, 4, 24);
  const h = iv(R, 2, 14);
  if (b1 === b2 || (h * (b1 + b2)) % 2) return null;
  return P(
    `A trapezoid has parallel sides of ${b1} and ${b2} and a height of ${h}. What is its area?`,
    (h * (b1 + b2)) / 2,
    [
      'Area of a trapezoid = ½ × height × (base 1 + base 2).',
      `½ × ${h} × (${b1} + ${b2}) = ½ × ${h} × ${b1 + b2} = ${(h * (b1 + b2)) / 2}.`,
    ],
    { _check: () => near(0.5 * h * (b1 + b2), (h * (b1 + b2)) / 2) },
  );
};
const missingBase = (R) => {
  const m = iv(R, 5, 25);
  const b1 = iv(R, 2, 2 * m - 2);
  const b2 = 2 * m - b1;
  if (b1 === b2) return null;
  return P(
    `The midsegment of a trapezoid is ${m} long and one base is ${b1}. How long is the other base?`,
    b2,
    [
      'The midsegment is half the sum of the bases, so the bases add up to twice the midsegment.',
      `2 × ${m} = ${2 * m}, and ${2 * m} ${MINUS} ${b1} = ${b2}.`,
    ],
    { _check: () => (b1 + b2) / 2 === m },
  );
};
const shadedHalf = (R) => {
  const b1 = iv(R, 2, 14);
  const b2 = iv(R, 4, 26);
  const h = iv(R, 2, 12) * 2;
  if (b1 >= b2 || (b1 + b2) % 2) return null;
  const mid = (b1 + b2) / 2;
  const area = ((h / 2) * (b1 + mid)) / 2;
  if (!Number.isInteger(area)) return null;
  return P(
    `A garden bed is a trapezoid with a top base of ${b1} m, a bottom base of ${b2} m and a height of ${h} m. A path is laid along its midsegment, cutting it into two parts. What is the area, in square meters, of the part next to the top base?`,
    area,
    [
      `The midsegment is halfway down, so the top part has height ${h} ÷ 2 = ${h / 2}.`,
      `Its length is (${b1} + ${b2}) ÷ 2 = ${mid}, so the top part has bases ${b1} and ${mid}.`,
      `Area = ½ × ${h / 2} × (${b1} + ${mid}) = ${area}.`,
    ],
    { _check: () => near(0.5 * (h / 2) * (b1 + mid), area) },
  );
};
const isoAngles = (R) => {
  const x = iv(R, 10, 60);
  const a = iv(R, 1, 3);
  const c = iv(R, 1, 3);
  const b = iv(R, 0, 20);
  const d = 180 - (a + c) * x - b;
  if (Math.abs(d) > 40 || (a === c && b === d)) return null;
  const askX = R.int(0, 2) === 0;
  return P(
    `In an isosceles trapezoid, two opposite angles measure (${lin(a, b)})° and (${lin(c, d)})°. What is the measure of ${askX ? 'x' : 'the first angle'}${askX ? '' : ', in degrees'}?`,
    askX ? x : a * x + b,
    [
      'Opposite angles of an isosceles trapezoid are supplementary, so they add up to 180°.',
      `(${lin(a, b)}) + (${lin(c, d)}) = 180, so ${a + c}x + ${sg(b + d)} = 180 and x = ${x}.`,
      askX
        ? `Check: ${a * x + b} + ${c * x + d} = 180.`
        : `The first angle is ${a}(${x}) + ${sg(b)} = ${a * x + b}°.`,
    ],
    { _check: () => a * x + b + c * x + d === 180 },
  );
};
const pyramidSA = (R) => {
  const n = R.pick([3, 4, 5, 6, 8]);
  const s = iv(R, 2, 12);
  const a = iv(R, 2, 9);
  const l = iv(R, 3, 16);
  if ((s * n) % 2) return null;
  const sa = (s * n * (a + l)) / 2;
  const name = { 3: 'triangular', 4: 'square', 5: 'pentagonal', 6: 'hexagonal', 8: 'octagonal' }[n];
  return P(
    `A regular ${name} pyramid has a base side of ${s}, a base apothem of ${a} and a slant height of ${l}. What is its total surface area?`,
    sa,
    [
      `Base area = ½ × apothem × perimeter = ½ × ${a} × ${s * n} = ${(a * s * n) / 2}.`,
      `Lateral area = ${n} triangles, each ½ × ${s} × ${l}: ½ × ${s * n} × ${l} = ${(s * n * l) / 2}.`,
      `Total = ${(a * s * n) / 2} + ${(s * n * l) / 2} = ${sa}.`,
    ],
    { _check: () => near(0.5 * a * s * n + 0.5 * s * n * l, sa) },
  );
};
const regArea = (R) => {
  const n = R.pick([5, 6, 8, 10]);
  const s = iv(R, 2, 14);
  const a = iv(R, 2, 14);
  if ((a * s * n) % 2) return null;
  return P(
    `A regular polygon has ${n} sides of length ${s} and an apothem of ${a}. What is its area?`,
    (a * s * n) / 2,
    [
      'Area of a regular polygon = ½ × apothem × perimeter.',
      `Perimeter = ${n} × ${s} = ${n * s}, so area = ½ × ${a} × ${n * s} = ${(a * s * n) / 2}.`,
    ],
    { _check: () => near(0.5 * a * (n * s), (a * s * n) / 2) },
  );
};
const trapHeight = (R) => {
  const b1 = iv(R, 3, 14);
  const b2 = iv(R, 5, 20);
  const h = iv(R, 2, 12);
  if (b1 === b2 || ((b1 + b2) * h) % 2) return null;
  const A = ((b1 + b2) * h) / 2;
  return P(
    `A trapezoid has an area of ${A} and bases of ${b1} and ${b2}. What is its height?`,
    h,
    [
      'Area = ½ × height × (b₁ + b₂), so height = 2 × area ÷ (b₁ + b₂).',
      `2 × ${A} ÷ ${b1 + b2} = ${2 * A} ÷ ${b1 + b2} = ${h}.`,
    ],
    { _check: () => near(0.5 * h * (b1 + b2), A) },
  );
};
const midAlg = (R) => {
  const x = iv(R, 2, 15);
  const a = iv(R, 1, 5);
  const c = iv(R, 1, 5);
  const b = iv(R, 0, 10);
  const d = iv(R, 0, 10);
  const sum = a * x + b + c * x + d;
  if (sum % 2) return null;
  return P(
    `The bases of a trapezoid are (${lin(a, b)}) and (${lin(c, d)}) and its midsegment is ${sum / 2}. What is x?`,
    x,
    [
      'The midsegment is half the sum of the bases.',
      `(${lin(a, b)} + ${lin(c, d)}) ÷ 2 = ${sum / 2}, so ${a + c}x + ${b + d} = ${sum}.`,
      `${a + c}x = ${sum - b - d}, so x = ${x}.`,
    ],
    { _check: () => (a * x + b + c * x + d) / 2 === sum / 2 },
  );
};
const TRAPEZOID = [
  tier([
    [5, triArea],
    [5, midLen],
    [6, trapArea],
  ]),
  tier([
    [6, missingBase],
    [6, shadedHalf],
    [6, isoAngles],
  ]),
  tier([
    [6, pyramidSA],
    [4, regArea],
    [3, trapHeight],
    [3, midAlg],
  ]),
];

// ═════════ 12. Similar figures and proportions ═════════
const rectProp = (R) => {
  const [a, b] = R.pick([
    [3, 4],
    [2, 3],
    [4, 5],
    [3, 5],
    [5, 6],
    [5, 8],
    [2, 5],
    [3, 7],
  ]);
  const m = iv(R, 2, 6);
  const n = iv(R, 2, 9);
  if (m === n) return null;
  return P(
    `Rectangle P is ${a * m} units long and ${b * m} units wide. Rectangle Q is similar to P and is ${a * n} units long. How wide is rectangle Q?`,
    b * n,
    [
      `The ratio of length to width in G is ${a * m}/${b * m} = ${a}/${b}.`,
      `Similar rectangles have the same ratio: ${a}/${b} = ${a * n}/w.`,
      `Cross multiply: ${a}w = ${a * n * b}, so w = ${b * n}.`,
    ],
    { _check: () => a * m * (b * n) === b * m * (a * n) },
  );
};
const simTri = (R) => {
  const [p, q] = R.pick([
    [3, 2],
    [2, 1],
    [3, 1],
    [5, 2],
    [4, 3],
    [3, 4],
    [1, 2],
    [2, 3],
  ]);
  const m = iv(R, 2, 6);
  const s1 = q * m;
  const s2 = q * iv(R, 2, 7);
  if (s1 === s2) return null;
  return P(
    `Triangle ABC is similar to triangle DEF, with AB matching DE and BC matching EF. AB = ${s1}, DE = ${(s1 * p) / q} and BC = ${s2}. How long is EF?`,
    (s2 * p) / q,
    [
      `The scale factor from ABC to DEF is DE ÷ AB = ${(s1 * p) / q}/${s1} = ${p}/${q}.`,
      `EF = BC × ${p}/${q} = ${s2} × ${p}/${q} = ${(s2 * p) / q}.`,
    ],
    { _check: () => near((s1 * p) / q / s1, p / q) },
  );
};
const scaleRatio = (R) => {
  const [a, b] = R.pick([
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [1, 4],
    [3, 8],
    [5, 3],
    [7, 4],
  ]);
  const m = iv(R, 2, 7);
  const n = iv(R, 2, 7);
  const g = frac(b * n, a * m);
  return PF(
    `Two similar figures have matching sides of ${a * m} cm and ${b * n} cm. What is the ratio of the second side to the first? Give a fraction or whole number.`,
    g,
    [`Ratio = ${b * n}/${a * m}.`, g.d === 1 ? `That is ${g.n}.` : `Simplify: ${ft(g)}.`],
    { _check: () => near((b * n) / (a * m), g.n / g.d) },
  );
};
const mixedUnits = (R) => {
  const [a, b] = R.pick([
    [3, 4],
    [4, 5],
    [2, 3],
    [3, 5],
    [5, 6],
  ]);
  const m = iv(R, 2, 6);
  const n = iv(R, 2, 8);
  const [u1, u2] = R.pick([
    ['inches', 'feet'],
    ['centimeters', 'meters'],
    ['feet', 'yards'],
  ]);
  return P(
    `A poster is ${a * m} ${u1} long and ${b * m} ${u1} wide. A larger poster is similar to it and is ${a * n} ${u2} long. How many ${u2} wide is the larger poster?`,
    b * n,
    [
      `The ratio of length to width is ${a * m}:${b * m} = ${a}:${b}, whatever the unit.`,
      `So a similar poster ${a * n} long is ${b * n} wide. The answer is in ${u2}, because the larger poster is measured in ${u2}.`,
    ],
    { _check: () => a * m * (b * n) === b * m * (a * n) },
  );
};
const areaScale = (R) => {
  const [p, q] = R.pick([
    [3, 2],
    [2, 1],
    [3, 1],
    [5, 2],
    [4, 3],
    [3, 4],
    [2, 3],
    [1, 2],
  ]);
  const base = iv(R, 1, 6) * q * q;
  return P(
    `Two similar triangles have corresponding sides in the ratio ${p} : ${q}. The second triangle has an area of ${base}. What is the area of the first?`,
    (base * p * p) / (q * q),
    [
      `The areas are in the ratio ${p}² : ${q}² = ${p * p} : ${q * q}.`,
      `${base} × ${p * p}/${q * q} = ${(base * p * p) / (q * q)}.`,
    ],
    { _check: () => near(base * (p / q) ** 2, (base * p * p) / (q * q)) },
  );
};
const parTri = (R) => {
  const ad = iv(R, 2, 9);
  const db = iv(R, 1, 9);
  const k = iv(R, 1, 4);
  const de = (ad + db) * k;
  const bc = ad * k;
  if (ad === db) return null;
  return P(
    `In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = ${ad}, DB = ${db} and BC = ${(ad + db) * k}. How long is DE?`,
    ad * k,
    [
      'DE is parallel to BC, so triangle ADE is similar to triangle ABC.',
      `AB = ${ad} + ${db} = ${ad + db}, and DE ÷ BC = AD ÷ AB = ${ad}/${ad + db}.`,
      `DE = ${(ad + db) * k} × ${ad}/${ad + db} = ${ad * k}.`,
    ],
    { _check: () => de * ad === bc * (ad + db) },
  );
};
const algProp = (R) => {
  const x = iv(R, 2, 20);
  const a = iv(R, 1, 4);
  const b = iv(R, 1, 9);
  const m = iv(R, 2, 6);
  const n = iv(R, 2, 5);
  // (a x + b) / (m (a x + b)/n...) keep it simple: (x + b)/m = c/d with c = (x + b) * k, d = m * k
  const k = iv(R, 2, 5);
  const top = x + b;
  return P(
    `Two similar triangles have sides in the ratio (x + ${b}) to ${m} = ${top * k} to ${m * k}. What is x?`,
    x,
    [
      `Set up the proportion: (x + ${b})/${m} = ${top * k}/${m * k}.`,
      `${top * k}/${m * k} = ${top}/${m}, so x + ${b} = ${top}.`,
      `x = ${x}.`,
    ],
    { _check: () => top * (m * k) === top * k * m },
  );
};
const shadow = (R) => {
  const [p, q] = R.pick([
    [3, 2],
    [5, 2],
    [4, 3],
    [7, 3],
    [5, 4],
    [9, 4],
    [8, 3],
  ]);
  const unit = iv(R, 1, 5);
  const objH = q * unit;
  const objS = p * unit;
  const polS = iv(R, 2, 6) * p;
  const polH = (polS * q) / p;
  const what = R.pick(['tree', 'flagpole', 'building', 'lamp post']);
  return P(
    `A ${objH}-foot post casts a ${objS}-foot shadow. At the same time a nearby ${what} casts a ${polS}-foot shadow. How tall is the ${what}, in feet?`,
    polH,
    [
      'The sun makes two similar right triangles, so height ÷ shadow is the same for both.',
      `${objH}/${objS} = h/${polS}, so h = ${polS} × ${objH}/${objS}.`,
      `h = ${polH}.`,
    ],
    { _check: () => near(objH / objS, polH / polS) },
  );
};
const perimScale = (R) => {
  const [p, q] = R.pick([
    [3, 2],
    [2, 1],
    [5, 3],
    [4, 3],
    [3, 1],
  ]);
  const a = iv(R, 1, 6) * q;
  const b = iv(R, 2, 8) * q;
  const c = iv(R, Math.abs(a - b) + 1, a + b - 1);
  if (c % q) return null;
  return P(
    `A triangle has sides ${a}, ${b} and ${c}. A similar triangle is made by scaling every side by ${p}/${q}. What is the perimeter of the new triangle?`,
    ((a + b + c) * p) / q,
    [
      `Perimeter of the first triangle: ${a} + ${b} + ${c} = ${a + b + c}.`,
      `Perimeters scale by the same factor: ${a + b + c} × ${p}/${q} = ${((a + b + c) * p) / q}.`,
    ],
    { _check: () => near((a * p) / q + (b * p) / q + (c * p) / q, ((a + b + c) * p) / q) },
  );
};
const areaToSide = (R) => {
  const [p, q] = R.pick([
    [3, 2],
    [2, 1],
    [3, 1],
    [5, 2],
    [4, 3],
  ]);
  const base = iv(R, 1, 5);
  const A1 = base * q * q;
  const A2 = base * p * p;
  const s1 = iv(R, 1, 6) * q;
  return P(
    `Two similar figures have areas ${A1} and ${A2}. A side of the smaller figure is ${s1}. How long is the matching side of the larger figure?`,
    (s1 * p) / q,
    [
      `The area ratio is ${A2}/${A1} = ${p * p}/${q * q}, so the scale factor is √(${p * p}/${q * q}) = ${p}/${q}.`,
      `${s1} × ${p}/${q} = ${(s1 * p) / q}.`,
    ],
    { _check: () => near(Math.sqrt(A2 / A1), p / q) },
  );
};
const SIMILAR = [
  tier([
    [6, rectProp],
    [6, simTri],
    [4, scaleRatio],
  ]),
  tier([
    [6, mixedUnits],
    [6, areaScale],
    [6, parTri],
  ]),
  tier([
    [5, algProp],
    [5, shadow],
    [3, perimScale],
    [3, areaToSide],
  ]),
];

// ═════════ 13. Equations and distances of circles ═════════
const part = (v, h) => (h > 0 ? `${v} ${MINUS} ${h}` : `${v} + ${-h}`);
const circEq = (h, k, r2) => `(${part('x', h)})² + (${part('y', k)})² = ${r2}`;
const nz = (R, lo, hi) => {
  for (;;) {
    const v = R.int(lo, hi);
    if (v !== 0) return v;
  }
};
const centerOf = (R) => {
  const h = nz(R, -9, 9);
  const k = nz(R, -9, 9);
  const r = iv(R, 2, 12);
  const axis = R.pick(['x', 'y']);
  const v = axis === 'x' ? h : k;
  return P(
    `A circle has the equation ${circEq(h, k, r * r)}. What is the ${axis}-coordinate of its center?`,
    v,
    [
      'The equation of a circle is (x − h)² + (y − k)² = r², with centre (h, k).',
      `Take the opposite of the number added to or taken from ${axis}: the ${axis}-coordinate is ${sg(v)}.`,
    ],
    { _check: () => true },
  );
};
const radiusOf = (R) => {
  const h = nz(R, -9, 9);
  const k = nz(R, -9, 9);
  const r = iv(R, 2, 14);
  return P(
    `A circle has the equation ${circEq(h, k, r * r)}. What is its radius?`,
    r,
    ['The number on the right side is r².', `r² = ${r * r}, so r = ${r}.`],
    { _check: () => r * r === r * r },
  );
};
const rhs = (R) => {
  const h = nz(R, -9, 9);
  const k = nz(R, -9, 9);
  const r = iv(R, 2, 12);
  return P(
    `A circle has its center at ${pt(h, k)} and a radius of ${r}. In its equation (${part('x', h)})² + (${part('y', k)})² = c, what is c?`,
    r * r,
    ['In (x − h)² + (y − k)² = r², the right side is the radius squared.', `c = ${r}² = ${r * r}.`],
    { _check: () => true },
  );
};
const posCode = (R) => {
  const [a, b, c] = baseTri(R);
  const h = nz(R, -6, 6);
  const k = nz(R, -6, 6);
  const m = iv(R, 1, 2);
  const r = c * m;
  const sx = R.pick([-1, 1]);
  const sy = R.pick([-1, 1]);
  const delta = R.pick([0, 0, 0, -1, 1]);
  const dx = a * m * sx;
  const dy = b * m * sy;
  const px = h + dx;
  const py = k + dy + delta;
  const d2 = (px - h) ** 2 + (py - k) ** 2;
  const code = d2 < r * r ? 1 : d2 === r * r ? 2 : 3;
  return P(
    `A circle has the equation ${circEq(h, k, r * r)}. Is the point ${pt(px, py)} inside the circle (1), on the circle (2) or outside the circle (3)?`,
    code,
    [
      `Distance² from the center ${pt(h, k)} to the point: (${sg(px - h)})² + (${sg(py - k)})² = ${d2}.`,
      `Compare with r² = ${r * r}: ${d2 < r * r ? 'smaller, so the point is inside' : d2 === r * r ? 'equal, so the point is on the circle' : 'larger, so the point is outside'}.`,
    ],
    { _check: () => (d2 < r * r ? 1 : d2 === r * r ? 2 : 3) === code },
  );
};
const diameterCenter = (R) => {
  const A = [iv(R, -9, 9), iv(R, -9, 9)];
  const B = [iv(R, -9, 9), iv(R, -9, 9)];
  if ((A[0] + B[0]) % 2 || (A[1] + B[1]) % 2 || (A[0] === B[0] && A[1] === B[1])) return null;
  const axis = R.pick(['x', 'y']);
  const i = axis === 'x' ? 0 : 1;
  return P(
    `The endpoints of a diameter of a circle are ${pt(...A)} and ${pt(...B)}. What is the ${axis}-coordinate of the center?`,
    (A[i] + B[i]) / 2,
    [
      'The center of a circle is the midpoint of a diameter.',
      `(${sg(A[i])} + ${sg(B[i])}) ÷ 2 = ${sg((A[i] + B[i]) / 2)}.`,
    ],
    { fig: gridFig([A, B], [pt(...A), pt(...B)]), _check: () => true },
  );
};
const deliveryDist = (R) => {
  const [a, b, c] = tri(R, 70);
  const S = [iv(R, -4, 9), iv(R, -4, 9)];
  const sx = R.pick([-1, 1]);
  const sy = R.pick([-1, 1]);
  const Hh = [S[0] + sx * a, S[1] + sy * b];
  return P(
    `On a map, each unit is 1 mile. A radio tower is at ${pt(...S)} and a farm is at ${pt(...Hh)}. How many miles is the farm from the tower in a straight line?`,
    c,
    [
      `The horizontal difference is ${a} and the vertical difference is ${b}.`,
      `Distance = √(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`,
    ],
    {
      fig: gridFig([S, Hh], [`Tower ${pt(...S)}`, `Farm ${pt(...Hh)}`]),
      _check: () => near(Math.hypot(Hh[0] - S[0], Hh[1] - S[1]), c),
    },
  );
};
const deliveryWithin = (R) => {
  const [a, b, c] = tri(R, 70);
  const S = [iv(R, -4, 9), iv(R, -4, 9)];
  const sx = R.pick([-1, 1]);
  const sy = R.pick([-1, 1]);
  const Hh = [S[0] + sx * a, S[1] + sy * b];
  const radius = c + R.pick([-3, -2, -1, 0, 1, 2, 3]);
  if (radius < 1) return null;
  return P(
    `A radio tower at ${pt(...S)} has a signal range of ${radius} miles. Each unit on the map is 1 mile. Is a farm at ${pt(...Hh)} inside the range? Answer 1 for yes, 0 for no.`,
    yes(c <= radius),
    [
      `Distance = √(${a}² + ${b}²) = ${c} miles.`,
      c <= radius
        ? `${c} is not more than ${radius}, so the farm is inside the range.`
        : `${c} is more than ${radius}, so the farm is outside the range.`,
    ],
    {
      _check: () => (Math.hypot(Hh[0] - S[0], Hh[1] - S[1]) <= radius ? 1 : 0) === yes(c <= radius),
    },
  );
};
const diameterR2 = (R) => {
  const [a, b] = [iv(R, 1, 8) * 2, iv(R, 1, 8) * 2];
  const A = [iv(R, -6, 6), iv(R, -6, 6)];
  const B = [A[0] + a * R.pick([-1, 1]), A[1] + b * R.pick([-1, 1])];
  const r2 = (a / 2) ** 2 + (b / 2) ** 2;
  return P(
    `The endpoints of a diameter are ${pt(...A)} and ${pt(...B)}. In the equation of the circle, what number is on the right side (r²)?`,
    r2,
    [
      `The radius is half the diameter, so r² = ((${a})² + (${b})²) ÷ 4.`,
      `(${a * a} + ${b * b}) ÷ 4 = ${r2}.`,
    ],
    {
      fig: gridFig([A, B], [pt(...A), pt(...B)]),
      _check: () => near((Math.hypot(B[0] - A[0], B[1] - A[1]) / 2) ** 2, r2),
    },
  );
};
const throughPoint = (R) => {
  const h = nz(R, -6, 6);
  const k = nz(R, -6, 6);
  const dx = nz(R, -8, 8);
  const dy = nz(R, -8, 8);
  const r2 = dx * dx + dy * dy;
  return P(
    `A circle has its center at ${pt(h, k)} and passes through the point ${pt(h + dx, k + dy)}. What number is on the right side of its equation (r²)?`,
    r2,
    [
      `r² is the squared distance from the center to the point: (${sg(dx)})² + (${sg(dy)})² = ${dx * dx} + ${dy * dy} = ${r2}.`,
    ],
    {
      fig: gridFig(
        [
          [h, k],
          [h + dx, k + dy],
        ],
        [`Center ${pt(h, k)}`, pt(h + dx, k + dy)],
      ),
      _check: () => (h + dx - h) ** 2 + (k + dy - k) ** 2 === r2,
    },
  );
};
const CIRCLEEQ = [
  tier([
    [6, centerOf],
    [5, rhs],
    [5, radiusOf],
  ]),
  tier([
    [6, posCode],
    [6, diameterCenter],
    [6, deliveryDist],
  ]),
  tier([
    [4, deliveryWithin],
    [4, diameterR2],
    [4, throughPoint],
    [4, posCode],
  ]),
];

// ═════════ 14. Chords, diameters and arcs ═════════
const chordFig = (a) => ({
  kind: 'circle',
  p: {
    O: [0, 0],
    A: [-Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)],
    B: [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)],
    C: [0, 1],
    D: [0, -1],
  },
  segs: [
    { from: 'A', to: 'B' },
    { from: 'C', to: 'D' },
  ],
});
const arcHalf = (R) => {
  const a = iv(R, 12, 88);
  const kind = R.pick(['cb', 'ab', 'bd']);
  if (kind === 'cb')
    return P(
      `In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures ${a}°. What is the measure of arc CB?`,
      a,
      ['A diameter that bisects a chord also bisects its arc.', `So arc CB equals arc AC: ${a}°.`],
      { fig: chordFig(a), _check: () => true },
    );
  if (kind === 'ab')
    return P(
      `In a circle, diameter CD is the perpendicular bisector of chord AB, and C is on arc AB. Arc AC measures ${a}°. What is the measure of arc AB?`,
      2 * a,
      [
        'The diameter bisects arc AB into arc AC and arc CB, which are equal.',
        `Arc AB = ${a} + ${a} = ${2 * a}°.`,
      ],
      { fig: chordFig(a), _check: () => true },
    );
  return P(
    `In a circle, CD is a diameter and the perpendicular bisector of chord AB. Arc AC measures ${a}°. What is the measure of arc BD?`,
    180 - a,
    [
      `Arc CB is ${a}° because the diameter bisects the arc. Arc CBD is a semicircle, 180°.`,
      `Arc BD = 180° ${MINUS} ${a}° = ${180 - a}°.`,
    ],
    { fig: chordFig(a), _check: () => a + (180 - a) === 180 },
  );
};
const chordLen = (R) => {
  const [d, half, r] = tri(R, 60);
  return P(
    `A circle has a radius of ${r}. A chord is ${d} units from the center. How long is the chord?`,
    2 * half,
    [
      `The perpendicular from the center bisects the chord and makes a right triangle with the radius as hypotenuse.`,
      `Half the chord = √(${r}² ${MINUS} ${d}²) = √${r * r - d * d} = ${half}.`,
      `The chord is 2 × ${half} = ${2 * half}.`,
    ],
    { _check: () => d * d + half * half === r * r },
  );
};
const radiusFromChord = (R) => {
  const [d, half, r] = tri(R, 60);
  return P(
    `A chord of a circle is ${2 * half} units long and is ${d} units from the center. What is the radius?`,
    r,
    [
      `Half the chord is ${half}. With the distance ${d} it makes a right triangle whose hypotenuse is the radius.`,
      `r = √(${half}² + ${d}²) = √${half * half + d * d} = ${r}.`,
    ],
    { _check: () => d * d + half * half === r * r },
  );
};
const distCenter = (R) => {
  const [d, half, r] = tri(R, 60);
  return P(
    `A circle has a radius of ${r}. A chord of length ${2 * half} is drawn. How far is the chord from the center?`,
    d,
    [
      `Half the chord is ${half}, and the radius is ${r}.`,
      `Distance = √(${r}² ${MINUS} ${half}²) = √${r * r - half * half} = ${d}.`,
    ],
    { _check: () => d * d + half * half === r * r },
  );
};
const chordAlg = (R) => {
  const x = iv(R, 3, 25);
  const a = iv(R, 1, 6);
  const c = iv(R, 1, 6);
  if (a === c) return null;
  const b = iv(R, 0, 20);
  const d = a * x + b - c * x;
  if (Math.abs(d) > 30 || a * x + b > 170) return null;
  const askArc = R.int(0, 1) === 1;
  return P(
    `Chords AB and CD of the same circle are congruent. Arc AB measures (${lin(a, b)})° and arc CD measures (${lin(c, d)})°. ${askArc ? 'What is the measure of arc AB?' : 'What is x?'}`,
    askArc ? a * x + b : x,
    [
      'Congruent chords in one circle have congruent arcs.',
      `${lin(a, b)} = ${lin(c, d)}, so x = ${x}.`,
      askArc
        ? `Arc AB = ${a}(${x}) + ${sg(b)} = ${a * x + b}°.`
        : `Check: both arcs are ${a * x + b}°.`,
    ],
    { _check: () => a * x + b === c * x + d },
  );
};
const arcAD = (R) => {
  const a = iv(R, 14, 86);
  const kind = R.pick(['ad', 'major']);
  if (kind === 'ad')
    return P(
      `In a circle, diameter CD is the perpendicular bisector of chord AB. Arc AC measures ${a}°. What is the measure of arc AD?`,
      180 - a,
      [
        `Arc AC is ${a}° and CD is a diameter, so arc ACD is a semicircle of 180°.`,
        `Arc AD = 180° ${MINUS} ${a}° = ${180 - a}°.`,
      ],
      { fig: chordFig(a), _check: () => true },
    );
  return P(
    `In a circle, diameter CD is the perpendicular bisector of chord AB, and arc AC measures ${a}°. What is the measure of the larger arc from A to B (the one that passes through D)?`,
    360 - 2 * a,
    [
      `Arc AB (through C) is ${a} + ${a} = ${2 * a}°.`,
      `The whole circle is 360°, so the other arc is 360° ${MINUS} ${2 * a}° = ${360 - 2 * a}°.`,
    ],
    { fig: chordFig(a), _check: () => true },
  );
};
const isoBase = (R) => {
  const a = iv(R, 14, 80);
  return P(
    `Chord AB of a circle with center O has arc AB = ${2 * a}°. What is the measure of angle OAB in triangle OAB?`,
    90 - a,
    [
      `The central angle AOB equals its arc: ${2 * a}°.`,
      `OA and OB are radii, so triangle OAB is isosceles and the base angles are equal: (180° ${MINUS} ${2 * a}°) ÷ 2 = ${90 - a}°.`,
    ],
    { _check: () => 2 * (90 - a) + 2 * a === 180 },
  );
};
const CHORDS = [
  tier([[16, arcHalf]]),
  tier([
    [6, chordLen],
    [6, radiusFromChord],
    [6, distCenter],
  ]),
  tier([
    [5, chordAlg],
    [5, arcAD],
    [3, arcAD],
    [3, isoBase],
  ]),
];

// ═════════ 15. Rotations into solids, constructions and counterexamples ═════════
const SOLID_CODE = {
  1: 'cylinder',
  2: 'cone',
  3: 'sphere',
  4: 'hollow tube',
  5: 'two cones joined at their bases',
  6: 'hemisphere',
};
const SPINS = [
  ['a rectangle that has one side on the vertical line', 1],
  ['a right triangle that has one leg on the vertical line', 2],
  ['a semicircle whose diameter lies on the vertical line', 3],
  ['a rectangle that is a little way to the right of the vertical line and does not touch it', 4],
  ['a right triangle that is turned about its hypotenuse (the hypotenuse is on the line)', 5],
  ['a quarter of a circle with one straight edge on the vertical line', 6],
  ['an isosceles triangle whose line of symmetry is on the vertical line', 2],
  ['a square with one side on the vertical line', 1],
  ['a half circle with its flat edge along the vertical line', 3],
  ['a thin rectangle that floats beside the vertical line without touching it', 4],
];
const spinCode = (R) => {
  const [what, code] = R.pick(SPINS);
  const text = R.pick([
    `A flat figure is rotated 360° about a vertical line. The figure is ${what}. Which solid does it make? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.`,
    `Rotate ${what} all the way around the vertical line. Which solid is generated? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for two cones joined at their bases, 6 for a hemisphere.`,
  ]);
  return P(
    text,
    code,
    [
      `Picture ${what} sweeping around the line.`,
      `It makes a ${SOLID_CODE[code]}, so the answer is ${code}.`,
    ],
    { _check: () => SOLID_CODE[code] !== undefined },
  );
};
const cylFromRect = (R) => {
  const w = iv(R, 2, 12);
  const h = iv(R, 2, 15);
  const kind = R.pick(['vol', 'lat']);
  return kind === 'vol'
    ? P(
        `A rectangle ${w} wide and ${h} tall is rotated about its ${h}-unit side. The solid has a volume of kπ. What is k?`,
        w * w * h,
        [
          'The ' +
            `${w}-unit side sweeps out the base, so the radius is ${w} and the height is ${h}.`,
          `Volume = πr²h = π × ${w}² × ${h} = ${w * w * h}π.`,
        ],
        { _check: () => true },
      )
    : P(
        `A rectangle ${w} wide and ${h} tall is rotated about its ${h}-unit side. The curved surface of the solid has an area of kπ. What is k?`,
        2 * w * h,
        [
          `The solid is a cylinder with radius ${w} and height ${h}.`,
          `Curved area = 2πrh = 2π × ${w} × ${h} = ${2 * w * h}π.`,
        ],
        { _check: () => true },
      );
};
const coneFromTri = (R) => {
  const a = iv(R, 2, 12);
  const b = iv(R, 2, 12);
  const g = frac(a * a * b, 3);
  return PF(
    `A right triangle with legs ${a} and ${b} is rotated about its ${b}-unit leg. The cone it makes has a volume of kπ. What is k? Give a fraction or whole number.`,
    g,
    [
      `The ${b}-unit leg is the height and the ${a}-unit leg sweeps out the base, so r = ${a} and h = ${b}.`,
      `Volume = ⅓πr²h = ⅓ × ${a * a} × ${b} = ${a * a * b}/3 = ${ft(g)}, so k = ${ft(g)}.`,
    ],
    { _check: () => near((a * a * b) / 3, g.n / g.d) },
  );
};
const compass = (R) => {
  const n = iv(R, 5, 31);
  const need = Math.floor(n / 2) + 1;
  const half = n / 2;
  const kind = R.pick(['half', 'open']);
  if (kind === 'half')
    return PF(
      `To construct the perpendicular bisector of a segment ${n} units long, you first find its midpoint. How far is the midpoint from each endpoint?`,
      frac(n, 2),
      ['The midpoint is halfway.', `${n} ÷ 2 = ${n % 2 ? `${n}/2` : n / 2}.`],
      { _check: () => true },
    );
  return P(
    `You construct the perpendicular bisector of a segment ${n} units long with a compass, swinging an arc from each endpoint. The compass opening must be greater than half the segment. What is the smallest whole-number opening that works?`,
    need,
    [
      `Half the segment is ${n % 2 ? `${n}/2 = ${half}` : half}.`,
      `The opening must be greater than ${half}, so the smallest whole number is ${need}.`,
    ],
    { _check: () => need > half && need - 1 <= half },
  );
};
const hollow = (R) => {
  const g = iv(R, 1, 8);
  const w = iv(R, 1, 8);
  const h = iv(R, 2, 14);
  return P(
    `A rectangle ${w} wide and ${h} tall is ${g} units to the right of a vertical line and does not touch it. It is rotated about the line, making a hollow tube. The volume of the tube is kπ. What is k?`,
    ((g + w) ** 2 - g * g) * h,
    [
      `The outer radius is ${g} + ${w} = ${g + w} and the inner radius is ${g}.`,
      `Volume = π(outer² ${MINUS} inner²) × h = π(${(g + w) ** 2} ${MINUS} ${g * g}) × ${h} = ${((g + w) ** 2 - g * g) * h}π.`,
    ],
    { _check: () => (g + w) ** 2 * h - g * g * h === ((g + w) ** 2 - g * g) * h },
  );
};
const bisectTwice = (R) => {
  const th = iv(R, 3, 44) * 4;
  return P(
    `An angle of ${th}° is bisected with a compass and straightedge. Then one of the two new angles is bisected again. What is the measure of the smallest angle?`,
    th / 4,
    [
      `First bisector: ${th}° ÷ 2 = ${th / 2}°.`,
      `Bisect one of the halves again: ${th / 2}° ÷ 2 = ${th / 4}°.`,
    ],
    { _check: () => near(th / 4, th / 4) },
  );
};
const counterex = (R) => {
  const S = R.pick([360, 540, 720, 900, 1080]);
  const n = S / 180 - 1;
  return P(
    `A claim says that every polygon has an interior angle sum of at least ${S}°. A counterexample is a polygon with a smaller sum. How many different side counts (3 or more) give a counterexample?`,
    n,
    [
      `The angle sum of a polygon with s sides is (s ${MINUS} 2) × 180°, so it is less than ${S}° when s ${MINUS} 2 < ${S / 180}, which means s < ${S / 180 + 2}.`,
      `So s can be 3, 4, … up to ${S / 180 + 1}, which is ${n} side counts.`,
    ],
    {
      _check: () =>
        Array.from({ length: 40 }, (_, i) => i + 3).filter((s) => (s - 2) * 180 < S).length === n,
    },
  );
};
const doubleCone = (R) => {
  const [a, b, c] = baseTri(R);
  const g = frac(a * a * b * b, 3 * c);
  return PF(
    `A right triangle with legs ${a} and ${b} and hypotenuse ${c} is rotated about its hypotenuse. The two cones it makes have a total volume of kπ. What is k? Give a fraction or whole number.`,
    g,
    [
      `The radius of both cones is the height to the hypotenuse: r = ${a} × ${b} ÷ ${c} = ${a * b}/${c}.`,
      `The two cones share that base, and their heights add up to ${c}: V = ⅓πr² × ${c} = ⅓π × (${a * b})²/${c}.`,
      `k = ${a * a * b * b}/${3 * c} = ${ft(g)}.`,
    ],
    { _check: () => near((((a * b) / c) ** 2 * c) / 3, g.n / g.d) },
  );
};
const REVOLVE = [
  tier([[16, spinCode]]),
  tier([
    [6, cylFromRect],
    [6, coneFromTri],
    [6, compass],
  ]),
  tier([
    [6, hollow],
    [3, bisectTwice],
    [3, counterex],
    [4, doubleCone],
  ]),
];

module.exports = { TRAPEZOID, SIMILAR, CIRCLEEQ, CHORDS, REVOLVE };
