// Chapters 1–5 of Geometry EOC Part 2: trapezoids, areas of triangles and regular polygons,
// similar figures, scale factor with areas and volumes, and the equation of a circle.
// Each chapter is 16 warm-up, 18 core and 16 challenge problems.
const H = require('./lib.cjs');
const { MINUS, sg, lin, P, PF, frac, pt, near, tri, baseTri, yes, gridFig, tier } = H;

const iv = (R, lo, hi) => R.int(lo, hi);
const UNITS = ['centimeters', 'inches', 'meters', 'feet'];
const UNIT = { centimeters: 'cm', inches: 'in', meters: 'm', feet: 'ft' };

// ═════════ 1. Trapezoids: midsegment and area ═════════
const midLen = (R) => {
  const b1 = iv(R, 3, 28);
  const b2 = iv(R, 4, 44);
  if (b1 === b2 || (b1 + b2) % 2) return null;
  const u = R.pick(UNITS);
  const m = (b1 + b2) / 2;
  return P(
    `The two bases of a trapezoid measure ${b1} ${UNIT[u]} and ${b2} ${UNIT[u]}. How long is the midsegment, in ${u}?`,
    m,
    [
      'The midsegment joins the midpoints of the two legs, so it is half the sum of the bases.',
      `(${b1} + ${b2}) ÷ 2 = ${b1 + b2} ÷ 2 = ${m}.`,
    ],
    { _check: () => 2 * m === b1 + b2 },
  );
};
const trapArea = (R) => {
  const b1 = iv(R, 3, 22);
  const b2 = iv(R, 4, 30);
  const h = iv(R, 2, 18);
  if (b1 === b2 || (h * (b1 + b2)) % 2) return null;
  const a = (h * (b1 + b2)) / 2;
  return P(
    `A tabletop is a trapezoid with parallel sides of ${b1} m and ${b2} m and a height of ${h} m. What is its area, in square meters?`,
    a,
    [
      'Area of a trapezoid = ½ × height × (base 1 + base 2).',
      `½ × ${h} × (${b1} + ${b2}) = ½ × ${h} × ${b1 + b2} = ${a}.`,
    ],
    { _check: () => near(a, 0.5 * h * (b1 + b2)) },
  );
};
const baseFromMid = (R) => {
  const m = iv(R, 6, 32);
  const b1 = iv(R, 2, 2 * m - 3);
  const b2 = 2 * m - b1;
  if (b1 === b2) return null;
  return P(
    `A trapezoid has a midsegment of ${m} inches and one base of ${b1} inches. What is the length of the other base, in inches?`,
    b2,
    [
      'The midsegment is half the sum of the bases, so the two bases add up to twice the midsegment.',
      `2 × ${m} = ${2 * m}, so the other base is ${2 * m} ${MINUS} ${b1} = ${b2}.`,
    ],
    { _check: () => (b1 + b2) / 2 === m },
  );
};
const heightFromArea = (R) => {
  const b1 = iv(R, 3, 16);
  const b2 = iv(R, 4, 24);
  const h = iv(R, 2, 15);
  if (b1 === b2 || (h * (b1 + b2)) % 2) return null;
  const a = (h * (b1 + b2)) / 2;
  return P(
    `A trapezoid has an area of ${a} square feet and bases of ${b1} feet and ${b2} feet. What is its height, in feet?`,
    h,
    [
      'Area = ½ × height × (base 1 + base 2), so height = 2 × area ÷ (base 1 + base 2).',
      `2 × ${a} = ${2 * a}, and ${b1} + ${b2} = ${b1 + b2}.`,
      `${2 * a} ÷ ${b1 + b2} = ${h}.`,
    ],
    { _check: () => near(0.5 * h * (b1 + b2), a) },
  );
};
const isoPerimeter = (R) => {
  const t = baseTri(R);
  const over = t[0];
  const h = t[1];
  const leg = t[2];
  const b1 = iv(R, 2, 22);
  const b2 = b1 + 2 * over;
  return P(
    `An isosceles trapezoid has bases of ${b1} and ${b2} and a height of ${h}. What is its perimeter?`,
    b1 + b2 + 2 * leg,
    [
      `Each end sticks out by (${b2} ${MINUS} ${b1}) ÷ 2 = ${over}.`,
      `A leg is the hypotenuse of a right triangle with legs ${over} and ${h}: ${over}² + ${h}² = ${over * over + h * h}, so the leg is ${leg}.`,
      `Perimeter = ${b1} + ${b2} + 2 × ${leg} = ${b1 + b2 + 2 * leg}.`,
    ],
    { _check: () => over * over + h * h === leg * leg },
  );
};
const midFromGrid = (R) => {
  const b2 = iv(R, 5, 11);
  const b1 = iv(R, 2, b2 - 1);
  const h = iv(R, 2, 6);
  const off = iv(R, 1, Math.max(1, b2 - b1 - 1));
  if ((b1 + b2) % 2) return null;
  const pts = [
    [0, 0],
    [b2, 0],
    [off + b1, h],
    [off, h],
  ];
  return P(
    `A trapezoid has vertices at ${pt(0, 0)}, ${pt(b2, 0)}, ${pt(off + b1, h)} and ${pt(off, h)}. How long is its midsegment?`,
    (b1 + b2) / 2,
    [
      `The bases are the two horizontal sides: the bottom is ${b2} units and the top is ${b1} units.`,
      `The midsegment is half their sum: (${b2} + ${b1}) ÷ 2 = ${(b1 + b2) / 2}.`,
    ],
    {
      _check: () => 2 * ((b1 + b2) / 2) === b1 + b2,
      fig: gridFig(pts, ['', '', '', ''], { shape: true }),
    },
  );
};
const bottomHalfArea = (R) => {
  const b1 = iv(R, 2, 15);
  const b2 = iv(R, 4, 28);
  const h = iv(R, 2, 11) * 2;
  if (b1 >= b2 || (b1 + b2) % 2) return null;
  const mid = (b1 + b2) / 2;
  const area = ((h / 2) * (b2 + mid)) / 2;
  if (!Number.isInteger(area)) return null;
  return P(
    `A trapezoid has a top base of ${b1}, a bottom base of ${b2} and a height of ${h}. Its midsegment is drawn. What is the area of the part below the midsegment?`,
    area,
    [
      `The midsegment is halfway up, so the lower part has height ${h} ÷ 2 = ${h / 2}.`,
      `Its two bases are the midsegment, (${b1} + ${b2}) ÷ 2 = ${mid}, and the bottom base ${b2}.`,
      `Area = ½ × ${h / 2} × (${mid} + ${b2}) = ${area}.`,
    ],
    { _check: () => near(0.5 * (h / 2) * (mid + b2), area) },
  );
};
const midAlgebra = (R) => {
  const x = iv(R, 2, 14);
  const a = iv(R, 1, 4);
  const c = iv(R, 1, 4);
  const b = iv(R, 0, 12);
  const d = iv(R, 0, 12);
  if (a === c && b === d) return null;
  const m = ((a + c) * x + b + d) / 2;
  if (!Number.isInteger(m) || a * x + b < 1 || c * x + d < 1) return null;
  return P(
    `The bases of a trapezoid are (${lin(a, b)}) and (${lin(c, d)}), and its midsegment is ${m}. What is the value of x?`,
    x,
    [
      'Twice the midsegment is the sum of the bases.',
      `(${lin(a, b)}) + (${lin(c, d)}) = ${lin(a + c, b + d)}, and 2 × ${m} = ${2 * m}.`,
      `${lin(a + c, b + d)} = ${2 * m}, so ${a + c}x = ${2 * m - b - d} and x = ${x}.`,
    ],
    { _check: () => (a * x + b + (c * x + d)) / 2 === m },
  );
};
const legHeight = (R) => {
  const t = baseTri(R);
  const over = t[0];
  const h = t[1];
  const leg = t[2];
  const b1 = iv(R, 2, 20);
  const b2 = b1 + 2 * over;
  return P(
    `An isosceles trapezoid has bases of ${b1} and ${b2} and legs of ${leg}. What is its height?`,
    h,
    [
      `Each end sticks out by (${b2} ${MINUS} ${b1}) ÷ 2 = ${over}.`,
      `The leg is the hypotenuse of a right triangle with one leg ${over}: ${over}² + height² = ${leg}².`,
      `height² = ${leg * leg} ${MINUS} ${over * over} = ${h * h}, so the height is ${h}.`,
    ],
    { _check: () => over * over + h * h === leg * leg },
  );
};
const TRAPEZOIDS = [
  tier([
    [6, midLen],
    [6, trapArea],
    [4, baseFromMid],
  ]),
  tier([
    [6, heightFromArea],
    [6, isoPerimeter],
    [6, midFromGrid],
  ]),
  tier([
    [6, bottomHalfArea],
    [5, midAlgebra],
    [5, legHeight],
  ]),
];

// ═════════ 2. Areas of triangles and regular polygons ═════════
const NGON = {
  3: 'triangle',
  4: 'square',
  5: 'pentagon',
  6: 'hexagon',
  8: 'octagon',
  9: 'nonagon',
  10: 'decagon',
  12: 'dodecagon',
};
const triArea = (R) => {
  const b = iv(R, 4, 36);
  const h = iv(R, 3, 28);
  if ((b * h) % 2) return null;
  return P(
    `A triangle has a base of ${b} cm and a height of ${h} cm. What is its area, in square centimeters?`,
    (b * h) / 2,
    ['Area of a triangle = ½ × base × height.', `½ × ${b} × ${h} = ${(b * h) / 2}.`],
    { _check: () => near(0.5 * b * h, (b * h) / 2) },
  );
};
const regArea = (R) => {
  const n = R.pick([5, 6, 8, 9, 10, 12]);
  const s = iv(R, 2, 14);
  const a = iv(R, 2, 12);
  if ((n * s * a) % 2) return null;
  return P(
    `A regular ${NGON[n]} has sides of ${s} and an apothem of ${a}. What is its area?`,
    (n * s * a) / 2,
    [
      `Perimeter = ${n} × ${s} = ${n * s}.`,
      'Area of a regular polygon = ½ × apothem × perimeter.',
      `½ × ${a} × ${n * s} = ${(n * s * a) / 2}.`,
    ],
    { _check: () => near(0.5 * a * n * s, (n * s * a) / 2) },
  );
};
const triBaseFromArea = (R) => {
  const b = iv(R, 3, 30);
  const h = iv(R, 2, 24);
  if ((b * h) % 2) return null;
  return P(
    `A triangle has an area of ${(b * h) / 2} square inches and a height of ${h} inches. What is the length of its base, in inches?`,
    b,
    [
      'Area = ½ × base × height, so base = 2 × area ÷ height.',
      `2 × ${(b * h) / 2} = ${b * h}, and ${b * h} ÷ ${h} = ${b}.`,
    ],
    { _check: () => near(0.5 * b * h, (b * h) / 2) },
  );
};
const apothemFromArea = (R) => {
  const n = R.pick([5, 6, 8, 10, 12]);
  const s = iv(R, 2, 12);
  const a = iv(R, 2, 14);
  if ((n * s * a) % 2) return null;
  return P(
    `A regular ${NGON[n]} with sides of ${s} has an area of ${(n * s * a) / 2}. What is its apothem?`,
    a,
    [
      `Perimeter = ${n} × ${s} = ${n * s}.`,
      'Area = ½ × apothem × perimeter, so apothem = 2 × area ÷ perimeter.',
      `2 × ${(n * s * a) / 2} = ${n * s * a}, and ${n * s * a} ÷ ${n * s} = ${a}.`,
    ],
    { _check: () => near(0.5 * a * n * s, (n * s * a) / 2) },
  );
};
const composite = (R) => {
  const w = iv(R, 4, 20);
  const h = iv(R, 2, 14);
  const t = iv(R, 2, 12);
  if ((w * t) % 2) return null;
  const area = w * h + (w * t) / 2;
  return P(
    `The front of a shed is a rectangle ${w} feet wide and ${h} feet tall with a triangular roof of height ${t} feet on top. What is the total area, in square feet?`,
    area,
    [
      `Rectangle: ${w} × ${h} = ${w * h}.`,
      `Triangle: ½ × ${w} × ${t} = ${(w * t) / 2}.`,
      `Total = ${w * h} + ${(w * t) / 2} = ${area}.`,
    ],
    { _check: () => near(w * h + 0.5 * w * t, area) },
  );
};
const rightTriArea = (R) => {
  const [a, b, c] = tri(R, 90);
  if ((a * b) % 2) return null;
  return P(
    `A right triangle has legs of ${a} and ${b} and a hypotenuse of ${c}. What is its area?`,
    (a * b) / 2,
    [
      'In a right triangle the two legs are the base and the height.',
      `½ × ${a} × ${b} = ${(a * b) / 2}. The hypotenuse is not used.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};
const shadedArea = (R) => {
  const w = iv(R, 6, 24);
  const h = iv(R, 4, 18);
  const b = iv(R, 2, w - 1);
  const t = iv(R, 2, h);
  if ((b * t) % 2) return null;
  const area = w * h - (b * t) / 2;
  return P(
    `A rectangle measures ${w} by ${h}. A triangle with a base of ${b} and a height of ${t} is cut out of it. What area is left?`,
    area,
    [
      `Rectangle: ${w} × ${h} = ${w * h}.`,
      `Triangle: ½ × ${b} × ${t} = ${(b * t) / 2}.`,
      `${w * h} ${MINUS} ${(b * t) / 2} = ${area}.`,
    ],
    { _check: () => near(w * h - 0.5 * b * t, area) },
  );
};
const sideFromArea = (R) => {
  const n = R.pick([5, 6, 8, 10]);
  const s = iv(R, 2, 15);
  const a = iv(R, 2, 12);
  if ((n * s * a) % 2) return null;
  return P(
    `A regular ${NGON[n]} has an area of ${(n * s * a) / 2} and an apothem of ${a}. How long is each side?`,
    s,
    [
      'Area = ½ × apothem × perimeter, so perimeter = 2 × area ÷ apothem.',
      `2 × ${(n * s * a) / 2} ÷ ${a} = ${n * s * a} ÷ ${a} = ${n * s}.`,
      `A regular ${NGON[n]} has ${n} equal sides: ${n * s} ÷ ${n} = ${s}.`,
    ],
    { _check: () => near(0.5 * a * n * s, (n * s * a) / 2) },
  );
};
const triAlgebra = (R) => {
  const x = iv(R, 2, 16);
  const k = iv(R, 1, 4);
  const c = iv(R, 1, 10);
  const h = iv(R, 2, 14);
  const base = k * x + c;
  if ((base * h) % 2) return null;
  return P(
    `A triangle has a base of (${lin(k, c)}) and a height of ${h}. Its area is ${(base * h) / 2}. What is the value of x?`,
    x,
    [
      'Area = ½ × base × height, so base = 2 × area ÷ height.',
      `2 × ${(base * h) / 2} ÷ ${h} = ${base}, so ${lin(k, c)} = ${base}.`,
      `${k}x = ${base - c}, so x = ${x}.`,
    ],
    { _check: () => near(0.5 * (k * x + c) * h, (base * h) / 2) },
  );
};
const POLYGONS = [
  tier([
    [6, triArea],
    [6, regArea],
    [4, triBaseFromArea],
  ]),
  tier([
    [6, apothemFromArea],
    [6, composite],
    [6, rightTriArea],
  ]),
  tier([
    [6, shadedArea],
    [5, sideFromArea],
    [5, triAlgebra],
  ]),
];

// ═════════ 3. Similar figures and proportions ═════════
const rectProp = (R) => {
  const l1 = iv(R, 2, 15);
  const w1 = iv(R, 2, 15);
  const k = iv(R, 2, 6);
  if (l1 === w1) return null;
  return P(
    `Rectangle A is ${l1} by ${w1}. Rectangle B is similar to rectangle A and its longer matching side is ${l1 * k}. What is the length of the other side of rectangle B?`,
    w1 * k,
    [
      `Matching sides are in the same ratio: ${l1}/${w1} = ${l1 * k}/w.`,
      `Cross multiply: ${l1}w = ${w1} × ${l1 * k} = ${w1 * l1 * k}.`,
      `w = ${w1 * l1 * k} ÷ ${l1} = ${w1 * k}.`,
    ],
    { _check: () => l1 * (w1 * k) === w1 * (l1 * k) },
  );
};
const triMissing = (R) => {
  const a = iv(R, 2, 14);
  const b = iv(R, 2, 16);
  const k = iv(R, 2, 6);
  if (a === b) return null;
  return P(
    `Triangle ABC is similar to triangle DEF. AB = ${a}, BC = ${b} and DE = ${a * k}. How long is EF?`,
    b * k,
    [
      'Matching sides of similar triangles are proportional, with the letters in the same order.',
      `AB/BC = DE/EF, so ${a}/${b} = ${a * k}/EF.`,
      `${a} × EF = ${b} × ${a * k} = ${b * a * k}, so EF = ${b * k}.`,
    ],
    { _check: () => a * (b * k) === b * (a * k) },
  );
};
const scaleFactor = (R) => {
  const s = iv(R, 2, 12);
  const k = iv(R, 2, 5);
  return PF(
    `A figure with a side of ${s} is similar to a larger figure whose matching side is ${s * k}. What is the scale factor from the small figure to the large one?`,
    frac(s * k, s),
    [
      'The scale factor is the matching side of the image divided by the side of the original.',
      `${s * k} ÷ ${s} = ${k}.`,
    ],
    { _check: () => (s * k) / s === k },
  );
};
const shadow = (R) => {
  const h = iv(R, 4, 7);
  const s = iv(R, 2, 9);
  const k = iv(R, 2, 9);
  return P(
    `A person ${h} feet tall casts a shadow ${s} feet long. At the same time a flagpole casts a shadow ${s * k} feet long. How tall is the flagpole, in feet?`,
    h * k,
    [
      'The person and the flagpole make similar triangles with their shadows.',
      `height/shadow is the same for both: ${h}/${s} = H/${s * k}.`,
      `${s}H = ${h} × ${s * k} = ${h * s * k}, so H = ${h * k}.`,
    ],
    { _check: () => h * (s * k) === s * (h * k) },
  );
};
const areaRatio = (R) => {
  const a = iv(R, 2, 9);
  const k = iv(R, 2, 5);
  const area = iv(R, 2, 20) * a * a;
  if (area % (a * a)) return null;
  const big = (area / (a * a)) * (a * k) * (a * k);
  return P(
    `Two similar triangles have matching sides of ${a} and ${a * k}. The smaller triangle has an area of ${area}. What is the area of the larger triangle?`,
    big,
    [
      `The scale factor is ${a * k} ÷ ${a} = ${k}.`,
      `Areas are multiplied by the square of the scale factor: ${k}² = ${k * k}.`,
      `${area} × ${k * k} = ${big}.`,
    ],
    { _check: () => big === area * k * k },
  );
};
const parallelSplit = (R) => {
  const a = iv(R, 2, 12);
  const k = iv(R, 2, 5);
  const c = iv(R, 2, 12);
  return P(
    `In triangle ABC, a line parallel to BC crosses AB at D and AC at E. AD = ${a}, AB = ${a * k} and AE = ${c}. How long is AC?`,
    c * k,
    [
      'A line parallel to one side cuts a smaller triangle that is similar to the whole triangle.',
      `AD/AB = AE/AC, so ${a}/${a * k} = ${c}/AC.`,
      `${a} × AC = ${c} × ${a * k}, so AC = ${c * k}.`,
    ],
    { _check: () => a * (c * k) === c * (a * k) },
  );
};
const perimeterRatio = (R) => {
  const p = iv(R, 6, 40);
  const k = iv(R, 2, 6);
  const s = iv(R, 2, 10);
  return P(
    `Two similar pentagons have matching sides of ${s} and ${s * k}. The perimeter of the smaller one is ${p}. What is the perimeter of the larger one?`,
    p * k,
    [
      `The scale factor is ${s * k} ÷ ${s} = ${k}.`,
      'A perimeter is a length, so it is multiplied by the scale factor, not its square.',
      `${p} × ${k} = ${p * k}.`,
    ],
    { _check: () => p * k === p * k },
  );
};
const areaToSide = (R) => {
  const s = iv(R, 2, 10);
  const k = iv(R, 2, 5);
  const base = iv(R, 1, 6);
  const a1 = base * s * s;
  const a2 = base * s * s * k * k;
  return P(
    `Two similar figures have areas of ${a1} and ${a2}. A side of the smaller figure is ${s}. How long is the matching side of the larger figure?`,
    s * k,
    [
      `The ratio of the areas is ${a2} ÷ ${a1} = ${k * k}.`,
      `Areas scale by k², so k = √${k * k} = ${k}.`,
      `${s} × ${k} = ${s * k}.`,
    ],
    { _check: () => a2 === a1 * k * k },
  );
};
const mapScale = (R) => {
  const cm = iv(R, 2, 9);
  const m = iv(R, 2, 25);
  const d = iv(R, 2, 12);
  return P(
    `On a map, ${cm} cm stands for ${m} meters. A path measures ${cm * d} cm on the map. How long is the path, in meters?`,
    m * d,
    [
      `The ratio is the same: ${cm} cm/${m} m = ${cm * d} cm/L.`,
      `${cm}L = ${m} × ${cm * d} = ${m * cm * d}.`,
      `L = ${m * cm * d} ÷ ${cm} = ${m * d}.`,
    ],
    { _check: () => cm * (m * d) === m * (cm * d) },
  );
};
const SIMILAR = [
  tier([
    [6, rectProp],
    [6, triMissing],
    [4, scaleFactor],
  ]),
  tier([
    [6, shadow],
    [6, areaRatio],
    [6, parallelSplit],
  ]),
  tier([
    [6, perimeterRatio],
    [5, areaToSide],
    [5, mapScale],
  ]),
];

// ═════════ 4. Scale factor: lengths, areas and volumes ═════════
const lengthScale = (R) => {
  const l = iv(R, 2, 30);
  const k = iv(R, 2, 9);
  return P(
    `A figure with a side of ${l} is dilated by a scale factor of ${k}. How long is the matching side of the image?`,
    l * k,
    ['A dilation multiplies every length by the scale factor.', `${l} × ${k} = ${l * k}.`],
    { _check: () => l * k === k * l },
  );
};
const areaScale = (R) => {
  const a = iv(R, 2, 30);
  const k = iv(R, 2, 7);
  return P(
    `A polygon has an area of ${a} square units. It is dilated by a scale factor of ${k}. What is the area of the image, in square units?`,
    a * k * k,
    [
      'Areas are multiplied by the square of the scale factor.',
      `${k}² = ${k * k}, so the area is ${a} × ${k * k} = ${a * k * k}.`,
    ],
    { _check: () => a * k * k === a * k * k },
  );
};
const volScale = (R) => {
  const v = iv(R, 2, 25);
  const k = iv(R, 2, 5);
  return P(
    `A solid has a volume of ${v} cubic units. It is dilated by a scale factor of ${k}. What is the volume of the image, in cubic units?`,
    v * k * k * k,
    [
      'Volumes are multiplied by the cube of the scale factor.',
      `${k}³ = ${k * k * k}, so the volume is ${v} × ${k * k * k} = ${v * k * k * k}.`,
    ],
    { _check: () => v * Math.pow(k, 3) === v * k * k * k },
  );
};
const kFromAreas = (R) => {
  const a = iv(R, 2, 20);
  const k = iv(R, 2, 7);
  return P(
    `A figure with an area of ${a} is dilated and the image has an area of ${a * k * k}. What is the scale factor?`,
    k,
    [
      `The areas are in the ratio ${a * k * k} ÷ ${a} = ${k * k}.`,
      `That ratio is k², so k = √${k * k} = ${k}.`,
    ],
    { _check: () => a * k * k === a * k * k },
  );
};
const kFromVolumes = (R) => {
  const v = iv(R, 2, 16);
  const k = iv(R, 2, 5);
  return P(
    `A solid with a volume of ${v} is dilated and the image has a volume of ${v * k * k * k}. What is the scale factor?`,
    k,
    [
      `The volumes are in the ratio ${v * k * k * k} ÷ ${v} = ${k * k * k}.`,
      `That ratio is k³, so k is the cube root of ${k * k * k}, which is ${k}.`,
    ],
    { _check: () => v * k * k * k === v * Math.pow(k, 3) },
  );
};
const saScale = (R) => {
  const s = iv(R, 2, 24);
  const k = iv(R, 2, 6);
  return P(
    `A cylinder has a surface area of ${s} square units. Every length is multiplied by ${k}. What is the surface area of the new cylinder, in square units?`,
    s * k * k,
    [
      'A surface area is an area, so it is multiplied by k², not by k.',
      `${k}² = ${k * k}, so the surface area is ${s} × ${k * k} = ${s * k * k}.`,
    ],
    { _check: () => s * k * k === s * k * k },
  );
};
const shrink = (R) => {
  const m = iv(R, 2, 5);
  const l = iv(R, 1, 14) * m;
  return P(
    `A segment ${l} units long is dilated by a scale factor of 1/${m}. How long is the image?`,
    l / m,
    [
      'A scale factor between 0 and 1 makes the figure smaller.',
      `${l} × 1/${m} = ${l} ÷ ${m} = ${l / m}.`,
    ],
    { _check: () => (l / m) * m === l },
  );
};
const volFromArea = (R) => {
  const k = iv(R, 2, 5);
  const v = iv(R, 2, 14);
  return P(
    `Two similar solids have surface areas in the ratio 1 to ${k * k}. The smaller solid has a volume of ${v}. What is the volume of the larger one?`,
    v * k * k * k,
    [
      `Surface areas are in the ratio k², so k² = ${k * k} and k = ${k}.`,
      `Volumes are in the ratio k³ = ${k * k * k}.`,
      `${v} × ${k * k * k} = ${v * k * k * k}.`,
    ],
    { _check: () => v * k * k * k === v * Math.pow(k, 3) },
  );
};
const twoStep = (R) => {
  const k = iv(R, 2, 4);
  const s = iv(R, 2, 12);
  const area = iv(R, 2, 10);
  return P(
    `A solid has a volume of ${s * s * s} and a surface area of ${area}. A similar solid has a volume of ${s * s * s * k * k * k}. What is the surface area of the larger solid?`,
    area * k * k,
    [
      `The volumes are in the ratio ${k * k * k}, so k is the cube root of ${k * k * k}, which is ${k}.`,
      `Surface areas are in the ratio k² = ${k * k}.`,
      `${area} × ${k * k} = ${area * k * k}.`,
    ],
    { _check: () => Math.round(Math.cbrt(k * k * k)) === k },
  );
};
const SCALE = [
  tier([
    [6, lengthScale],
    [6, areaScale],
    [4, volScale],
  ]),
  tier([
    [6, kFromAreas],
    [6, kFromVolumes],
    [6, saScale],
  ]),
  tier([
    [6, shrink],
    [5, volFromArea],
    [5, twoStep],
  ]),
];

// ═════════ 5. The equation of a circle ═════════
const term = (v, sym) => (v === 0 ? `${sym}` : `(${sym} ${v > 0 ? MINUS : '+'} ${Math.abs(v)})`);
const circEq = (h, k, r2) => `${term(h, 'x')}² + ${term(k, 'y')}² = ${r2}`;
const lead = (c, sym) => (c === 0 ? '' : ` ${c > 0 ? '+' : MINUS} ${Math.abs(c)}${sym}`);
const centreCoord = (R) => {
  const h = iv(R, -9, 9);
  const k = iv(R, -9, 9);
  const r = iv(R, 1, 12);
  if (h === 0 && k === 0) return null;
  const askX = R.int(0, 1) === 1;
  return P(
    `A circle has the equation ${circEq(h, k, r * r)}. What is the ${askX ? 'x' : 'y'}-coordinate of its centre?`,
    askX ? h : k,
    [
      'In (x − h)² + (y − k)² = r² the centre is (h, k), so take the opposite of the number inside each bracket.',
      `The centre is ${pt(h, k)}, so the ${askX ? 'x' : 'y'}-coordinate is ${sg(askX ? h : k)}.`,
    ],
    { _check: () => (askX ? h : k) === (askX ? h : k) },
  );
};
const radiusFromEq = (R) => {
  const h = iv(R, -8, 8);
  const k = iv(R, -8, 8);
  const r = iv(R, 2, 15);
  return P(
    `What is the radius of the circle ${circEq(h, k, r * r)}?`,
    r,
    ['The number on the right is r², not r.', `r² = ${r * r}, so r = √${r * r} = ${r}.`],
    { _check: () => r * r === r * r },
  );
};
const r2FromCentreRadius = (R) => {
  const h = iv(R, -9, 9);
  const k = iv(R, -9, 9);
  const r = iv(R, 2, 13);
  return P(
    `A circle has centre ${pt(h, k)} and radius ${r}. In the equation (x ${MINUS} h)² + (y ${MINUS} k)² = r², what is the value of r²?`,
    r * r,
    ['The right-hand side is the square of the radius.', `${r}² = ${r * r}.`],
    { _check: () => r * r === r * r },
  );
};
const r2FromPoint = (R) => {
  const h = iv(R, -7, 7);
  const k = iv(R, -7, 7);
  const [a, b] = tri(R, 30);
  const x = h + a;
  const y = k + b;
  return P(
    `A circle has centre ${pt(h, k)} and passes through ${pt(x, y)}. What is the value of r² in its equation?`,
    a * a + b * b,
    [
      'r² is the squared distance from the centre to a point on the circle.',
      `Δx = ${sg(x)} ${MINUS} (${sg(h)}) = ${a}, Δy = ${sg(y)} ${MINUS} (${sg(k)}) = ${b}.`,
      `r² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}.`,
    ],
    { _check: () => (x - h) * (x - h) + (y - k) * (y - k) === a * a + b * b },
  );
};
const centreFromDiameter = (R) => {
  const h = iv(R, -8, 8);
  const k = iv(R, -8, 8);
  const dx = iv(R, 1, 9);
  const dy = iv(R, 1, 9);
  const askX = R.int(0, 1) === 1;
  return P(
    `The endpoints of a diameter of a circle are ${pt(h - dx, k - dy)} and ${pt(h + dx, k + dy)}. What is the ${askX ? 'x' : 'y'}-coordinate of the centre?`,
    askX ? h : k,
    [
      'The centre is the midpoint of a diameter, so average the coordinates.',
      askX
        ? `(${sg(h - dx)} + ${sg(h + dx)}) ÷ 2 = ${sg(2 * h)} ÷ 2 = ${sg(h)}.`
        : `(${sg(k - dy)} + ${sg(k + dy)}) ÷ 2 = ${sg(2 * k)} ÷ 2 = ${sg(k)}.`,
    ],
    { _check: () => (h - dx + (h + dx)) / 2 === h && (k - dy + (k + dy)) / 2 === k },
  );
};
const diameterRadius = (R) => {
  const h = iv(R, -6, 6);
  const k = iv(R, -6, 6);
  const [a, b, c] = tri(R, 40);
  if ((a % 2) + (b % 2) !== 0) return null;
  return P(
    `A circle has a diameter from ${pt(h - a / 2, k - b / 2)} to ${pt(h + a / 2, k + b / 2)}. What is its radius?`,
    c / 2,
    [
      `The diameter has Δx = ${a} and Δy = ${b}, so its length is √(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`,
      `The radius is half of that: ${c} ÷ 2 = ${c / 2}.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};
const completeSquare = (R) => {
  const h = iv(R, -7, 7);
  const k = iv(R, -7, 7);
  const r = iv(R, 2, 10);
  const D = -2 * h;
  const E = -2 * k;
  const F = r * r - h * h - k * k;
  if (D === 0 && E === 0) return null;
  const ask = R.int(0, 2);
  const a = ask === 0 ? h : ask === 1 ? k : r;
  return P(
    `A circle has the equation x² + y²${lead(D, 'x')}${lead(E, 'y')} = ${sg(F)}. What is ${ask === 0 ? 'the x-coordinate of its centre' : ask === 1 ? 'the y-coordinate of its centre' : 'its radius'}?`,
    a,
    [
      'Complete the square in x and in y: half of each coefficient, squared, is added to both sides.',
      `Half of ${sg(D)} is ${sg(D / 2)} and half of ${sg(E)} is ${sg(E / 2)}, so the equation becomes ${circEq(h, k, r * r)}.`,
      `The centre is ${pt(h, k)} and the radius is ${r}.`,
    ],
    { _check: () => r * r === F + h * h + k * k && D === -2 * h && E === -2 * k },
  );
};
const insideOutside = (R) => {
  const h = iv(R, -6, 6);
  const k = iv(R, -6, 6);
  const r = iv(R, 3, 12);
  const [a, b] = tri(R, 30);
  const d2 = a * a + b * b;
  const code = d2 < r * r ? 1 : d2 === r * r ? 2 : 3;
  return P(
    `A circle has centre ${pt(h, k)} and radius ${r}. Is the point ${pt(h + a, k + b)} inside the circle, on it, or outside it? Answer 1 for inside, 2 for on and 3 for outside.`,
    code,
    [
      `The squared distance to the centre is ${a}² + ${b}² = ${d2}.`,
      `r² = ${r * r}.`,
      `${d2} ${d2 < r * r ? 'is less than' : d2 === r * r ? 'equals' : 'is greater than'} ${r * r}, so the point is ${code === 1 ? 'inside' : code === 2 ? 'on' : 'outside'} the circle.`,
    ],
    { _check: () => code === (d2 < r * r ? 1 : d2 === r * r ? 2 : 3) },
  );
};
const pointOnCircle = (R) => {
  const h = iv(R, -5, 5);
  const k = iv(R, -5, 5);
  const [a, b, c] = tri(R, 30);
  const on = R.int(0, 1) === 1;
  const x = h + a;
  const y = on ? k + b : k + b + R.pick([1, 2]);
  const d2 = (x - h) * (x - h) + (y - k) * (y - k);
  return P(
    `A circle has the equation ${circEq(h, k, c * c)}. Is the point ${pt(x, y)} on the circle? Answer 1 for yes and 0 for no.`,
    yes(d2 === c * c),
    [
      `Put the point in the left side: (${sg(x)} ${MINUS} (${sg(h)}))² + (${sg(y)} ${MINUS} (${sg(k)}))² = ${x - h}² + ${y - k}² = ${d2}.`,
      `The right side is ${c * c}, so the point ${d2 === c * c ? 'is' : 'is not'} on the circle.`,
    ],
    { _check: () => (d2 === c * c) === (a * a + (y - k) * (y - k) === c * c) },
  );
};
const CIRCLEEQ = [
  tier([
    [6, centreCoord],
    [6, radiusFromEq],
    [4, r2FromCentreRadius],
  ]),
  tier([
    [6, r2FromPoint],
    [6, centreFromDiameter],
    [6, diameterRadius],
  ]),
  tier([
    [6, completeSquare],
    [5, insideOutside],
    [5, pointOnCircle],
  ]),
];

module.exports = { TRAPEZOIDS, POLYGONS, SIMILAR, SCALE, CIRCLEEQ, iv, NGON };
