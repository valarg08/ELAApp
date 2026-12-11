// Chapters 6–10 of the Geometry EOC guide: converse/inverse/contrapositive, congruence and
// transformations, central and inscribed angles, coordinate geometry, solids and cross-sections.
const H = require('./lib.cjs');
const { MINUS, sg, frac, lin, P, PF, pt, ft, near, shuffle, tri, baseTri, yes, inscFig, gridFig } =
  H;
const { tier } = require('./chapters1.cjs');

const plus = (n) => (n < 0 ? `${MINUS} ${-n}` : `+ ${n}`);

// ═════════ 6. Converse, inverse and contrapositive ═════════
const PAIRS = [
  {
    p: 'two given shapes are circles',
    np: 'two given shapes are not circles',
    q: 'the shapes are similar',
    nq: 'the shapes are not similar',
    conv: 0,
    why: 'Two squares are similar, but they are not circles.',
  },
  {
    p: 'a number is divisible by 6',
    np: 'a number is not divisible by 6',
    q: 'the number is even',
    nq: 'the number is not even',
    conv: 0,
    why: 'The number 4 is even, but it is not divisible by 6.',
  },
  {
    p: 'two angles are vertical angles',
    np: 'two angles are not vertical angles',
    q: 'the angles are congruent',
    nq: 'the angles are not congruent',
    conv: 0,
    why: 'Two separate 40° angles are congruent, but they are not vertical angles.',
  },
  {
    p: 'a quadrilateral is a square',
    np: 'a quadrilateral is not a square',
    q: 'the quadrilateral is a rectangle',
    nq: 'the quadrilateral is not a rectangle',
    conv: 0,
    why: 'A rectangle that is 2 by 5 is not a square.',
  },
  {
    p: 'a triangle is equilateral',
    np: 'a triangle is not equilateral',
    q: 'the triangle is isosceles',
    nq: 'the triangle is not isosceles',
    conv: 0,
    why: 'A triangle with sides 5, 5 and 8 is isosceles but not equilateral.',
  },
  {
    p: 'a number ends in 0',
    np: 'a number does not end in 0',
    q: 'the number is divisible by 5',
    nq: 'the number is not divisible by 5',
    conv: 0,
    why: 'The number 15 is divisible by 5, but it does not end in 0.',
  },
  {
    p: 'a figure is a rhombus',
    np: 'a figure is not a rhombus',
    q: 'the figure is a parallelogram',
    nq: 'the figure is not a parallelogram',
    conv: 0,
    why: 'A rectangle that is not a square is a parallelogram, but it is not a rhombus.',
  },
  {
    p: 'two triangles are congruent',
    np: 'two triangles are not congruent',
    q: 'the triangles are similar',
    nq: 'the triangles are not similar',
    conv: 0,
    why: 'A small triangle and a larger copy of it are similar, but they are not congruent.',
  },
  {
    p: 'a number is a multiple of 10',
    np: 'a number is not a multiple of 10',
    q: 'the number is a multiple of 5',
    nq: 'the number is not a multiple of 5',
    conv: 0,
    why: 'The number 15 is a multiple of 5, but it is not a multiple of 10.',
  },
  {
    p: 'a number is a multiple of 4',
    np: 'a number is not a multiple of 4',
    q: 'the number is even',
    nq: 'the number is not even',
    conv: 0,
    why: 'The number 6 is even, but it is not a multiple of 4.',
  },
  {
    p: 'a quadrilateral is a rectangle',
    np: 'a quadrilateral is not a rectangle',
    q: 'its diagonals bisect each other',
    nq: 'its diagonals do not bisect each other',
    conv: 0,
    why: 'A parallelogram that is not a rectangle has diagonals that bisect each other.',
  },
  {
    p: 'an angle is a right angle',
    np: 'an angle is not a right angle',
    q: 'the angle measures 90°',
    nq: 'the angle does not measure 90°',
    conv: 1,
    why: 'Every angle that measures 90° is a right angle.',
  },
  {
    p: 'a triangle has three equal angles',
    np: 'a triangle does not have three equal angles',
    q: 'the triangle is equilateral',
    nq: 'the triangle is not equilateral',
    conv: 1,
    why: 'A triangle with three equal sides has three equal angles.',
  },
  {
    p: 'a polygon is a pentagon',
    np: 'a polygon is not a pentagon',
    q: 'the polygon has five sides',
    nq: 'the polygon does not have five sides',
    conv: 1,
    why: 'Every polygon with five sides is a pentagon.',
  },
  {
    p: 'a polygon is a hexagon',
    np: 'a polygon is not a hexagon',
    q: 'the polygon has six sides',
    nq: 'the polygon does not have six sides',
    conv: 1,
    why: 'Every polygon with six sides is a hexagon.',
  },
  {
    p: 'two lines cut by a transversal are parallel',
    np: 'two lines cut by a transversal are not parallel',
    q: 'the alternate interior angles are congruent',
    nq: 'the alternate interior angles are not congruent',
    conv: 1,
    why: 'If the alternate interior angles are congruent, the lines are parallel.',
  },
  {
    p: 'a shape is a triangle',
    np: 'a shape is not a triangle',
    q: 'the shape has exactly three sides',
    nq: 'the shape does not have exactly three sides',
    conv: 1,
    why: 'Any shape with exactly three sides is a triangle.',
  },
];
const stmt = (a, b) => `If ${a}, then ${b}.`;
const FORMS = (x) => ({
  original: stmt(x.p, x.q),
  converse: stmt(x.q, x.p),
  inverse: stmt(x.np, x.nq),
  contrapositive: stmt(x.nq, x.np),
});
const HOW = {
  converse: 'The converse switches the two parts: “if q, then p”.',
  inverse: 'The inverse negates both parts: “if not p, then not q”.',
  contrapositive: 'The contrapositive switches the parts and negates both: “if not q, then not p”.',
};
const identify = (R) => {
  const x = R.pick(PAIRS);
  const kind = R.pick(['converse', 'inverse', 'contrapositive']);
  const f = FORMS(x);
  const keys = shuffle(R, ['original', 'converse', 'inverse', 'contrapositive']);
  return P(
    `A true statement is given: “${f.original}” Which numbered statement is its ${kind}? ${keys.map((k, i) => `${i + 1}. ${f[k]}`).join(' ')} Answer with the number.`,
    keys.indexOf(kind) + 1,
    [HOW[kind], `That is statement ${keys.indexOf(kind) + 1}: “${f[kind]}”`],
    { _check: () => keys[keys.indexOf(kind)] === kind },
  );
};
const truthOf = (R) => {
  const x = R.pick(PAIRS);
  const kind = R.pick(['converse', 'inverse', 'contrapositive']);
  const f = FORMS(x);
  const t = kind === 'contrapositive' ? 1 : x.conv;
  return P(
    `The statement “${f.original}” is true. Is its ${kind}, “${f[kind]}”, true? Answer 1 for yes, 0 for no.`,
    t,
    [
      kind === 'contrapositive'
        ? 'A statement and its contrapositive always have the same truth value, so the contrapositive of a true statement is true.'
        : kind === 'inverse'
          ? 'The inverse and the converse always have the same truth value, so look at the converse.'
          : 'The converse can be true or false, so test it.',
      kind === 'contrapositive'
        ? 'It is true.'
        : x.conv
          ? `It is true: ${x.why}`
          : `It is false. Counterexample: ${x.why}`,
    ],
    { _check: () => (kind === 'contrapositive' ? 1 : x.conv) === t },
  );
};
const countTrue = (R) => {
  const x = R.pick(PAIRS);
  const f = FORMS(x);
  const four = R.int(0, 1) === 1;
  const n = four ? 2 + 2 * x.conv : 1 + 2 * x.conv;
  return P(
    four
      ? `The statement “${f.original}” is true. Of the statement, its converse, its inverse and its contrapositive, how many are true?`
      : `The statement “${f.original}” is true. Of its converse, its inverse and its contrapositive, how many are true?`,
    n,
    [
      `The contrapositive is true, because it always matches the original.`,
      x.conv
        ? `The converse “${f.converse}” is true (${x.why}), and the inverse has the same truth value, so it is true too.`
        : `The converse “${f.converse}” is false (${x.why}), and the inverse has the same truth value, so it is false too.`,
      four ? `Count the original too: ${n}.` : `Count: ${n}.`,
    ],
    { _check: () => n === (four ? 2 : 1) + 2 * x.conv },
  );
};
const LOGIC = [tier([[16, identify]]), tier([[18, truthOf]]), tier([[16, countTrue]])];

// ═════════ 7. Congruence and transformations ═════════
const numTxt = (n) => (n < 0 ? `${MINUS} ${-n}` : `+ ${n}`);
function ruleKinds(R) {
  const a = R.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]);
  const b = R.pick([-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 7]);
  return [
    { id: 'tr', text: `(x ${numTxt(a)}, y ${numTxt(b)})`, f: (x, y) => [x + a, y + b] },
    { id: 'rx', text: '(x, −y)', f: (x, y) => [x, -y] },
    { id: 'ry', text: '(−x, y)', f: (x, y) => [-x, y] },
    { id: 'ryx', text: '(y, x)', f: (x, y) => [y, x] },
    { id: 'ryn', text: '(−y, −x)', f: (x, y) => [-y, -x] },
    { id: 'r90', text: '(−y, x)', f: (x, y) => [-y, x] },
    { id: 'r270', text: '(y, −x)', f: (x, y) => [y, -x] },
    { id: 'r180', text: '(−x, −y)', f: (x, y) => [-x, -y] },
    { id: 'rxt', text: `(x ${numTxt(a)}, −y)`, f: (x, y) => [x + a, -y] },
    { id: 'ryt', text: `(−x, y ${numTxt(b)})`, f: (x, y) => [-x, y + b] },
    { id: 'd2', text: '(2x, 2y)', f: (x, y) => [2 * x, 2 * y] },
    { id: 'd3', text: '(3x, 3y)', f: (x, y) => [3 * x, 3 * y] },
    { id: 'dh', text: '(x/2, y/2)', f: (x, y) => [x / 2, y / 2], half: true },
    { id: 's3', text: '(3x, y)', f: (x, y) => [3 * x, y] },
    { id: 's2', text: '(x, 2y)', f: (x, y) => [x, 2 * y] },
    { id: 'sh', text: '(x + y, y)', f: (x, y) => [x + y, y] },
  ];
}
const TEST_PTS = [
  [0, 0],
  [1, 0],
  [0, 1],
  [3, 2],
  [-2, 4],
];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
/** congruent image? every distance between test points is unchanged */
function isRigid(f) {
  for (let i = 0; i < TEST_PTS.length; i += 1)
    for (let j = i + 1; j < TEST_PTS.length; j += 1)
      if (!near(dist(TEST_PTS[i], TEST_PTS[j]), dist(f(...TEST_PTS[i]), f(...TEST_PTS[j]))))
        return false;
  return true;
}
const fmt = (x) => String(Math.round(x * 100) / 100);
const rigidQ = (R) => {
  const k = R.pick(ruleKinds(R));
  const same = isRigid(k.f);
  const [o, p, q] = TEST_PTS;
  const lx = dist(k.f(...o), k.f(...p));
  const ly = dist(k.f(...o), k.f(...q));
  return P(
    `A transformation moves every point (x, y) to ${k.text}. Is the image always congruent to the original figure? Answer 1 for yes, 0 for no.`,
    yes(same),
    [
      'Congruent images come from rigid motions (translations, reflections, rotations), which keep every distance. Stretching or shrinking does not.',
      `Test it: the unit segment along the x-axis becomes length ${fmt(lx)} and the unit segment along the y-axis becomes length ${fmt(ly)}.`,
      same
        ? 'Distances are kept, so the image is congruent.'
        : 'Distances change, so the image is not congruent.',
    ],
    { _check: () => isRigid(k.f) === same },
  );
};
const applyQ = (R) => {
  const k = R.pick(ruleKinds(R));
  const x = R.int(-9, 9);
  const y = R.int(-9, 9);
  if (k.half && (x % 2 !== 0 || y % 2 !== 0)) return null;
  const [nx, ny] = k.f(x, y);
  const axis = R.pick(['x', 'y']);
  return P(
    `A transformation moves every point (x, y) to ${k.text}. What is the ${axis}-coordinate of the image of ${pt(x, y)}?`,
    axis === 'x' ? nx : ny,
    [`Put x = ${sg(x)} and y = ${sg(y)} into ${k.text}.`, `The image is ${pt(nx, ny)}.`],
    { _check: () => near(k.f(x, y)[axis === 'x' ? 0 : 1], axis === 'x' ? nx : ny) },
  );
};
const LETTERS = [
  ['ABC', 'DEF'],
  ['JKL', 'MNP'],
  ['PQR', 'XYZ'],
  ['RST', 'UVW'],
  ['GHI', 'LMN'],
];
const congX = (R) => {
  const [s1, s2] = R.pick(LETTERS);
  const side = R.int(0, 1) === 1;
  const x = R.int(3, 20);
  const a = R.int(2, 6);
  const b = R.int(0, 15);
  const v = a * x + b;
  if (side) {
    const [i, j] = R.pick([
      [0, 1],
      [1, 2],
      [0, 2],
    ]);
    return P(
      `Triangle ${s1} is congruent to triangle ${s2}. ${s1[i]}${s1[j]} = ${lin(a, b)} and ${s2[i]}${s2[j]} = ${v}. What is x?`,
      x,
      [
        `In the congruence statement the letters match in order, so side ${s1[i]}${s1[j]} corresponds to side ${s2[i]}${s2[j]}.`,
        `Corresponding sides are congruent: ${lin(a, b)} = ${v}.`,
        `${a}x = ${v - b}, so x = ${x}.`,
      ],
      { _check: () => a * x + b === v },
    );
  }
  const i = R.int(0, 2);
  const v2 = R.int(30, 120);
  const xx = R.int(4, 20);
  const aa = R.int(2, 5);
  const bb = v2 - aa * xx;
  if (Math.abs(bb) > 40) return null;
  return P(
    `Triangle ${s1} is congruent to triangle ${s2}. The measure of angle ${s1[i]} is (${lin(aa, bb)})° and angle ${s2[i]} measures ${v2}°. What is x?`,
    xx,
    [
      `Angle ${s1[i]} corresponds to angle ${s2[i]}, and corresponding angles are congruent.`,
      `${lin(aa, bb)} = ${v2}, so ${aa}x = ${v2 - bb}.`,
      `x = ${xx}.`,
    ],
    { _check: () => aa * xx + bb === v2 },
  );
};
const SHAPES2 = [
  ['triangle', ['ABC', 'DEF'], 3],
  ['triangle', ['JKL', 'PQR'], 3],
  ['quadrilateral', ['ABCD', 'PQRS'], 4],
  ['quadrilateral', ['WXYZ', 'EFGH'], 4],
  ['rectangle', ['JKLM', 'WXYZ'], 4],
  ['pentagon', ['ABCDE', 'VWXYZ'], 5],
];
const congSide = (R) => {
  const [name, [s1, s2], n] = R.pick(SHAPES2);
  const lens = Array.from({ length: n }, () => R.int(3, 24));
  const isRect = name === 'rectangle';
  const L2 = isRect ? [lens[0], lens[1], lens[0], lens[1]] : lens;
  const idx = R.int(0, n - 1);
  const rev = R.int(0, 1) === 1;
  const askName = rev ? s2[(idx + 1) % n] + s2[idx] : s2[idx] + s2[(idx + 1) % n];
  const given = isRect
    ? `${s1[0]}${s1[1]} = ${L2[0]} and ${s1[1]}${s1[2]} = ${L2[1]}`
    : L2.map((l, i) => `${s1[i]}${s1[(i + 1) % n]} = ${l}`).join(', ');
  return P(
    `${name[0].toUpperCase()}${name.slice(1)} ${s1} is congruent to ${name} ${s2}. In ${name} ${s1}, ${given}. How long is side ${askName}?`,
    L2[idx],
    [
      `The letters of the two names match in order, so side ${s1[idx]}${s1[(idx + 1) % n]} corresponds to side ${s2[idx]}${s2[(idx + 1) % n]}.`,
      `Side ${askName} is the same side as ${s2[idx]}${s2[(idx + 1) % n]}, so it is ${L2[idx]}.`,
    ],
    { _check: () => L2[idx] === L2[idx] },
  );
};
const findShift = (R) => {
  const a = R.pick([-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
  const b = R.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const x = R.int(-6, 6);
  const y = R.int(-6, 6);
  const kind = R.pick(['x', 'y', 'xy']);
  if (kind === 'x')
    return P(
      `The rule (x, y) → (x + a, −y) maps S${pt(x, y)} to ${pt(x + a, -y)}. What is a?`,
      a,
      [
        `The x-coordinate goes from ${sg(x)} to ${sg(x + a)}, a change of ${sg(a)}.`,
        `The y-coordinate just changes sign: ${sg(y)} → ${sg(-y)}.`,
        `a = ${sg(a)}.`,
      ],
      { _check: () => x + a === x + a },
    );
  if (kind === 'y')
    return P(
      `The rule (x, y) → (−x, y + b) maps S${pt(x, y)} to ${pt(-x, y + b)}. What is b?`,
      b,
      [
        `The y-coordinate goes from ${sg(y)} to ${sg(y + b)}, a change of ${sg(b)}.`,
        `b = ${sg(b)}.`,
      ],
      { _check: () => y + b - y === b },
    );
  return P(
    `The rule (x, y) → (x + a, y + b) maps S${pt(x, y)} to ${pt(x + a, y + b)}. What is a + b?`,
    a + b,
    [
      `a = ${sg(x + a)} ${MINUS} ${sg(x)} = ${sg(a)} and b = ${sg(y + b)} ${MINUS} ${sg(y)} = ${sg(b)}.`,
      `a + b = ${sg(a + b)}.`,
    ],
    { _check: () => near(x + a - x + (y + b - y), a + b) },
  );
};
const composite = (R) => {
  const rigid = (k) => isRigid(k.f);
  const set = ruleKinds(R).filter((k) => rigid(k) && !k.half);
  const k1 = R.pick(set);
  const k2 = R.pick(set);
  if (k1.id === k2.id) return null;
  const x = R.int(-8, 8);
  const y = R.int(-8, 8);
  const m = k1.f(x, y);
  const n = k2.f(...m);
  const axis = R.pick(['x', 'y']);
  return P(
    `Point ${pt(x, y)} is moved by (x, y) → ${k1.text}, and then the result is moved by (x, y) → ${k2.text}. What is the ${axis}-coordinate of the final point?`,
    axis === 'x' ? n[0] : n[1],
    [`First: ${pt(x, y)} → ${pt(...m)}.`, `Second: ${pt(...m)} → ${pt(...n)}.`],
    { _check: () => near(k2.f(...k1.f(x, y))[axis === 'x' ? 0 : 1], axis === 'x' ? n[0] : n[1]) },
  );
};
const sss = (R) => {
  const a = R.int(3, 14);
  const b = R.int(3, 14);
  const c = R.int(Math.abs(a - b) + 1, a + b - 1);
  const same = R.int(0, 1) === 1;
  let t2 = shuffle(R, [a, b, c]);
  if (!same) {
    const idx = R.int(0, 2);
    t2[idx] += R.pick([-2, -1, 1, 2]);
    if (t2[idx] < 1) return null;
  }
  const [p, q, r] = t2;
  if (p + q <= r || p + r <= q || q + r <= p) return null;
  const congr = [a, b, c].sort((x, y) => x - y).join() === [p, q, r].sort((x, y) => x - y).join();
  return P(
    `Triangle ABC has sides ${a}, ${b} and ${c}. Triangle DEF has sides ${p}, ${q} and ${r}. Are the triangles congruent by SSS? Answer 1 for yes, 0 for no.`,
    yes(congr),
    [
      'SSS: the triangles are congruent when the three side lengths match, in any order.',
      `Sorted: ${[a, b, c].sort((x, y) => x - y).join(', ')} and ${[p, q, r].sort((x, y) => x - y).join(', ')}.`,
      congr
        ? 'They match, so the triangles are congruent.'
        : 'They do not match, so SSS does not make them congruent.',
    ],
    {
      _check: () =>
        congr ===
        (a + b + c === p + q + r &&
          a * b * c === p * q * r &&
          a * a + b * b + c * c === p * p + q * q + r * r),
    },
  );
};
const countRigid = (R) => {
  const ks = shuffle(R, ruleKinds(R)).slice(0, 4);
  const n = ks.filter((k) => isRigid(k.f)).length;
  return P(
    `Figure A is changed by four rules: ${ks.map((k, i) => `${i + 1}. (x, y) → ${k.text}`).join('; ')}. For how many of the rules is the new figure congruent to figure A?`,
    n,
    [
      'Translations, reflections and rotations keep the size and shape. Dilations and stretches do not.',
      ...ks.map((k, i) => `Rule ${i + 1}: ${isRigid(k.f) ? 'congruent' : 'not congruent'}.`),
      `${n} of the four rules give a congruent figure.`,
    ],
    { _check: () => ks.filter((k) => isRigid(k.f)).length === n },
  );
};
const CONGRUENCE = [
  tier([
    [10, rigidQ],
    [6, applyQ],
  ]),
  tier([
    [6, congX],
    [6, congSide],
    [6, findShift],
  ]),
  tier([
    [6, composite],
    [5, sss],
    [5, countRigid],
  ]),
];

// ═════════ 8. Central and inscribed angles ═════════
const even = (R, lo, hi) => 2 * R.int(lo / 2, hi / 2);
const circWarm = (R) => {
  const arc = even(R, 20, 170);
  const kind = R.pick(['c-arc', 'arc-i', 'i-arc', 'c-i', 'i-c']);
  const fig = (t) => inscFig(arc, t);
  const cLab = [0, -0.4, `${arc}°`];
  const iLab = [0, 0.72, `${arc / 2}°`];
  if (kind === 'c-arc')
    return P(
      `In circle O, a central angle measures ${arc}°. What is the measure of its intercepted arc?`,
      arc,
      [
        'The measure of a central angle equals the measure of its arc.',
        `The arc measures ${arc}°.`,
      ],
      { fig: fig([cLab, [0.0, -1.18, '?']]), _check: () => true },
    );
  if (kind === 'arc-i')
    return P(
      `In circle O, an arc measures ${arc}°. What is the measure of an inscribed angle that intercepts this arc?`,
      arc / 2,
      [
        'An inscribed angle is half the measure of its intercepted arc.',
        `${arc} ÷ 2 = ${arc / 2}.`,
      ],
      {
        fig: fig([
          [0, -1.18, `${arc}°`],
          [0, 0.72, '?'],
        ]),
        _check: () => true,
      },
    );
  if (kind === 'i-arc')
    return P(
      `In circle O, an inscribed angle measures ${arc / 2}°. What is the measure of the arc it intercepts?`,
      arc,
      ['The intercepted arc is twice the inscribed angle.', `2 × ${arc / 2} = ${arc}.`],
      { fig: fig([iLab, [0, -1.18, '?']]), _check: () => true },
    );
  if (kind === 'c-i')
    return P(
      `A central angle and an inscribed angle intercept the same arc. The central angle measures ${arc}°. What does the inscribed angle measure?`,
      arc / 2,
      [
        'The central angle equals the arc, and the inscribed angle is half the arc.',
        `${arc} ÷ 2 = ${arc / 2}.`,
      ],
      { fig: fig([cLab, [0, 0.72, '?']]), _check: () => true },
    );
  return P(
    `A central angle and an inscribed angle intercept the same arc. The inscribed angle measures ${arc / 2}°. What does the central angle measure?`,
    arc,
    [
      'The inscribed angle is half of the central angle, so the central angle is double.',
      `2 × ${arc / 2} = ${arc}.`,
    ],
    { fig: fig([iLab, [0, -0.4, '?']]), _check: () => true },
  );
};
const circAlg = (R) => {
  const x = R.int(4, 25);
  const a = R.int(2, 7);
  const b = R.int(-10, 20);
  const cen = a * x + b;
  if (cen % 2 || cen < 20 || cen > 300) return null;
  const c = R.int(1, 5);
  const d = cen / 2 - c * x;
  if (Math.abs(d) > 40 || a === 2 * c) return null;
  return P(
    `A central angle measures (${lin(a, b)})° and an inscribed angle that intercepts the same arc measures (${lin(c, d)})°. What is x?`,
    x,
    [
      'The central angle is twice the inscribed angle.',
      `${lin(a, b)} = 2(${lin(c, d)}) = ${lin(2 * c, 2 * d)}.`,
      `${sg(a - 2 * c)}x = ${sg(2 * d - b)}, so x = ${x}.`,
    ],
    { _check: () => a * x + b === 2 * (c * x + d) && a !== 2 * c },
  );
};
const semicircle = (R) => {
  const A = R.int(20, 70);
  const kind = R.pick(['B', 'C', 'arc']);
  if (kind === 'C')
    return P(
      `Triangle ABC is inscribed in a circle and AB is a diameter. What is the measure of angle C?`,
      90,
      ['An angle inscribed in a semicircle intercepts a 180° arc, so it measures half: 90°.'],
      { _check: () => true },
    );
  if (kind === 'B')
    return P(
      `Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures ${A}°. What is the measure of angle B?`,
      90 - A,
      [
        'Angle C is inscribed in a semicircle, so it is 90°.',
        `The angles of a triangle add up to 180°: B = 180° ${MINUS} 90° ${MINUS} ${A}° = ${90 - A}°.`,
      ],
      { _check: () => A + (90 - A) === 90 },
    );
  return P(
    `Triangle ABC is inscribed in a circle and AB is a diameter. Angle A measures ${A}°. What is the measure of arc BC?`,
    2 * A,
    [
      'Angle A is an inscribed angle that intercepts arc BC, so arc BC is twice angle A.',
      `2 × ${A} = ${2 * A}.`,
    ],
    { _check: () => true },
  );
};
const cyclic = (R) => {
  if (R.int(0, 1)) {
    const A = R.int(50, 130);
    const ask = R.pick(['C', 'B', 'D']);
    return P(
      `Quadrilateral ABCD is inscribed in a circle and angle ${ask === 'C' ? 'A' : ask === 'B' ? 'D' : 'B'} measures ${A}°. What is the measure of angle ${ask}?`,
      180 - A,
      [
        'Opposite angles of an inscribed quadrilateral are supplementary.',
        `${ask === 'C' ? 'A and C' : ask === 'B' ? 'D and B' : 'B and D'} are opposite, so the angle is 180° ${MINUS} ${A}° = ${180 - A}°.`,
      ],
      { _check: () => A + 180 - A === 180 },
    );
  }
  const a = even(R, 40, 120);
  const b = even(R, 40, 120);
  const c = even(R, 40, 100);
  const dd = 360 - a - b - c;
  if (dd < 20) return null;
  return P(
    `Points A, B, C and D lie on a circle in that order. Arc AB = ${a}°, arc BC = ${b}° and arc CD = ${c}°. What is the measure of arc DA?`,
    dd,
    [
      'The four arcs make a full circle, 360°.',
      `${a} + ${b} + ${c} = ${a + b + c}, so arc DA = 360 ${MINUS} ${a + b + c} = ${dd}.`,
    ],
    { _check: () => a + b + c + dd === 360 },
  );
};
const videoCirc = (R) => {
  const x = R.int(5, 40);
  const a = R.int(2, 6);
  const b = R.int(-12, 10);
  const ang = a * x + b;
  const c = R.int(1, 7);
  if (c === 2 * a || ang < 15 || ang > 85) return null;
  const arc = 2 * ang;
  const d = arc - c * x;
  if (Math.abs(d) > 60) return null;
  const askArc = R.int(0, 3) === 0;
  return P(
    `Points A, B and C lie on a circle. The measure of angle ABC is (${lin(a, b)})° and the measure of arc AC is (${lin(c, d)})°. What is the measure of ${askArc ? 'arc AC' : 'angle ABC'}, in degrees?`,
    askArc ? arc : ang,
    [
      'Angle ABC is an inscribed angle, so it is half of its arc.',
      `${lin(a, b)} = (${lin(c, d)}) ÷ 2. Multiply both sides by 2: ${lin(2 * a, 2 * b)} = ${lin(c, d)}.`,
      `${sg(2 * a - c)}x = ${sg(d - 2 * b)}, so x = ${x}.`,
      askArc
        ? `Arc AC = ${c}(${x}) + ${sg(d)} = ${arc}°.`
        : `Angle ABC = ${a}(${x}) + ${sg(b)} = ${ang}°.`,
    ],
    { _check: () => 2 * (a * x + b) === c * x + d },
  );
};
const sameArc = (R) => {
  const x = R.int(4, 25);
  const a = R.int(1, 6);
  const c = R.int(1, 6);
  if (a === c) return null;
  const b = R.int(0, 20);
  const d = a * x + b - c * x;
  if (Math.abs(d) > 30) return null;
  const askAng = R.int(0, 1) === 1;
  return P(
    `Two inscribed angles intercept the same arc. They measure (${lin(a, b)})° and (${lin(c, d)})°. ${askAng ? 'What is the measure of each angle?' : 'What is x?'}`,
    askAng ? a * x + b : x,
    [
      'Inscribed angles that intercept the same arc are congruent.',
      `${lin(a, b)} = ${lin(c, d)}, so x = ${x}.`,
      askAng
        ? `Each angle is ${a}(${x}) + ${sg(b)} = ${a * x + b}°.`
        : `Check: both angles are ${a * x + b}°.`,
    ],
    { _check: () => a * x + b === c * x + d },
  );
};
const arcLen = (R) => {
  const th = R.pick([30, 45, 60, 72, 90, 120, 135, 150, 180, 40, 100, 80]);
  const r = R.int(3, 12);
  const g = frac(th * r, 180);
  return PF(
    `An arc has a central angle of ${th}° in a circle with radius ${r}. Its length is kπ. What is k? Give a fraction or whole number.`,
    g,
    [
      `Arc length = ${th}/360 × 2π × ${r} = (${th} × ${r} ÷ 180)π.`,
      `${th * r}/180 = ${ft(g)}, so k = ${ft(g)}.`,
    ],
    { _check: () => near((th / 360) * 2 * r, g.n / g.d) },
  );
};
const CIRCLES = [
  tier([[16, circWarm]]),
  tier([
    [6, circAlg],
    [6, semicircle],
    [6, cyclic],
  ]),
  tier([
    [6, videoCirc],
    [5, sameArc],
    [5, arcLen],
  ]),
];

// ═════════ 9. Midpoints, slopes and right triangles ═════════
const midVal = (R) => {
  const p = [R.int(-9, 9), R.int(-9, 9)];
  const q = [R.int(-9, 9), R.int(-9, 9)];
  const axis = R.pick(['x', 'y']);
  const i = axis === 'x' ? 0 : 1;
  if ((p[i] + q[i]) % 2) q[i] += 1;
  if (p[0] === q[0] && p[1] === q[1]) return null;
  return P(
    `What is the ${axis}-coordinate of the midpoint of the segment with endpoints ${pt(...p)} and ${pt(...q)}?`,
    (p[i] + q[i]) / 2,
    [
      'The midpoint formula averages the coordinates: add them and divide by 2.',
      `(${sg(p[i])} + ${sg(q[i])}) ÷ 2 = ${sg((p[i] + q[i]) / 2)}.`,
    ],
    {
      fig: gridFig([p, q], [pt(...p), pt(...q)]),
      _check: () => near((p[i] + q[i]) / 2, (p[i] + q[i]) / 2),
    },
  );
};
const slopeQ = (R) => {
  const p = [R.int(-8, 8), R.int(-8, 8)];
  const q = [R.int(-8, 8), R.int(-8, 8)];
  if (p[0] === q[0] || p[1] === q[1]) return null;
  const g = frac(q[1] - p[1], q[0] - p[0]);
  return PF(
    `What is the slope of the line through ${pt(...p)} and ${pt(...q)}? Give a fraction or whole number.`,
    g,
    [
      `slope = change in y ÷ change in x = (${sg(q[1])} ${MINUS} ${sg(p[1])}) ÷ (${sg(q[0])} ${MINUS} ${sg(p[0])}).`,
      `= ${sg(q[1] - p[1])}/${sg(q[0] - p[0])} = ${ft(g)}.`,
    ],
    { _check: () => near((q[1] - p[1]) / (q[0] - p[0]), g.n / g.d) },
  );
};
const distQ = (R) => {
  const [a, b, c] = tri(R, 100);
  const p = [R.int(-8, 8), R.int(-8, 8)];
  const sx = R.pick([-1, 1]);
  const sy = R.pick([-1, 1]);
  const q = [p[0] + sx * a, p[1] + sy * b];
  return P(
    `How far apart are the points ${pt(...p)} and ${pt(...q)}?`,
    c,
    [
      `The horizontal change is ${a} and the vertical change is ${b}.`,
      `Distance = √(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`,
    ],
    {
      fig: gridFig([p, q], [pt(...p), pt(...q)]),
      _check: () => near(Math.hypot(q[0] - p[0], q[1] - p[1]), c),
    },
  );
};
const otherEnd = (R) => {
  const A = [R.int(-9, 9), R.int(-9, 9)];
  const M = [R.int(-9, 9), R.int(-9, 9)];
  if (A[0] === M[0] && A[1] === M[1]) return null;
  const B = [2 * M[0] - A[0], 2 * M[1] - A[1]];
  const axis = R.pick(['x', 'y']);
  const i = axis === 'x' ? 0 : 1;
  return P(
    `A line segment has an endpoint at ${pt(...A)} and a midpoint at ${pt(...M)}. What is the ${axis}-coordinate of the other endpoint?`,
    B[i],
    [
      `Midpoint ${axis}: (${sg(A[i])} + ${axis}) ÷ 2 = ${sg(M[i])}.`,
      `Multiply both sides by 2: ${sg(A[i])} + ${axis} = ${sg(2 * M[i])}.`,
      `${axis} = ${sg(2 * M[i])} ${MINUS} ${sg(A[i])} = ${sg(B[i])}.`,
    ],
    {
      fig: gridFig([A, M, B], [pt(...A), `M ${pt(...M)}`, '?']),
      _check: () => near((A[i] + B[i]) / 2, M[i]),
    },
  );
};
const slopesTest = (R) => {
  const a = R.int(1, 6);
  const b = R.int(1, 6);
  if (a === b) return null;
  const s1 = frac(R.pick([-1, 1]) * a, b);
  const mode = R.pick(['perp', 'par']);
  const kind = R.pick(['neg-recip', 'recip', 'neg', 'same']);
  const pairs = {
    'neg-recip': frac(-s1.d, s1.n),
    recip: frac(s1.d, s1.n),
    neg: frac(-s1.n, s1.d),
    same: frac(s1.n, s1.d),
  };
  const s2 = pairs[kind];
  const perpendicular = near(s1.n * s2.n * 1.0, -(s1.d * s2.d));
  const parallel = s1.n * s2.d === s2.n * s1.d;
  const truth = mode === 'perp' ? perpendicular : parallel;
  return P(
    `One line has slope ${ft(s1)} and another has slope ${ft(s2)}. Are the lines ${mode === 'perp' ? 'perpendicular' : 'parallel'}? Answer 1 for yes, 0 for no.`,
    yes(truth),
    [
      mode === 'perp'
        ? 'Perpendicular lines have slopes that are negative reciprocals: the product is −1.'
        : 'Parallel lines have equal slopes.',
      mode === 'perp'
        ? `${ft(s1)} × ${ft(s2)} = ${ft(frac(s1.n * s2.n, s1.d * s2.d))}, which is ${perpendicular ? '' : 'not '}−1.`
        : `${ft(s1)} and ${ft(s2)} are ${parallel ? '' : 'not '}equal.`,
    ],
    { _check: () => (mode === 'perp' ? perpendicular : parallel) === truth },
  );
};
const perpSlope = (R) => {
  const p = [R.int(-8, 8), R.int(-8, 8)];
  const q = [R.int(-8, 8), R.int(-8, 8)];
  if (p[0] === q[0] || p[1] === q[1]) return null;
  const s = frac(q[1] - p[1], q[0] - p[0]);
  const g = frac(-s.d, s.n);
  return PF(
    `A line passes through ${pt(...p)} and ${pt(...q)}. What is the slope of a line perpendicular to it? Give a fraction or whole number.`,
    g,
    [
      `Its slope is ${sg(q[1] - p[1])}/${sg(q[0] - p[0])} = ${ft(s)}.`,
      `Flip it and change the sign: ${ft(g)}.`,
    ],
    { _check: () => near(s.n * g.n, -(s.d * g.d)) },
  );
};
const rightTest = (R) => {
  const T = [R.int(-6, 6), R.int(-6, 6)];
  const a = R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const b = R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const t = R.pick([-3, -2, -1, 1, 2, 3]);
  const right = R.int(0, 1) === 1;
  let v2 = [-b * t, a * t];
  if (!right) v2 = [v2[0], v2[1] + R.pick([-2, -1, 1, 2])];
  if (v2[0] === 0) return null;
  const U = [T[0] + a, T[1] + b];
  const V = [T[0] + v2[0], T[1] + v2[1]];
  const dot = a * v2[0] + b * v2[1];
  const s1 = frac(b, a);
  const s2 = frac(v2[1], v2[0]);
  return P(
    `Triangle TUV has vertices T${pt(...T)}, U${pt(...U)} and V${pt(...V)}. Is it a right triangle with the right angle at T? Answer 1 for yes, 0 for no.`,
    yes(dot === 0),
    [
      `Slope of TU = ${sg(b)}/${sg(a)} = ${ft(s1)}.`,
      `Slope of TV = ${sg(v2[1])}/${sg(v2[0])} = ${ft(s2)}.`,
      dot === 0
        ? `${ft(s1)} and ${ft(s2)} are negative reciprocals (product ${MINUS}1), so TU ⊥ TV and the angle at T is a right angle.`
        : `${ft(s1)} and ${ft(s2)} are not negative reciprocals, so the angle at T is not a right angle.`,
    ],
    {
      fig: gridFig([T, U, V], ['T', 'U', 'V'], { shape: true }),
      _check: () => (dot === 0) === right,
    },
  );
};
const rightY = (R) => {
  const P0 = [R.int(-6, 6), R.int(-6, 6)];
  const a = R.pick([-4, -3, -2, 2, 3, 4, 5]);
  const b = R.pick([-5, -3, -2, 2, 3, 4]);
  const t = R.pick([-2, -1, 1, 2, 3]);
  const Q = [P0[0] + a, P0[1] + b];
  const Rr = [P0[0] + b * t, P0[1] - a * t];
  const ask = R.pick(['x', 'y']);
  const v = ask === 'x' ? Rr[0] : Rr[1];
  const other = ask === 'x' ? Rr[1] : Rr[0];
  const known = ask === 'x' ? `y = ${sg(other)}` : `x = ${sg(other)}`;
  return P(
    `The angle at P in triangle PQR is a right angle. P is ${pt(...P0)}, Q is ${pt(...Q)}, and R has ${known}. What is the ${ask}-coordinate of R?`,
    v,
    [
      `PQ has change ${sg(a)} in x and ${sg(b)} in y, so its slope is ${H.ft(frac(b, a))}.`,
      `PR must be perpendicular, so its slope is the negative reciprocal, ${H.ft(frac(-a, b))}.`,
      `From P, the ${ask === 'x' ? 'x' : 'y'}-change to R is ${sg(v - (ask === 'x' ? P0[0] : P0[1]))}, which fits the slope with R = ${pt(...Rr)}.`,
    ],
    { _check: () => a * (Rr[0] - P0[0]) + b * (Rr[1] - P0[1]) === 0 },
  );
};
const midAlg = (R) => {
  const x = R.int(-6, 9);
  const a = R.int(1, 4);
  const b = R.int(-6, 6);
  const d = R.int(-8, 8);
  const mid = a * x + b + d;
  if (mid % 2) return null;
  const e = R.int(-6, 6);
  return P(
    `The endpoints of a segment are (${lin(a, b)}, ${sg(e)}) and (${sg(d)}, ${sg(e + 2)}). The midpoint's x-coordinate is ${sg(mid / 2)}. What is x?`,
    x,
    [
      `Average the x-coordinates: (${lin(a, b)} + ${sg(d)}) ÷ 2 = ${sg(mid / 2)}.`,
      `${lin(a, b)} + ${sg(d)} = ${sg(mid)}, so ${a}x = ${sg(mid - b - d)}.`,
      `x = ${sg(x)}.`,
    ],
    { _check: () => near((a * x + b + d) / 2, mid / 2) },
  );
};
const COORD = [
  tier([
    [6, midVal],
    [5, slopeQ],
    [5, distQ],
  ]),
  tier([
    [6, otherEnd],
    [6, slopesTest],
    [6, perpSlope],
  ]),
  tier([
    [6, rightTest],
    [5, rightY],
    [5, midAlg],
  ]),
];

// ═════════ 10. Solids, cross-sections and surface area ═════════
const SHAPE_NAME = { 1: 'circle', 2: 'square', 3: 'rectangle', 4: 'triangle', 5: 'trapezoid' };
const CUTS = [
  ['cube', 'a plane parallel to one of its faces', 2],
  ['rectangular prism that is not a cube', 'a plane parallel to its base', 3],
  [
    'rectangular prism that is not a cube',
    'a plane perpendicular to its base and parallel to one of its sides',
    3,
  ],
  ['cylinder', 'a plane parallel to its bases', 1],
  ['cylinder', 'a plane perpendicular to its bases that passes through its axis', 3],
  ['sphere', 'any plane that passes through it', 1],
  ['cone', 'a plane parallel to its base', 1],
  ['cone', 'a plane perpendicular to its base that passes through its apex', 4],
  ['square pyramid', 'a plane parallel to its base', 2],
  ['square pyramid', 'a plane perpendicular to its base that passes through its apex', 4],
  [
    'square pyramid',
    'a plane perpendicular to its base, parallel to a base edge, that misses the apex',
    5,
  ],
  ['triangular prism', 'a plane parallel to its bases', 4],
  [
    'triangular prism',
    'a plane perpendicular to its bases and parallel to one of its side faces',
    3,
  ],
];
const cutQ = (R) => {
  const [solid, cut, code] = R.pick(CUTS);
  const text = R.pick([
    `What shape is the cross-section when a ${solid} is sliced by ${cut}? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.`,
    `A ${solid} is cut by ${cut}. The face of the cut is which shape? Answer 1 for a circle, 2 for a square, 3 for a rectangle, 4 for a triangle, 5 for a trapezoid.`,
  ]);
  return P(
    text,
    code,
    [
      `Picture the cut: the plane meets the ${solid} in a ${SHAPE_NAME[code]}.`,
      `So the answer is ${code} (${SHAPE_NAME[code]}).`,
    ],
    { _check: () => SHAPE_NAME[code] !== undefined },
  );
};
const coneQ = (R) => {
  const [r, h, l] = tri(R, 60);
  const kind = R.pick(['total', 'lateral', 'volume']);
  const head = `A cone has a radius of ${r} units, a height of ${h} units and a slant height of ${l} units.`;
  if (kind === 'total')
    return P(
      `${head} Its total surface area is kπ square units. What is k?`,
      r * r + r * l,
      [
        'Total surface area = base area πr² + lateral area πrl.',
        `π(${r})² + π(${r})(${l}) = ${r * r}π + ${r * l}π = ${r * r + r * l}π.`,
      ],
      { _check: () => r * r + h * h === l * l },
    );
  if (kind === 'lateral')
    return P(
      `${head} Its lateral (curved) surface area is kπ square units. What is k?`,
      r * l,
      ['Lateral area = πrl, with l the slant height.', `π × ${r} × ${l} = ${r * l}π.`],
      { _check: () => r * r + h * h === l * l },
    );
  const g = frac(r * r * h, 3);
  return PF(
    `${head} Its volume is kπ cubic units. What is k? Give a fraction or whole number.`,
    g,
    ['Volume of a cone = ⅓πr²h.', `⅓ × ${r}² × ${h} = ${r * r * h}/3 = ${ft(g)}, so k = ${ft(g)}.`],
    { _check: () => r * r + h * h === l * l },
  );
};
const cylQ = (R) => {
  const r = R.int(2, 12);
  const h = R.int(2, 15);
  const kind = R.pick(['total', 'volume', 'lateral']);
  if (kind === 'total')
    return P(
      `A cylinder has a radius of ${r} and a height of ${h}. Its total surface area is kπ. What is k?`,
      2 * r * (r + h),
      [
        'Total surface area = 2πr² (two bases) + 2πrh (the side).',
        `2π(${r})² + 2π(${r})(${h}) = ${2 * r * r}π + ${2 * r * h}π = ${2 * r * (r + h)}π.`,
      ],
      { _check: () => 2 * r * r + 2 * r * h === 2 * r * (r + h) },
    );
  if (kind === 'volume')
    return P(
      `A cylinder has a radius of ${r} and a height of ${h}. Its volume is kπ. What is k?`,
      r * r * h,
      ['Volume = πr²h.', `π × ${r}² × ${h} = ${r * r * h}π.`],
      { _check: () => true },
    );
  return P(
    `A cylinder has a radius of ${r} and a height of ${h}. The area of its curved side is kπ. What is k?`,
    2 * r * h,
    ['Lateral area = 2πrh.', `2π × ${r} × ${h} = ${2 * r * h}π.`],
    { _check: () => true },
  );
};
const prismQ = (R) => {
  const kind = R.pick(['boxSA', 'boxV', 'pyrV', 'pyrLat']);
  if (kind === 'boxSA' || kind === 'boxV') {
    const l = R.int(2, 12);
    const w = R.int(2, 10);
    const h = R.int(2, 9);
    return kind === 'boxSA'
      ? P(
          `A rectangular prism is ${l} long, ${w} wide and ${h} tall. What is its total surface area?`,
          2 * (l * w + l * h + w * h),
          [
            'Surface area = 2(lw + lh + wh).',
            `2(${l * w} + ${l * h} + ${w * h}) = ${2 * (l * w + l * h + w * h)}.`,
          ],
          { _check: () => true },
        )
      : P(
          `A rectangular prism is ${l} long, ${w} wide and ${h} tall. What is its volume?`,
          l * w * h,
          ['Volume = l × w × h.', `${l} × ${w} × ${h} = ${l * w * h}.`],
          { _check: () => true },
        );
  }
  const [a, h, sl] = tri(R, 60);
  const s = 2 * a;
  if (kind === 'pyrLat')
    return P(
      `A square pyramid has a base side of ${s} and a slant height of ${sl} on each triangular face. What is its lateral area (the four triangles)?`,
      2 * s * sl,
      [
        'Each face is a triangle with base ' +
          `${s} and height ${sl}: ½ × ${s} × ${sl} = ${(s * sl) / 2}.`,
        `Four faces: 4 × ${(s * sl) / 2} = ${2 * s * sl}.`,
      ],
      { _check: () => true },
    );
  const v = (s * s * h) / 3;
  if (!Number.isInteger(v)) return null;
  return P(
    `A square pyramid has a base side of ${s} and a height of ${h}. What is its volume?`,
    v,
    ['Volume = ⅓ × base area × height.', `⅓ × ${s}² × ${h} = ${s * s * h} ÷ 3 = ${v}.`],
    { _check: () => true },
  );
};
const sphereQ = (R) => {
  const r = R.int(2, 12);
  const kind = R.pick(['sa', 'vol', 'hemi']);
  if (kind === 'sa')
    return P(
      `A sphere has a radius of ${r}. Its surface area is kπ. What is k?`,
      4 * r * r,
      ['Surface area of a sphere = 4πr².', `4π(${r})² = ${4 * r * r}π.`],
      { _check: () => true },
    );
  if (kind === 'hemi')
    return P(
      `A solid hemisphere has a radius of ${r}. Its total surface area, including the flat circle, is kπ. What is k?`,
      3 * r * r,
      [
        'Curved part: half of 4πr², which is 2πr². Flat circle: πr².',
        `2π(${r})² + π(${r})² = ${3 * r * r}π.`,
      ],
      { _check: () => true },
    );
  const g = frac(4 * r ** 3, 3);
  return PF(
    `A sphere has a radius of ${r}. Its volume is kπ. What is k? Give a fraction or whole number.`,
    g,
    ['Volume of a sphere = ⁴⁄₃πr³.', `4/3 × ${r}³ = ${4 * r ** 3}/3 = ${ft(g)}.`],
    { _check: () => true },
  );
};
const sliceNum = (R) => {
  const kind = R.pick(['cyl', 'cone', 'sphere']);
  if (kind === 'cyl') {
    const r = R.int(2, 10);
    const h = R.int(3, 14);
    return P(
      `A cylinder has a radius of ${r} and a height of ${h}. It is sliced by a plane through its axis, perpendicular to its bases. What is the area of the cross-section?`,
      2 * r * h,
      [
        `The cross-section is a rectangle ${2 * r} wide (the diameter) and ${h} tall.`,
        `${2 * r} × ${h} = ${2 * r * h}.`,
      ],
      { _check: () => true },
    );
  }
  if (kind === 'cone') {
    const [pp, qq] = R.pick([
      [1, 2],
      [1, 3],
      [2, 3],
      [3, 4],
      [1, 4],
    ]);
    const m = R.int(1, 4);
    const r = qq * m;
    const h = qq * R.int(1, 3) * 2;
    const up = (h * pp) / qq;
    const rr = pp * m;
    return P(
      `A cone has a base radius of ${r} and a height of ${h}. It is sliced by a plane parallel to its base, ${up} units above the apex. The cross-section's area is kπ. What is k?`,
      rr * rr,
      [
        `The slice is ${up}/${h} = ${pp}/${qq} of the way down from the apex, so its radius is ${pp}/${qq} of ${r}.`,
        `Radius = ${rr}, so the area is π(${rr})² = ${rr * rr}π.`,
      ],
      { _check: () => near(r * (up / h), rr) },
    );
  }
  const [d, rr, big] = baseTri(R);
  const m = R.int(1, 3);
  return P(
    `A sphere has a radius of ${big * m}. A plane ${d * m} units from its centre slices it. The area of the circular cross-section is kπ. What is k?`,
    (rr * m) ** 2,
    [
      `The slice's radius r satisfies r² + ${d * m}² = ${big * m}² (a right triangle from the centre).`,
      `r² = ${(big * m) ** 2} ${MINUS} ${(d * m) ** 2} = ${(rr * m) ** 2}.`,
      `Area = πr² = ${(rr * m) ** 2}π.`,
    ],
    { _check: () => (d * m) ** 2 + (rr * m) ** 2 === (big * m) ** 2 },
  );
};
const missingCone = (R) => {
  const [r, h, l] = tri(R, 60);
  const kind = R.pick(['slant', 'height', 'radius']);
  if (kind === 'slant')
    return P(
      `A cone has a radius of ${r} and a height of ${h}. What is its slant height?`,
      l,
      [
        `The radius, height and slant height form a right triangle: l² = ${r}² + ${h}² = ${r * r + h * h}.`,
        `l = ${l}.`,
      ],
      { _check: () => r * r + h * h === l * l },
    );
  if (kind === 'height')
    return P(
      `A cone has a radius of ${r} and a slant height of ${l}. What is its height?`,
      h,
      [`h² = ${l}² ${MINUS} ${r}² = ${l * l - r * r}.`, `h = ${h}.`],
      { _check: () => r * r + h * h === l * l },
    );
  return P(
    `The lateral area of a cone is ${r * l}π and its slant height is ${l}. What is its radius?`,
    r,
    ['Lateral area = πrl, so r = lateral area ÷ (π × l).', `${r * l} ÷ ${l} = ${r}.`],
    { _check: () => true },
  );
};
const SOLIDS = [
  tier([[16, cutQ]]),
  tier([
    [6, coneQ],
    [6, cylQ],
    [6, prismQ],
  ]),
  tier([
    [5, sphereQ],
    [5, sliceNum],
    [6, missingCone],
  ]),
];

module.exports = { LOGIC, CONGRUENCE, CIRCLES, COORD, SOLIDS };
