// Trigonometry chapters 1–5: similar triangles, SOHCAHTOA, the two laws, special triangles and the
// unit circle. Every answer is exact; nothing is rounded.
const {
  M,
  gcd,
  V,
  vText,
  vVal,
  exact,
  quadrant,
  reference,
  positive,
  TRIPLES,
} = require('./lib.cjs');
const { setup, many, mix, AV, AI, AF, P } = require('./kit.cjs');

const deg = (d) => `${d}°`;

// ───────── 1. Similar triangles ─────────
function similar() {
  const R = setup('similar');
  const NAMES = [
    ['ABC', 'DEF', ['AB', 'BC', 'AC'], ['DE', 'EF', 'DF']],
    ['PQR', 'STU', ['PQ', 'QR', 'PR'], ['ST', 'TU', 'SU']],
    ['KLM', 'XYZ', ['KL', 'LM', 'KM'], ['XY', 'YZ', 'XZ']],
  ];

  const scale = many(16, () => {
    const [s, b, sm, lg] = R.pk(NAMES);
    const a = R.ri(2, 12);
    const k = R.pk([2, 3, 4, 5]);
    const half = R.pk([false, false, true]);
    const big = half ? a * k + Math.floor(a / 2) : a * k;
    if (big <= a || (half && a % 2 !== 0)) return null;
    return P(
      `Triangle ${s} ~ triangle ${b}. ${sm[0]} = ${a} and ${lg[0]} = ${big}. What is the scale factor from ${s} to ${b}?`,
      AF(big, a),
      [
        'The scale factor is a matching side of the large triangle divided by the one it matches.',
        `${big} ÷ ${a} = ${AF(big, a).disp}.`,
      ],
    );
  });

  const missing = many(18, () => {
    const [s, b, sm, lg] = R.pk(NAMES);
    const k = R.pk([2, 3, 4, 5, 6]);
    const a = R.ri(2, 9);
    const other = R.ri(2, 12);
    if (other === a) return null;
    return P(
      `Triangle ${s} ~ triangle ${b}. ${sm[0]} = ${a}, ${lg[0]} = ${a * k} and ${sm[1]} = ${other}. How long is ${lg[1]}?`,
      AI(other * k),
      [
        `The scale factor is ${a * k} ÷ ${a} = ${k}.`,
        `Every side of ${b} is ${k} times its match: ${other} × ${k} = ${other * k}.`,
      ],
    );
  });

  const inside = many(16, () => {
    const t = R.pk(TRIPLES.slice(0, 5));
    const k = R.pk([2, 3, 4]);
    return P(
      `A triangle has sides ${t[0]}, ${t[1]} and ${t[2]}. A similar triangle has its shortest side ${t[0] * k}. How long is its longest side?`,
      AI(t[2] * k),
      [
        `The scale factor is ${t[0] * k} ÷ ${t[0]} = ${k}.`,
        `The longest side scales too: ${t[2]} × ${k} = ${t[2] * k}.`,
      ],
    );
  });

  const ratio = many(16, () => {
    const t = R.pk(TRIPLES.slice(0, 6));
    const k = R.pk([2, 3, 5]);
    return P(
      `In a triangle the shortest side is ${t[0]} and the longest is ${t[2]}. In a similar triangle the shortest side is ${t[0] * k}. What is shortest ÷ longest in the second triangle?`,
      AF(t[0], t[2]),
      [
        'A ratio taken inside one triangle is the same inside a similar triangle.',
        `In the first triangle it is ${t[0]}/${t[2]}, so it is the same in the second.`,
      ],
    );
  });

  const perim = many(16, () => {
    const t = R.pk(TRIPLES.slice(0, 5));
    const k = R.pk([2, 3, 4, 5]);
    const p = (t[0] + t[1] + t[2]) * k;
    return P(
      `A triangle with sides ${t[0]}, ${t[1]} and ${t[2]} is scaled by ${k}. What is the perimeter of the new triangle?`,
      AI(p),
      [
        `The original perimeter is ${t[0]} + ${t[1]} + ${t[2]} = ${t[0] + t[1] + t[2]}.`,
        `Every side is ${k} times as long, so the perimeter is too: ${t[0] + t[1] + t[2]} × ${k} = ${p}.`,
      ],
    );
  });

  const aa = many(14, (i) => {
    const a = R.ri(25, 70);
    const b = R.ri(25, 70);
    if (a + b >= 170 || a === b) return null;
    const c = 180 - a - b;
    const same = i % 2 === 0;
    const other = same ? c : c + R.pk([5, 10, 15]);
    if (!same && (other >= 180 - a || other === c)) return null;
    return P(
      `One triangle has angles of ${deg(a)} and ${deg(b)}. Another has angles of ${deg(a)} and ${deg(other)}. Are they similar? Type 1 for yes, 0 for no.`,
      AI(same ? 1 : 0),
      [
        `The first triangle's third angle is 180° − ${a}° − ${b}° = ${deg(c)}.`,
        same
          ? `The second triangle has ${deg(a)} and ${deg(other)}, the same pair, so two angles match and the triangles are similar.`
          : `The second triangle's angles are ${deg(a)}, ${deg(other)} and ${deg(180 - a - other)}, which do not match, so they are not similar.`,
      ],
    );
  });

  const warm = mix(scale, missing, inside);
  const core = mix(missing.slice(6), perim, ratio, aa);
  const chal = mix(ratio.slice(5), perim.slice(6), aa.slice(5), inside.slice(6));
  return { warm, core, chal };
}

// ───────── 2. SOHCAHTOA ─────────
function sohcahtoa() {
  const R = setup('sohcahtoa');
  const RATIOS = [
    ['sin', 'opposite ÷ hypotenuse'],
    ['cos', 'adjacent ÷ hypotenuse'],
    ['tan', 'opposite ÷ adjacent'],
  ];

  const fromTriple = many(22, () => {
    const t = R.pk(TRIPLES);
    const [fn, how] = R.pk(RATIOS);
    const opp = t[0];
    const adj = t[1];
    const hyp = t[2];
    const ans = fn === 'sin' ? AF(opp, hyp) : fn === 'cos' ? AF(adj, hyp) : AF(opp, adj);
    return P(
      `In a right triangle the side opposite θ is ${opp}, the side next to θ is ${adj} and the hypotenuse is ${hyp}. What is ${fn} θ?`,
      ans,
      [`${fn} is ${how}.`, `So ${fn} θ = ${ans.disp}.`],
    );
  });

  const third = many(18, () => {
    const t = R.pk(TRIPLES);
    const findHyp = R.pk([true, false]);
    if (findHyp)
      return P(
        `A right triangle has legs ${t[0]} and ${t[1]}. How long is the hypotenuse?`,
        AI(t[2]),
        [
          `Pythagoras: ${t[0]}² + ${t[1]}² = ${t[0] * t[0]} + ${t[1] * t[1]} = ${t[2] * t[2]}.`,
          `The hypotenuse is √${t[2] * t[2]} = ${t[2]}.`,
        ],
      );
    return P(
      `A right triangle has hypotenuse ${t[2]} and one leg ${t[0]}. How long is the other leg?`,
      AI(t[1]),
      [
        `Pythagoras: ${t[2]}² − ${t[0]}² = ${t[2] * t[2]} − ${t[0] * t[0]} = ${t[1] * t[1]}.`,
        `The other leg is √${t[1] * t[1]} = ${t[1]}.`,
      ],
    );
  });

  const sideSpecial = many(18, () => {
    const k = R.ri(2, 12);
    const hyp = 2 * k;
    const which = R.pk(['opp30', 'opp60', 'adj45']);
    if (which === 'opp30')
      return P(
        `A right triangle has a ${deg(30)} angle and hypotenuse ${hyp}. How long is the side opposite the ${deg(30)} angle?`,
        AI(k),
        [
          'sin 30° = opposite ÷ hypotenuse, and sin 30° = 1/2.',
          `So the opposite side is ${hyp} × 1/2 = ${k}.`,
        ],
      );
    if (which === 'opp60')
      return P(
        `A right triangle has a ${deg(60)} angle and hypotenuse ${hyp}. How long is the side opposite the ${deg(60)} angle? Give an exact answer.`,
        AV(V(k, 3)),
        [
          'sin 60° = opposite ÷ hypotenuse, and sin 60° = √3/2.',
          `So the opposite side is ${hyp} × √3/2 = ${vText(V(k, 3))}.`,
        ],
      );
    return P(
      `A right triangle has a ${deg(45)} angle and hypotenuse ${hyp}. How long is each leg? Give an exact answer.`,
      AV(V(k, 2)),
      [
        'cos 45° = adjacent ÷ hypotenuse, and cos 45° = √2/2.',
        `So each leg is ${hyp} × √2/2 = ${vText(V(k, 2))}.`,
      ],
    );
  });

  const findAngle = many(16, () => {
    const a = R.pk([30, 45, 60]);
    const fn = R.pk(['sin', 'cos', 'tan']);
    const v = exact(fn, a);
    return P(`θ is acute and ${fn} θ = ${vText(v)}. What is θ, in degrees?`, AI(a), [
      `Take the inverse: θ = ${fn}⁻¹(${vText(v)}).`,
      `That is one of the special angles: ${fn} ${deg(a)} = ${vText(v)}.`,
    ]);
  });

  const cofunction = many(16, () => {
    const a = R.ri(5, 85);
    if (a === 45) return null;
    const fn = R.pk(['sin', 'cos']);
    const other = fn === 'sin' ? 'cos' : 'sin';
    return P(
      `In a right triangle, ${fn} ${deg(a)} equals ${other} of which angle, in degrees?`,
      AI(90 - a),
      [
        'The two acute angles of a right triangle add to 90°, and they swap opposite and adjacent.',
        `So ${fn} ${deg(a)} = ${other} ${deg(90 - a)}.`,
      ],
    );
  });

  const warm = mix(fromTriple, third, sideSpecial);
  const core = mix(fromTriple.slice(8), sideSpecial.slice(6), findAngle, cofunction);
  const chal = mix(findAngle.slice(6), sideSpecial.slice(12), cofunction.slice(6), third.slice(8));
  return { warm, core, chal };
}

// ───────── 3. Sine law and cosine law ─────────
/** Triangles with an exact 60° or 120° angle: a² = b² + c² ∓ bc. */
function lawTriples() {
  const out = [];
  for (let b = 3; b <= 20; b += 1)
    for (let c = b + 1; c <= 24; c += 1) {
      for (const angle of [60, 120]) {
        const sq = b * b + c * c + (angle === 60 ? -1 : 1) * b * c;
        const a = Math.round(Math.sqrt(sq));
        if (a * a === sq && gcd(gcd(a, b), c) === 1) out.push({ b, c, a, angle });
      }
    }
  return out;
}

function laws() {
  const R = setup('laws');
  const EXACT = lawTriples();

  const cosSide = many(20, () => {
    const t = R.pk(EXACT);
    const sign = t.angle === 60 ? '−' : '+';
    const prod = t.b * t.c;
    return P(
      `A triangle has sides ${t.b} and ${t.c} with an angle of ${deg(t.angle)} between them. How long is the third side?`,
      AI(t.a),
      [
        `Cosine law: a² = ${t.b}² + ${t.c}² − 2(${t.b})(${t.c})cos ${deg(t.angle)}.`,
        `cos ${deg(t.angle)} = ${t.angle === 60 ? '1/2' : `${M}1/2`}, so the last term is ${sign === '−' ? '' : `${M}`}${prod}${sign === '−' ? ' taken away' : ' added'}.`,
        `a² = ${t.b * t.b} + ${t.c * t.c} ${sign} ${prod} = ${t.a * t.a}, so a = ${t.a}.`,
      ],
    );
  });

  const cosRadical = many(18, () => {
    const b = R.ri(3, 12);
    const c = R.ri(b + 1, 15);
    const angle = R.pk([60, 120]);
    const sq = b * b + c * c + (angle === 60 ? -1 : 1) * b * c;
    const v = V(1, sq);
    if (v.r === 1) return null; // a perfect square belongs to the other family
    return P(
      `A triangle has sides ${b} and ${c} with an angle of ${deg(angle)} between them. How long is the third side? Give an exact answer.`,
      AV(v),
      [
        `Cosine law: a² = ${b}² + ${c}² − 2(${b})(${c})cos ${deg(angle)}.`,
        `cos ${deg(angle)} = ${angle === 60 ? '1/2' : `${M}1/2`}, so a² = ${b * b} + ${c * c} ${angle === 60 ? '−' : '+'} ${b * c} = ${sq}.`,
        vText(v) === `√${sq}` ? `So a = √${sq}.` : `a = √${sq} = ${vText(v)}.`,
      ],
    );
  });

  const cosAngle = many(18, () => {
    const t = R.pk(EXACT);
    return P(
      `A triangle has sides ${t.a}, ${t.b} and ${t.c}. What is the angle across from the side of length ${t.a}, in degrees?`,
      AI(t.angle),
      [
        `Cosine law rearranged: cos A = (${t.b}² + ${t.c}² − ${t.a}²) ÷ (2 × ${t.b} × ${t.c}).`,
        `That is (${t.b * t.b} + ${t.c * t.c} − ${t.a * t.a}) ÷ ${2 * t.b * t.c} = ${t.angle === 60 ? '1/2' : `${M}1/2`}.`,
        `The angle with that cosine is ${deg(t.angle)}.`,
      ],
    );
  });

  const sineLaw = many(18, () => {
    const k = R.ri(2, 14);
    const pair = R.pk([
      { known: 90, want: 30, factor: V(1, 1, 2), text: '1/2' },
      { known: 90, want: 45, factor: V(1, 2, 2), text: '√2/2' },
      { known: 90, want: 60, factor: V(1, 3, 2), text: '√3/2' },
    ]);
    const b = k * 2;
    const ans = AV(V(pair.factor.n * b, pair.factor.r, pair.factor.d));
    return P(
      `In triangle ABC, angle B = ${deg(pair.known)}, angle A = ${deg(pair.want)} and side b = ${b}. How long is side a? Give an exact answer.`,
      ans,
      [
        `Sine law: a ÷ sin A = b ÷ sin B.`,
        `sin ${deg(pair.known)} = 1, so a = ${b} × sin ${deg(pair.want)} = ${b} × ${pair.text}.`,
        `a = ${ans.disp}.`,
      ],
    );
  });

  const whichLaw = many(14, (i) => {
    const cases = [
      ['two sides and the angle between them', 2],
      ['all three sides', 2],
      ['two angles and a side', 1],
      ['a side, the angle across from it and one more side', 1],
      ['two sides and an angle that is not between them', 1],
      ['two angles and the side between them', 1],
    ];
    if (i >= cases.length) return null;
    const [text, which] = cases[i];
    return P(
      `You are given ${text}. Which law finds the missing part? Type 1 for the sine law, 2 for the cosine law.`,
      AI(which),
      [
        which === 2
          ? 'The cosine law is the one that works from three sides, or from two sides and the angle between them.'
          : 'The sine law pairs a side with the angle across from it, which is what you have here.',
        `So the answer is ${which}.`,
      ],
    );
  });

  const rightCase = many(14, () => {
    const t = R.pk(TRIPLES.slice(0, 6));
    return P(
      `A triangle has sides ${t[0]} and ${t[1]} with an angle of ${deg(90)} between them. Use the cosine law to find the third side.`,
      AI(t[2]),
      [
        `cos 90° = 0, so the cosine law loses its last term and becomes Pythagoras.`,
        `a² = ${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]}, so a = ${t[2]}.`,
      ],
    );
  });

  const warm = mix(cosSide, rightCase, whichLaw);
  const core = mix(cosSide.slice(5), cosAngle, sineLaw, cosRadical);
  const chal = mix(cosRadical.slice(5), cosAngle.slice(6), sineLaw.slice(6), cosSide.slice(12));
  return { warm, core, chal };
}

// ───────── 4. Special triangles ─────────
function special() {
  const R = setup('special');

  const fromHyp = many(20, () => {
    const k = R.ri(2, 15);
    const want = R.pk(['short', 'long']);
    if (want === 'short')
      return P(
        `A 30-60-90 triangle has hypotenuse ${2 * k}. How long is the side across from the ${deg(30)} angle?`,
        AI(k),
        [
          'In a 30-60-90 triangle the sides are 1, √3 and 2, so the short leg is half the hypotenuse.',
          `${2 * k} ÷ 2 = ${k}.`,
        ],
      );
    return P(
      `A 30-60-90 triangle has hypotenuse ${2 * k}. How long is the side across from the ${deg(60)} angle? Give an exact answer.`,
      AV(V(k, 3)),
      [
        'The sides are 1, √3 and 2, and the hypotenuse matches the 2.',
        `The scale factor is ${2 * k} ÷ 2 = ${k}, so the long leg is ${k}√3.`,
      ],
    );
  });

  const fromShort = many(16, () => {
    const k = R.ri(2, 15);
    return P(
      `A 30-60-90 triangle has its short leg equal to ${k}. How long is the hypotenuse?`,
      AI(2 * k),
      ['The hypotenuse is twice the short leg in a 30-60-90 triangle.', `${k} × 2 = ${2 * k}.`],
    );
  });

  const legFrom45 = many(18, () => {
    const k = R.ri(2, 15);
    const fromLeg = R.pk([true, false]);
    if (fromLeg)
      return P(
        `A 45-45-90 triangle has legs of length ${k}. How long is the hypotenuse? Give an exact answer.`,
        AV(V(k, 2)),
        ['In a 45-45-90 triangle the sides are 1, 1 and √2.', `So the hypotenuse is ${k}√2.`],
      );
    return P(
      `A 45-45-90 triangle has hypotenuse ${2 * k}. How long is each leg? Give an exact answer.`,
      AV(V(k, 2)),
      [
        'Each leg is the hypotenuse divided by √2.',
        `${2 * k} ÷ √2 = ${2 * k}√2 ÷ 2 = ${vText(V(k, 2))}.`,
      ],
    );
  });

  const exactValue = many(18, () => {
    const a = R.pk([30, 45, 60]);
    const fn = R.pk(['sin', 'cos', 'tan']);
    const v = exact(fn, a);
    return P(`What is the exact value of ${fn} ${deg(a)}?`, AV(v), [
      `Draw the special triangle that has a ${deg(a)} angle.`,
      `Reading the ratio off it gives ${fn} ${deg(a)} = ${vText(v)}.`,
    ]);
  });

  const square = many(16, () => {
    const k = R.ri(2, 18);
    return P(
      `A square has sides of length ${k}. How long is its diagonal? Give an exact answer.`,
      AV(V(k, 2)),
      [
        'The diagonal cuts the square into two 45-45-90 triangles with legs of length ' + k + '.',
        `The hypotenuse of each is ${k}√2.`,
      ],
    );
  });

  const equilateral = many(16, () => {
    const k = R.ri(1, 12) * 2;
    return P(
      `An equilateral triangle has sides of length ${k}. How tall is it? Give an exact answer.`,
      AV(V(k / 2, 3)),
      [
        `The height cuts it into two 30-60-90 triangles with hypotenuse ${k} and short leg ${k / 2}.`,
        `The height is the long leg: ${k / 2}√3.`,
      ],
    );
  });

  const areaEq = many(16, () => {
    const k = R.ri(1, 9) * 2;
    return P(
      `An equilateral triangle has sides of length ${k}. What is its area? Give an exact answer.`,
      AV(V(k * k, 3, 4)),
      [
        `The height is ${k / 2}√3, found from the 30-60-90 triangle inside it.`,
        `Area = ½ × base × height = ½ × ${k} × ${k / 2}√3 = ${vText(V(k * k, 3, 4))}.`,
      ],
    );
  });
  const warm = mix(fromHyp, fromShort, exactValue);
  const core = mix(legFrom45, exactValue.slice(6), square, fromHyp.slice(7));
  const chal = mix(equilateral, areaEq, legFrom45.slice(6), square.slice(6));
  return { warm, core, chal };
}

// ───────── 5. The unit circle and CAST ─────────
function unitcircle() {
  const R = setup('unitcircle');
  const PLAIN = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330];

  const coord = many(20, () => {
    const a = R.pk(PLAIN);
    const which = R.pk(['x', 'y']);
    const v = exact(which === 'x' ? 'cos' : 'sin', a);
    return P(
      `A point sits on the unit circle at an angle of ${deg(a)}. What is its ${which}-coordinate? Give an exact answer.`,
      AV(v),
      [
        `On the unit circle the point at angle θ is (cos θ, sin θ), so this is ${which === 'x' ? 'cos' : 'sin'} ${deg(a)}.`,
        `${deg(a)} is in quadrant ${quadrant(a)} with reference angle ${deg(reference(a))}, and ${which === 'x' ? 'cosine' : 'sine'} is ${positive(which === 'x' ? 'cos' : 'sin', a) ? 'positive' : 'negative'} there.`,
        `So the ${which}-coordinate is ${vText(v)}.`,
      ],
    );
  });

  const value = many(22, () => {
    const a = R.pk(PLAIN.concat([0, 90, 180, 270]));
    const fn = R.pk(['sin', 'cos', 'tan']);
    const v = exact(fn, a);
    if (v === null) return null;
    return P(`What is the exact value of ${fn} ${deg(a)}?`, AV(v), [
      a % 90 === 0
        ? `${deg(a)} sits on an axis, where the unit-circle point is (${vText(exact('cos', a))}, ${vText(exact('sin', a))}).`
        : `${deg(a)} is in quadrant ${quadrant(a)}, so by CAST ${fn} is ${positive(fn, a) ? 'positive' : 'negative'} there.`,
      a % 90 === 0
        ? `Reading the ratio off that point gives ${vText(v)}.`
        : `Its reference angle is ${deg(reference(a))}, where ${fn} is ${vText(exact(fn, reference(a)))}.`,
    ]);
  });

  const sign = many(18, () => {
    const a = R.pk(PLAIN);
    const fn = R.pk(['sin', 'cos', 'tan']);
    const pos = positive(fn, a);
    return P(`Is ${fn} ${deg(a)} positive? Type 1 for yes, 0 for no.`, AI(pos ? 1 : 0), [
      `${deg(a)} is in quadrant ${quadrant(a)}.`,
      `CAST says ${quadrant(a) === 1 ? 'every ratio is positive there' : `only ${quadrant(a) === 2 ? 'sine' : quadrant(a) === 3 ? 'tangent' : 'cosine'} is positive in quadrant ${quadrant(a)}`}, so ${fn} ${deg(a)} is ${pos ? 'positive' : 'negative'}.`,
    ]);
  });

  const quad = many(18, () => {
    const a = R.ri(1, 359);
    if (a % 90 === 0) return null;
    return P(`Which quadrant does an angle of ${deg(a)} lie in?`, AI(quadrant(a)), [
      'Each quadrant is 90° wide, counted counterclockwise from the positive x-axis.',
      `${deg(a)} is between ${deg((quadrant(a) - 1) * 90)} and ${deg(quadrant(a) * 90)}, so it is in quadrant ${quadrant(a)}.`,
    ]);
  });

  const castPair = many(12, (i) => {
    const cases = [
      ['are sine and tangent both negative', 4],
      ['are cosine and tangent both negative', 2],
      ['are sine and cosine both negative', 3],
      ['is every ratio positive', 1],
      ['is sine positive while cosine is negative', 2],
      ['is tangent positive while sine is negative', 3],
    ];
    if (i >= cases.length) return null;
    const [text, q] = cases[i];
    return P(`In which quadrant ${text}?`, AI(q), [
      'CAST, starting at quadrant 4 and going counterclockwise: Cos, All, Sin, Tan.',
      `That leaves quadrant ${q}.`,
    ]);
  });

  const warm = mix(value, quad, sign);
  const core = mix(coord, value.slice(8), sign.slice(6), castPair);
  const chal = mix(coord.slice(7), value.slice(14), castPair.slice(3), quad.slice(8));
  return { warm, core, chal };
}

module.exports = { similar, sohcahtoa, laws, special, unitcircle };
