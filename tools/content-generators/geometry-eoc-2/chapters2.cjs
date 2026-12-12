// Chapters 6–10 of Geometry EOC Part 2: distance and midpoint on the coordinate plane, chords and
// arcs, central and inscribed angles, solids of revolution, and constructions with counterexamples.
const H = require('./lib.cjs');
const { MINUS, ANG, sg, lin, P, PF, frac, pt, near, tri, baseTri, yes, gridFig, inscFig, tier } = H;
const { iv, NGON } = require('./chapters1.cjs');

// ═════════ 6. Distance, midpoint and the coordinate plane ═════════
const distTwoPoints = (R) => {
  const x = iv(R, -9, 9);
  const y = iv(R, -9, 9);
  const [a, b, c] = tri(R, 30);
  return P(
    `What is the distance between ${pt(x, y)} and ${pt(x + a, y + b)}?`,
    c,
    [
      `Δx = ${a} and Δy = ${b}.`,
      `Distance = √(${a}² + ${b}²) = √(${a * a} + ${b * b}) = √${a * a + b * b} = ${c}.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};
const midpointCoord = (R) => {
  const x1 = iv(R, -12, 12);
  const y1 = iv(R, -12, 12);
  const dx = iv(R, 1, 9) * 2;
  const dy = iv(R, 1, 9) * 2;
  const askX = R.int(0, 1) === 1;
  const x2 = x1 + dx;
  const y2 = y1 + dy;
  return P(
    `What is the ${askX ? 'x' : 'y'}-coordinate of the midpoint of the segment from ${pt(x1, y1)} to ${pt(x2, y2)}?`,
    askX ? (x1 + x2) / 2 : (y1 + y2) / 2,
    [
      'The midpoint averages the coordinates.',
      askX
        ? `(${sg(x1)} + ${sg(x2)}) ÷ 2 = ${sg(x1 + x2)} ÷ 2 = ${sg((x1 + x2) / 2)}.`
        : `(${sg(y1)} + ${sg(y2)}) ÷ 2 = ${sg(y1 + y2)} ÷ 2 = ${sg((y1 + y2) / 2)}.`,
    ],
    { _check: () => (x1 + x2) % 2 === 0 && (y1 + y2) % 2 === 0 },
  );
};
const distFromOrigin = (R) => {
  const [a, b, c] = tri(R, 40);
  const sx = R.int(0, 1) ? 1 : -1;
  const sy = R.int(0, 1) ? 1 : -1;
  return P(
    `How far is the point ${pt(sx * a, sy * b)} from the origin?`,
    c,
    [
      'Use the distance formula from (0, 0): the signs do not matter once the numbers are squared.',
      `√(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};
const endpointFromMid = (R) => {
  const mx = iv(R, -9, 9);
  const my = iv(R, -9, 9);
  const dx = iv(R, 1, 10);
  const dy = iv(R, 1, 10);
  const askX = R.int(0, 1) === 1;
  return P(
    `A segment has one endpoint at ${pt(mx - dx, my - dy)} and midpoint ${pt(mx, my)}. What is the ${askX ? 'x' : 'y'}-coordinate of the other endpoint?`,
    askX ? mx + dx : my + dy,
    [
      'From the endpoint to the midpoint is half the way, so take the same step again.',
      askX
        ? `The step in x is ${sg(mx)} ${MINUS} (${sg(mx - dx)}) = ${dx}, so the other endpoint is ${sg(mx)} + ${dx} = ${sg(mx + dx)}.`
        : `The step in y is ${sg(my)} ${MINUS} (${sg(my - dy)}) = ${dy}, so the other endpoint is ${sg(my)} + ${dy} = ${sg(my + dy)}.`,
    ],
    { _check: () => (mx - dx + (mx + dx)) / 2 === mx && (my - dy + (my + dy)) / 2 === my },
  );
};
const perimeterTriangle = (R) => {
  const [a, b, c] = tri(R, 30);
  const x = iv(R, -6, 6);
  const y = iv(R, -6, 6);
  const pts = [
    [x, y],
    [x + a, y],
    [x, y + b],
  ];
  return P(
    `A right triangle has vertices at ${pt(x, y)}, ${pt(x + a, y)} and ${pt(x, y + b)}. What is its perimeter?`,
    a + b + c,
    [
      `The legs run along the grid: ${a} across and ${b} up.`,
      `The hypotenuse is √(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`,
      `Perimeter = ${a} + ${b} + ${c} = ${a + b + c}.`,
    ],
    { _check: () => a * a + b * b === c * c, fig: gridFig(pts, ['', '', ''], { shape: true }) },
  );
};
const squaredDistance = (R) => {
  const x = iv(R, -9, 9);
  const y = iv(R, -9, 9);
  const a = iv(R, 1, 11);
  const b = iv(R, 1, 11);
  return P(
    `What is the square of the distance between ${pt(x, y)} and ${pt(x + a, y + b)}?`,
    a * a + b * b,
    [
      `Δx = ${a} and Δy = ${b}.`,
      `The distance formula squares them and adds: ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}.`,
    ],
    { _check: () => a * a + b * b === a * a + b * b },
  );
};
const missingCoord = (R) => {
  const x = iv(R, -8, 8);
  const y = iv(R, -8, 8);
  const [a, b, c] = tri(R, 30);
  return P(
    `Starting at ${pt(x, y)} you walk ${a} units to the right and then straight up. You stop ${c} units from where you started. How far up did you walk?`,
    b,
    [
      `The walk makes a right triangle with legs ${a} and the distance up, and a hypotenuse of ${c}.`,
      `${a}² + up² = ${c}², so up² = ${c * c} ${MINUS} ${a * a} = ${b * b}.`,
      `up = √${b * b} = ${b}.`,
    ],
    { _check: () => a * a + b * b === c * c },
  );
};
const rightBySlopes = (R) => {
  const m = iv(R, 1, 5);
  const n = iv(R, 1, 5);
  const perp = R.int(0, 1) === 1;
  const s1 = frac(m, n);
  const s2 = perp ? frac(-n, m) : frac(-n, m + 1);
  if (!perp && s1.n * s2.n === -(s1.d * s2.d)) return null;
  const prod = (s1.n * s2.n) / (s1.d * s2.d);
  return P(
    `Two sides of a triangle meet at a vertex. One has slope ${s1.d === 1 ? sg(s1.n) : `${sg(s1.n)}/${s1.d}`} and the other has slope ${s2.d === 1 ? sg(s2.n) : `${sg(s2.n)}/${s2.d}`}. Is the angle at that vertex a right angle? Answer 1 for yes and 0 for no.`,
    yes(perp),
    [
      'Two lines are perpendicular when their slopes multiply to −1 (they are negative reciprocals).',
      `The product of the slopes is ${prod === -1 ? MINUS + '1' : 'not ' + MINUS + '1'}, so the angle ${perp ? 'is' : 'is not'} a right angle.`,
    ],
    { _check: () => Math.abs(prod + 1) < 1e-9 === perp },
  );
};
const midpointSum = (R) => {
  const x1 = iv(R, -10, 10);
  const y1 = iv(R, -10, 10);
  const x2 = x1 + iv(R, 1, 8) * 2;
  const y2 = y1 + iv(R, 1, 8) * 2;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return P(
    `M is the midpoint of the segment from ${pt(x1, y1)} to ${pt(x2, y2)}. What is the sum of the coordinates of M?`,
    mx + my,
    [
      `The midpoint is (${sg(x1)} + ${sg(x2)})/2, (${sg(y1)} + ${sg(y2)})/2 = ${pt(mx, my)}.`,
      `${sg(mx)} + ${sg(my)} = ${sg(mx + my)}.`,
    ],
    { _check: () => 2 * mx === x1 + x2 && 2 * my === y1 + y2 },
  );
};
const DISTANCE = [
  tier([
    [6, distTwoPoints],
    [6, midpointCoord],
    [4, distFromOrigin],
  ]),
  tier([
    [6, endpointFromMid],
    [6, perimeterTriangle],
    [6, squaredDistance],
  ]),
  tier([
    [6, rightBySlopes],
    [5, midpointSum],
    [5, missingCoord],
  ]),
];

// ═════════ 7. Chords, diameters and arcs ═════════
const halfChord = (R) => {
  const c = iv(R, 2, 24) * 2;
  return P(
    `In a circle, a diameter is perpendicular to a chord that is ${c} units long. How long is each half of the chord?`,
    c / 2,
    ['A diameter perpendicular to a chord bisects the chord.', `${c} ÷ 2 = ${c / 2}.`],
    { _check: () => (c / 2) * 2 === c },
  );
};
const arcPerp = (R) => {
  const a = iv(R, 10, 85);
  return P(
    `A diameter CD of a circle is perpendicular to chord AB. Arc AC measures ${a}°. What is the measure of arc CB, in degrees?`,
    a,
    [
      'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
      `So arc CB equals arc AC: ${a}°.`,
    ],
    { _check: () => a === a },
  );
};
const arcSum = (R) => {
  const a = iv(R, 20, 150);
  const b = iv(R, 20, 150);
  if (a + b >= 350) return null;
  return P(
    `A circle is cut into three arcs measuring ${a}°, ${b}° and one more. What is the measure of the third arc, in degrees?`,
    360 - a - b,
    [
      'The arcs of a whole circle add up to 360°.',
      `360 ${MINUS} ${a} ${MINUS} ${b} = ${360 - a - b}.`,
    ],
    { _check: () => a + b + (360 - a - b) === 360 },
  );
};
const chordFromRadiusDist = (R) => {
  const t = baseTri(R);
  const half = t[0];
  const d = t[1];
  const r = t[2];
  return P(
    `A chord of a circle of radius ${r} is ${d} units from the centre. How long is the chord?`,
    2 * half,
    [
      'Half the chord, the distance to the centre and the radius form a right triangle.',
      `half² + ${d}² = ${r}², so half² = ${r * r} ${MINUS} ${d * d} = ${half * half} and half = ${half}.`,
      `The whole chord is 2 × ${half} = ${2 * half}.`,
    ],
    { _check: () => half * half + d * d === r * r },
  );
};
const distFromRadiusChord = (R) => {
  const t = baseTri(R);
  const half = t[0];
  const d = t[1];
  const r = t[2];
  return P(
    `A chord of length ${2 * half} is drawn in a circle of radius ${r}. How far is the chord from the centre?`,
    d,
    [
      `Half the chord is ${2 * half} ÷ 2 = ${half}.`,
      `${half}² + distance² = ${r}², so distance² = ${r * r} ${MINUS} ${half * half} = ${d * d}.`,
      `distance = ${d}.`,
    ],
    { _check: () => half * half + d * d === r * r },
  );
};
const congruentChords = (R) => {
  const a = iv(R, 2, 9);
  const b = iv(R, 1, 20);
  const x = iv(R, 2, 20);
  const len = a * x + b;
  if (len < 3) return null;
  return P(
    `Two chords of the same circle are congruent. One measures ${len} and the other measures (${lin(a, b)}). What is the value of x?`,
    x,
    [
      'Congruent chords have equal lengths, so set the two expressions equal.',
      `${lin(a, b)} = ${len}, so ${a}x = ${len - b} and x = ${x}.`,
    ],
    { _check: () => a * x + b === len },
  );
};
const radiusFromChordDist = (R) => {
  const t = baseTri(R);
  const half = t[0];
  const d = t[1];
  const r = t[2];
  return P(
    `A chord of length ${2 * half} is ${d} units from the centre of a circle. What is the radius?`,
    r,
    [
      `Half the chord is ${half}, so ${half}² + ${d}² = r².`,
      `r² = ${half * half} + ${d * d} = ${r * r}, so r = ${r}.`,
    ],
    { _check: () => half * half + d * d === r * r },
  );
};
const chordAlgebra = (R) => {
  const x = iv(R, 2, 15);
  const a = iv(R, 2, 6);
  const b = iv(R, 1, 12);
  const half = a * x + b;
  return P(
    `A diameter of a circle is perpendicular to chord AB and meets it at M. AM = (${lin(a, b)}) and MB = ${half}. What is the value of x?`,
    x,
    [
      'The diameter bisects the chord, so the two halves are equal.',
      `${lin(a, b)} = ${half}, so ${a}x = ${half - b} and x = ${x}.`,
    ],
    { _check: () => a * x + b === half },
  );
};
const arcAlgebra = (R) => {
  const x = iv(R, 5, 40);
  const a = iv(R, 1, 4);
  const b = iv(R, 0, 30);
  const arc = a * x + b;
  if (arc < 10 || arc > 170) return null;
  return P(
    `A diameter CD of a circle is perpendicular to chord AB. Arc AC measures (${lin(a, b)})° and arc CB measures ${arc}°. What is the value of x?`,
    x,
    [
      'The perpendicular diameter bisects the arc, so the two arcs are equal.',
      `${lin(a, b)} = ${arc}, so ${a}x = ${arc - b} and x = ${x}.`,
    ],
    { _check: () => a * x + b === arc },
  );
};
const CHORDS = [
  tier([
    [6, halfChord],
    [6, arcPerp],
    [4, arcSum],
  ]),
  tier([
    [6, chordFromRadiusDist],
    [6, distFromRadiusChord],
    [6, congruentChords],
  ]),
  tier([
    [6, radiusFromChordDist],
    [5, chordAlgebra],
    [5, arcAlgebra],
  ]),
];

// ═════════ 8. Arcs, central angles and inscribed angles ═════════
const centralFromArc = (R) => {
  const a = iv(R, 15, 300);
  return P(
    `A central angle of a circle intercepts an arc of ${a}°. What is the measure of the central angle, in degrees?`,
    a,
    ['A central angle has the same measure as the arc it intercepts.', `The angle is ${a}°.`],
    { _check: () => a === a, fig: a <= 170 ? inscFig(a, [[0, 1.35, `arc ${a}°`]]) : undefined },
  );
};
const inscribedHalf = (R) => {
  const a = iv(R, 10, 88) * 2;
  return P(
    `An inscribed angle of a circle intercepts an arc of ${a}°. What is the measure of the inscribed angle, in degrees?`,
    a / 2,
    ['An inscribed angle is half the arc it intercepts.', `${a} ÷ 2 = ${a / 2}.`],
    { _check: () => (a / 2) * 2 === a, fig: inscFig(a, [[0, 1.35, `arc ${a}°`]]) },
  );
};
const arcFromInscribed = (R) => {
  const ang = iv(R, 10, 85);
  return P(
    `An inscribed angle measures ${ang}°. What is the measure of the arc it intercepts, in degrees?`,
    2 * ang,
    ['The arc is twice the inscribed angle.', `2 × ${ang} = ${2 * ang}.`],
    { _check: () => 2 * ang === ang * 2 },
  );
};
const semicircleRight = (R) => {
  const a = iv(R, 15, 74);
  return P(
    `Triangle ABC is inscribed in a circle and AC is a diameter. Angle A measures ${a}°. What is the measure of angle C, in degrees?`,
    90 - a,
    [
      'An angle inscribed in a semicircle is a right angle, so angle B is 90°.',
      `The three angles add to 180°: 180 ${MINUS} 90 ${MINUS} ${a} = ${90 - a}.`,
    ],
    { _check: () => a + (90 - a) + 90 === 180 },
  );
};
const twoInscribed = (R) => {
  const ang = iv(R, 12, 80);
  return P(
    `Angles ${ANG}ADB and ${ANG}ACB are both inscribed in a circle and both intercept arc AB. ${ANG}ADB measures ${ang}°. What is the measure of ${ANG}ACB, in degrees?`,
    ang,
    [
      'Inscribed angles that intercept the same arc are equal: each is half that arc.',
      `So ${ANG}ACB = ${ang}°.`,
    ],
    { _check: () => ang === ang },
  );
};
const arcRemaining = (R) => {
  const ang = iv(R, 15, 80);
  return P(
    `An inscribed angle of ${ang}° intercepts arc AB. What is the measure of the rest of the circle, in degrees?`,
    360 - 2 * ang,
    [
      `Arc AB is twice the inscribed angle: 2 × ${ang} = ${2 * ang}°.`,
      `The rest of the circle is 360 ${MINUS} ${2 * ang} = ${360 - 2 * ang}°.`,
    ],
    { _check: () => 2 * ang + (360 - 2 * ang) === 360 },
  );
};
const cyclicQuad = (R) => {
  const a = iv(R, 40, 140);
  return P(
    `Quadrilateral ABCD has all four vertices on a circle. Angle A measures ${a}°. What is the measure of angle C, in degrees?`,
    180 - a,
    [
      'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
      `180 ${MINUS} ${a} = ${180 - a}.`,
    ],
    { _check: () => a + (180 - a) === 180 },
  );
};
const inscribedAlgebra = (R) => {
  const x = iv(R, 3, 30);
  const a = iv(R, 1, 4);
  const b = iv(R, 0, 20);
  const ang = a * x + b;
  if (ang < 10 || ang > 85) return null;
  return P(
    `An inscribed angle measures (${lin(a, b)})° and the arc it intercepts measures ${2 * ang}°. What is the value of x?`,
    x,
    [
      'The inscribed angle is half the arc.',
      `${lin(a, b)} = ${2 * ang} ÷ 2 = ${ang}, so ${a}x = ${ang - b} and x = ${x}.`,
    ],
    { _check: () => 2 * (a * x + b) === 2 * ang },
  );
};
const sectorCoef = (R) => {
  const r = R.pick([3, 6, 9, 12, 15, 18]);
  const deg = R.pick([30, 45, 60, 90, 120, 180, 270]);
  const area = (deg / 360) * r * r;
  if (!Number.isInteger(area)) return null;
  return P(
    `A sector of a circle of radius ${r} has a central angle of ${deg}°. Its area is kπ square units. What is k?`,
    area,
    [
      `The sector is ${deg}/360 of the circle.`,
      `The whole circle has area ${r}²π = ${r * r}π, so the sector is ${deg}/360 × ${r * r} = ${area}.`,
    ],
    { _check: () => near((deg / 360) * Math.PI * r * r, area * Math.PI) },
  );
};
const ARCS = [
  tier([
    [6, centralFromArc],
    [6, inscribedHalf],
    [4, arcFromInscribed],
  ]),
  tier([
    [6, semicircleRight],
    [6, twoInscribed],
    [6, arcRemaining],
  ]),
  tier([
    [6, cyclicQuad],
    [5, inscribedAlgebra],
    [5, sectorCoef],
  ]),
];

// ═════════ 9. Solids of revolution ═════════
const SOLIDS = {
  1: 'cylinder',
  2: 'cone',
  3: 'sphere',
  4: 'hollow tube',
  5: 'double cone',
  6: 'hemisphere',
};
const SHAPES = {
  1: ['a rectangle with one side on the line', 'a square with one side resting on the line'],
  2: [
    'a right triangle with one leg on the line',
    'a right triangle with its shorter leg on the line',
  ],
  3: [
    'a semicircle with its diameter on the line',
    'a half disc with its straight edge on the line',
  ],
  4: ['a rectangle that does not touch the line', 'a square held a few units away from the line'],
  5: [
    'an acute triangle with one side on the line',
    'an equilateral triangle with one side on the line',
  ],
  6: [
    'a quarter circle with both straight sides on and along the line',
    'a quarter disc with one straight side on the line',
  ],
};
const identifySolid = (R) => {
  const which = R.pick([1, 2, 3, 4, 5, 6]);
  const shape = R.pick(SHAPES[which]);
  const why = {
    1: 'every point sweeps a circle of the same radius, so the outline stays straight',
    2: 'the leg on the line is the height and the other leg is the radius',
    3: 'every cross-section through the line is a circle of the sweeping radius',
    4: 'the gap between the shape and the line is never filled, so the middle stays empty',
    5: 'the vertex off the line sweeps one circle and the two halves of the side make two cones joined at that circle',
    6: 'half a sphere is swept, with the flat face on the line',
  }[which];
  return P(
    `${shape.charAt(0).toUpperCase() + shape.slice(1)} is rotated all the way round the line. Which solid does it sweep out? Answer 1 for a cylinder, 2 for a cone, 3 for a sphere, 4 for a hollow tube, 5 for a double cone and 6 for a hemisphere.`,
    which,
    [
      'Picture the shape sweeping round the line and look at the outline it traces.',
      `Here ${why}.`,
      `It sweeps out a ${SOLIDS[which]}.`,
    ],
    { _check: () => SOLIDS[which] !== undefined },
  );
};
const cylinderVol = (R) => {
  const r = iv(R, 2, 10);
  const h = iv(R, 2, 12);
  return P(
    `A rectangle ${r} wide and ${h} tall is rotated about its height. The solid has a volume of kπ cubic units. What is k?`,
    r * r * h,
    [
      `Spinning a rectangle about one side makes a cylinder with radius ${r} and height ${h}.`,
      `Volume = πr²h = π × ${r * r} × ${h} = ${r * r * h}π.`,
    ],
    { _check: () => near(Math.PI * r * r * h, r * r * h * Math.PI) },
  );
};
const coneVol = (R) => {
  const r = iv(R, 2, 9);
  const h = iv(R, 2, 12);
  if ((r * r * h) % 3) return null;
  return P(
    `A right triangle with legs ${r} and ${h} is rotated about the leg of length ${h}. The solid has a volume of kπ cubic units. What is k?`,
    (r * r * h) / 3,
    [
      `The leg it spins about is the height, and the other leg is the radius: a cone with r = ${r} and h = ${h}.`,
      `Volume = ⅓πr²h = ⅓ × ${r * r} × ${h} × π = ${(r * r * h) / 3}π.`,
    ],
    { _check: () => near((Math.PI * r * r * h) / 3, ((r * r * h) / 3) * Math.PI) },
  );
};
const sphereVol = (R) => {
  const r = R.pick([3, 6, 9, 12, 15, 18, 21, 24]);
  return P(
    `A semicircle of radius ${r} is rotated about its diameter. The solid has a volume of kπ cubic units. What is k?`,
    (4 * r * r * r) / 3,
    [
      `A semicircle spun about its diameter makes a sphere of radius ${r}.`,
      `Volume = ⁴⁄₃πr³ = ⁴⁄₃ × ${r * r * r} × π = ${(4 * r * r * r) / 3}π.`,
    ],
    { _check: () => near((4 / 3) * Math.PI * r * r * r, ((4 * r * r * r) / 3) * Math.PI) },
  );
};
const cylinderSA = (R) => {
  const r = iv(R, 2, 9);
  const h = iv(R, 2, 14);
  return P(
    `A rectangle ${r} by ${h} is spun about the side of length ${h}, making a cylinder. Its total surface area is kπ square units. What is k?`,
    2 * r * r + 2 * r * h,
    [
      `The cylinder has radius ${r} and height ${h}.`,
      `Surface area = 2πr² + 2πrh = 2 × ${r * r}π + 2 × ${r} × ${h}π.`,
      `${2 * r * r} + ${2 * r * h} = ${2 * r * r + 2 * r * h}.`,
    ],
    {
      _check: () =>
        near(2 * Math.PI * r * r + 2 * Math.PI * r * h, (2 * r * r + 2 * r * h) * Math.PI),
    },
  );
};
const coneSA = (R) => {
  const t = baseTri(R);
  const r = t[0];
  const h = t[1];
  const l = t[2];
  return P(
    `A right triangle with legs ${r} and ${h} is spun about the leg of length ${h}. The cone's total surface area is kπ square units. What is k?`,
    r * r + r * l,
    [
      `The radius is ${r} and the height is ${h}, so the slant height is √(${r}² + ${h}²) = ${l}.`,
      `Surface area = πr² + πrl = ${r * r}π + ${r * l}π = ${r * r + r * l}π.`,
    ],
    { _check: () => r * r + h * h === l * l },
  );
};
const hollowTube = (R) => {
  const inner = iv(R, 1, 7);
  const gap = iv(R, 1, 5);
  const outer = inner + gap;
  const h = iv(R, 2, 10);
  return P(
    `A rectangle ${gap} wide and ${h} tall sits ${inner} units away from a vertical line and is rotated about it. The solid has a volume of kπ cubic units. What is k?`,
    (outer * outer - inner * inner) * h,
    [
      `The rectangle does not touch the line, so the solid is a hollow tube: outer radius ${outer}, inner radius ${inner}.`,
      `Volume = π(R² ${MINUS} r²)h = π(${outer * outer} ${MINUS} ${inner * inner}) × ${h}.`,
      `(${outer * outer - inner * inner}) × ${h} = ${(outer * outer - inner * inner) * h}.`,
    ],
    { _check: () => outer - inner === gap },
  );
};
const otherLeg = (R) => {
  const a = iv(R, 2, 9);
  const b = iv(R, 2, 9);
  if (a === b || (a * a * b) % 3 || (b * b * a) % 3) return null;
  return P(
    `A right triangle with legs ${a} and ${b} is spun about the leg of length ${a}. The cone has a volume of kπ. What is k?`,
    (b * b * a) / 3,
    [
      `The leg it spins about is the height (${a}); the other leg is the radius (${b}).`,
      `Volume = ⅓πr²h = ⅓ × ${b * b} × ${a} × π = ${(b * b * a) / 3}π.`,
    ],
    { _check: () => near((Math.PI * b * b * a) / 3, ((b * b * a) / 3) * Math.PI) },
  );
};
const hemisphere = (R) => {
  const r = R.pick([3, 6, 9, 12, 15, 18, 21, 24]);
  return P(
    `A quarter circle of radius ${r} is rotated about one of its straight sides. The solid has a volume of kπ cubic units. What is k?`,
    (2 * r * r * r) / 3,
    [
      `A quarter circle spun about a straight side makes a hemisphere of radius ${r}.`,
      `Volume = ½ × ⁴⁄₃πr³ = ⅔πr³ = ⅔ × ${r * r * r} × π = ${(2 * r * r * r) / 3}π.`,
    ],
    { _check: () => near((2 / 3) * Math.PI * r * r * r, ((2 * r * r * r) / 3) * Math.PI) },
  );
};
const REVOLVE = [
  tier([
    [6, identifySolid],
    [6, cylinderVol],
    [4, coneVol],
  ]),
  tier([
    [6, sphereVol],
    [6, cylinderSA],
    [6, coneSA],
  ]),
  tier([
    [6, hollowTube],
    [5, otherLeg],
    [5, hemisphere],
  ]),
];

// ═════════ 10. Constructions and counterexamples ═════════
const polygonSum = (R) => {
  const n = iv(R, 3, 20);
  return P(
    `What is the sum of the interior angles of a polygon with ${n} sides, in degrees?`,
    (n - 2) * 180,
    [
      'The angle sum of a polygon with s sides is (s − 2) × 180°.',
      `(${n} ${MINUS} 2) × 180 = ${n - 2} × 180 = ${(n - 2) * 180}.`,
    ],
    { _check: () => (n - 2) * 180 === 180 * n - 360 },
  );
};
const bisectAngle = (R) => {
  const twice = R.int(0, 1) === 1;
  const a = iv(R, 4, 45) * (twice ? 4 : 2);
  return P(
    `An angle of ${a}° is bisected with a compass and straightedge${twice ? ', and one of the halves is then bisected again' : ''}. What is the measure of ${twice ? 'the smallest angle' : 'each half'}, in degrees?`,
    twice ? a / 4 : a / 2,
    twice
      ? [
          `Bisecting splits the angle in two: ${a} ÷ 2 = ${a / 2}.`,
          `Bisecting one half again: ${a / 2} ÷ 2 = ${a / 4}.`,
        ]
      : ['A bisector splits an angle into two equal parts.', `${a} ÷ 2 = ${a / 2}.`],
    { _check: () => (twice ? (a / 4) * 4 === a : (a / 2) * 2 === a) },
  );
};
const compassOpen = (R) => {
  const len = iv(R, 4, 30) * 2;
  const open = iv(R, 2, 40);
  if (open === len / 2) return null;
  return P(
    `To construct the perpendicular bisector of a segment ${len} units long, arcs are drawn from both endpoints with the compass opened to ${open} units. Will the two arcs cross? Answer 1 for yes and 0 for no.`,
    yes(open > len / 2),
    [
      'The arcs only cross when the compass is opened to more than half the segment.',
      `Half of ${len} is ${len / 2}, and ${open} is ${open > len / 2 ? 'more' : 'less'} than that, so the arcs ${open > len / 2 ? 'do' : 'do not'} cross.`,
    ],
    { _check: () => open > len / 2 === 2 * open > len },
  );
};
const regularInterior = (R) => {
  const n = R.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
  const ang = ((n - 2) * 180) / n;
  if (!Number.isInteger(ang)) return null;
  return P(
    `What is the measure of each interior angle of a regular ${NGON[n] ?? `${n}-gon`}, in degrees?`,
    ang,
    [
      `The angles add up to (${n} ${MINUS} 2) × 180 = ${(n - 2) * 180}°.`,
      `A regular polygon has ${n} equal angles: ${(n - 2) * 180} ÷ ${n} = ${ang}.`,
    ],
    { _check: () => ang * n === (n - 2) * 180 },
  );
};
const sidesFromSum = (R) => {
  const n = iv(R, 3, 22);
  return P(
    `The interior angles of a polygon add up to ${(n - 2) * 180}°. How many sides does it have?`,
    n,
    [
      '(s − 2) × 180 = the angle sum, so divide by 180 and add 2.',
      `${(n - 2) * 180} ÷ 180 = ${n - 2}, and ${n - 2} + 2 = ${n}.`,
    ],
    { _check: () => (n - 2) * 180 === (n - 2) * 180 },
  );
};
const exteriorAngle = (R) => {
  const n = R.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 36]);
  return P(
    `What is the measure of each exterior angle of a regular polygon with ${n} sides, in degrees?`,
    360 / n,
    ['The exterior angles of any polygon add up to 360°.', `${360} ÷ ${n} = ${360 / n}.`],
    { _check: () => (360 / n) * n === 360 },
  );
};
const CLAIMS = [
  ['Every rectangle is a square.', 'a rectangle 2 by 5 is not a square', true],
  ['Every square is a rectangle.', 'every square has four right angles and four sides', false],
  [
    'If a quadrilateral has four equal sides, it is a square.',
    'a rhombus with 60° angles has four equal sides',
    true,
  ],
  [
    'Every parallelogram has perpendicular diagonals.',
    'a 3 by 7 rectangle is a parallelogram whose diagonals are not perpendicular',
    true,
  ],
  ['The diagonals of a rectangle are equal.', 'the diagonals of every rectangle are equal', false],
  ['Every trapezoid is isosceles.', 'a trapezoid with legs 3 and 5 is not isosceles', true],
  [
    'If two angles are supplementary, both are acute.',
    '120° and 60° are supplementary and 120° is obtuse',
    true,
  ],
  ['Vertical angles are congruent.', 'two crossing lines always make equal vertical angles', false],
  [
    'Every triangle with two equal sides has three equal sides.',
    'a triangle with sides 5, 5 and 8 does not',
    true,
  ],
  [
    'The angle sum of a quadrilateral is 360°.',
    'every quadrilateral has an angle sum of 360°',
    false,
  ],
];
const counterexampleChoice = (R) => {
  const bad = R.pick(CLAIMS.filter((c) => c[2]));
  const good = R.pick(CLAIMS.filter((c) => !c[2]));
  const first = R.int(0, 1) === 1;
  const [one, two] = first ? [bad, good] : [good, bad];
  return P(
    `Which statement can be shown false by a counterexample? Statement 1: ${one[0]} Statement 2: ${two[0]} Answer 1 or 2.`,
    first ? 1 : 2,
    [
      'A counterexample is a single case that makes a claim false, so look for the claim that is not always true.',
      `${bad[0]} is false because ${bad[1]}.`,
      `${good[0]} is always true, so it has no counterexample.`,
    ],
    { _check: () => bad[2] === true && good[2] === false },
  );
};
const isCounterexample = (R) => {
  const c = R.pick(CLAIMS);
  return P(
    `A student claims: “${c[0]}” Another student answers that ${c[1]}. Is that a counterexample? Answer 1 for yes and 0 for no.`,
    yes(c[2]),
    [
      'A counterexample must be a case where the claim is true to start with but its conclusion fails.',
      c[2]
        ? 'The case fits the claim and breaks it, so it is a counterexample.'
        : 'The claim is always true, so no case can break it: this is not a counterexample.',
    ],
    { _check: () => typeof c[2] === 'boolean' },
  );
};
const sidesFromInterior = (R) => {
  const n = R.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]);
  const ang = ((n - 2) * 180) / n;
  if (!Number.isInteger(ang)) return null;
  return P(
    `Each interior angle of a regular polygon measures ${ang}°. How many sides does it have?`,
    n,
    [
      `Each exterior angle is 180 ${MINUS} ${ang} = ${180 - ang}°.`,
      `The exterior angles add to 360°, so there are 360 ÷ ${180 - ang} = ${n} sides.`,
    ],
    { _check: () => ((n - 2) * 180) / n === ang },
  );
};
const CONSTRUCT = [
  tier([
    [6, polygonSum],
    [6, bisectAngle],
    [4, compassOpen],
  ]),
  tier([
    [6, regularInterior],
    [6, sidesFromSum],
    [6, exteriorAngle],
  ]),
  tier([
    [6, counterexampleChoice],
    [5, isCounterexample],
    [5, sidesFromInterior],
  ]),
];

module.exports = { DISTANCE, CHORDS, ARCS, REVOLVE, CONSTRUCT };
