// Trigonometry chapters 6–10: angles past 90°, the graphs, radians, identities and solving
// equations. Equation answers are found by searching every special angle, not asserted.
const {
  M,
  V,
  vText,
  vEq,
  vNeg,
  exact,
  quadrant,
  reference,
  positive,
  ANGLES,
  TRIPLES,
} = require('./lib.cjs');
const { setup, many, mix, AV, AI, AF, API, P } = require('./kit.cjs');

const deg = (d) => `${d}°`;
/** Every special angle in 0°–359° where this ratio takes that exact value. */
function solutions(fn, v) {
  return ANGLES.filter((a) => {
    const e = exact(fn, a);
    return e !== null && vEq(e, v);
  });
}

// ───────── 6. Angles past 90° ─────────
function beyond90() {
  const R = setup('beyond90');
  const BIG = [120, 135, 150, 210, 225, 240, 300, 315, 330];

  const refAngle = many(20, () => {
    const a = R.ri(91, 359);
    if (a % 90 === 0) return null;
    const q = quadrant(a);
    const rule = q === 2 ? `180° − ${deg(a)}` : q === 3 ? `${deg(a)} − 180°` : `360° − ${deg(a)}`;
    return P(`What is the reference angle for ${deg(a)}?`, AI(reference(a)), [
      `${deg(a)} is in quadrant ${q}.`,
      `In quadrant ${q} the reference angle is ${rule} = ${deg(reference(a))}.`,
    ]);
  });

  const withSign = many(22, () => {
    const a = R.pk(BIG);
    const fn = R.pk(['sin', 'cos', 'tan']);
    const v = exact(fn, a);
    const ref = exact(fn, reference(a));
    return P(`Find the exact value of ${fn} ${deg(a)}.`, AV(v), [
      `The reference angle is ${deg(reference(a))}, and ${fn} ${deg(reference(a))} = ${vText(ref)}.`,
      `${deg(a)} is in quadrant ${quadrant(a)}, where ${fn} is ${positive(fn, a) ? 'positive' : 'negative'}.`,
      `So ${fn} ${deg(a)} = ${vText(v)}.`,
    ]);
  });

  const coterminal = many(18, () => {
    const base = R.ri(5, 355);
    const turns = R.pk([1, 2]);
    const negative = R.pk([true, false]);
    const given = negative ? base - 360 * turns : base + 360 * turns;
    return P(`Which angle between 0° and 360° has the same arms as ${deg(given)}?`, AI(base), [
      'Adding or taking away a full turn of 360° lands on the same place.',
      `${deg(given)} ${negative ? '+' : '−'} ${360 * turns}° = ${deg(base)}.`,
    ]);
  });

  const sameRatio = many(18, () => {
    const a = R.pk(BIG);
    const fn = R.pk(['sin', 'cos']);
    const ref = reference(a);
    const same = positive(fn, a);
    return P(
      `${fn} ${deg(a)} is ${same ? 'equal to' : 'the negative of'} ${fn} of which acute angle, in degrees?`,
      AI(ref),
      [
        `The size of a ratio comes from the reference angle, and for ${deg(a)} that is ${deg(ref)}.`,
        `In quadrant ${quadrant(a)}, ${fn} is ${same ? 'positive, so the two are equal' : 'negative, so it is the negative of the acute one'}.`,
      ],
    );
  });

  const fromSigns = many(12, (i) => {
    const cases = [
      ['sin θ > 0 and cos θ < 0', 2],
      ['sin θ < 0 and cos θ < 0', 3],
      ['sin θ < 0 and cos θ > 0', 4],
      ['tan θ > 0 and sin θ < 0', 3],
      ['tan θ < 0 and sin θ > 0', 2],
      ['tan θ < 0 and cos θ > 0', 4],
    ];
    if (i >= cases.length) return null;
    const [text, q] = cases[i];
    return P(`An angle θ has ${text}. Which quadrant is it in?`, AI(q), [
      'Use CAST: quadrant 1 all, quadrant 2 sine, quadrant 3 tangent, quadrant 4 cosine.',
      `Only quadrant ${q} fits both.`,
    ]);
  });

  const warm = mix(refAngle, coterminal, withSign);
  const core = mix(withSign.slice(7), refAngle.slice(7), sameRatio, fromSigns);
  const chal = mix(withSign.slice(14), sameRatio.slice(6), fromSigns.slice(3), coterminal.slice(7));
  return { warm, core, chal };
}

// ───────── 7. Sine and cosine graphs ─────────
function graphs() {
  const R = setup('graphs');
  const KS = [2, 3, 4, 5, 6, 8, 9, 10, 12];
  const wave = (a, k, c, fn) =>
    `y = ${a === 1 ? '' : a === -1 ? M : a < 0 ? M + -a : a}${fn}(${k === 1 ? '' : k}x)${c === 0 ? '' : c > 0 ? ` + ${c}` : ` ${M} ${-c}`}`;

  const amplitude = many(20, () => {
    const a = R.nz(-9, 9);
    const k = R.pk(KS);
    const c = R.ri(-5, 5);
    const fn = R.pk(['sin', 'cos']);
    return P(`What is the amplitude of ${wave(a, k, c, fn)}?`, AI(Math.abs(a)), [
      'The amplitude is how far the wave reaches from its midline, which is the size of the number in front.',
      `That number is ${a < 0 ? `${M}${-a}` : a}, so the amplitude is ${Math.abs(a)}.`,
    ]);
  });

  const period = many(20, () => {
    const a = R.nz(1, 9);
    const k = R.pk(KS);
    const c = R.ri(-4, 4);
    const fn = R.pk(['sin', 'cos']);
    if (360 % k !== 0) return null;
    return P(`What is the period of ${wave(a, k, c, fn)}, in degrees?`, AI(360 / k), [
      'The period is 360° divided by the number multiplying x.',
      `360 ÷ ${k} = ${360 / k}.`,
    ]);
  });

  const maxmin = many(20, () => {
    const a = R.ri(2, 9);
    const k = R.pk(KS);
    const c = R.ri(-6, 6);
    const fn = R.pk(['sin', 'cos']);
    const want = R.pk(['maximum', 'minimum']);
    const v = want === 'maximum' ? c + a : c - a;
    return P(`What is the ${want} value of ${wave(a, k, c, fn)}?`, AI(v), [
      `The midline is y = ${c < 0 ? `${M}${-c}` : c} and the amplitude is ${a}.`,
      `The ${want} is ${c < 0 ? `${M}${-c}` : c} ${want === 'maximum' ? '+' : '−'} ${a} = ${v < 0 ? `${M}${-v}` : v}.`,
    ]);
  });

  const midline = many(18, () => {
    const hi = R.ri(3, 20);
    const lo = R.ri(-12, hi - 2);
    if ((hi + lo) % 2 !== 0 || (hi - lo) % 2 !== 0) return null;
    const want = R.pk(['midline', 'amplitude']);
    const v = want === 'midline' ? (hi + lo) / 2 : (hi - lo) / 2;
    return P(
      `A sine wave has a maximum of ${hi < 0 ? `${M}${-hi}` : hi} and a minimum of ${lo < 0 ? `${M}${-lo}` : lo}. What is its ${want}?`,
      AI(v),
      [
        want === 'midline'
          ? 'The midline sits halfway between the maximum and the minimum.'
          : 'The amplitude is half the distance from the minimum up to the maximum.',
        want === 'midline'
          ? `(${hi} + ${lo < 0 ? `(${M}${-lo})` : lo}) ÷ 2 = ${v < 0 ? `${M}${-v}` : v}.`
          : `(${hi} − ${lo < 0 ? `(${M}${-lo})` : lo}) ÷ 2 = ${v}.`,
      ],
    );
  });

  const periodRad = many(16, () => {
    const k = R.pk([2, 3, 4, 5, 6, 8, 10, 12]);
    const a = R.ri(1, 7);
    const fn = R.pk(['sin', 'cos']);
    return P(
      `In radians, what is the period of ${wave(a, k, 0, fn)}? Give your answer in terms of π.`,
      API(2, k),
      [
        'In radians the period is 2π divided by the number multiplying x.',
        `2π ÷ ${k} = ${API(2, k).disp}.`,
      ],
    );
  });

  const cycles = many(16, () => {
    const k = R.pk(KS);
    const fn = R.pk(['sin', 'cos']);
    return P(`How many complete cycles of ${wave(1, k, 0, fn)} fit between 0° and 360°?`, AI(k), [
      `The period is 360 ÷ ${k} = ${360 / k}°.`,
      `360 ÷ ${360 / k} = ${k} cycles.`,
    ]);
  });

  const warm = mix(amplitude, period, maxmin);
  const core = mix(maxmin.slice(7), midline, cycles, period.slice(7));
  const chal = mix(periodRad, midline.slice(6), cycles.slice(8), maxmin.slice(14));
  return { warm, core, chal };
}

// ───────── 8. Radians ─────────
function radians() {
  const R = setup('radians');
  const { gcd } = require('./lib.cjs');

  const toRad = many(22, () => {
    const d = R.pk([
      15, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360,
    ]);
    const g = gcd(d, 180);
    return P(`Write ${deg(d)} in radians, in terms of π.`, API(d / g, 180 / g), [
      'Multiply by π ÷ 180.',
      `${d} × π/180 = ${d}π/180, and dividing top and bottom by ${g} gives ${API(d / g, 180 / g).disp}.`,
    ]);
  });

  const toDeg = many(22, () => {
    const d = R.pk([2, 3, 4, 6, 12]);
    const k = R.ri(1, 2 * d);
    if (gcd(k, d) !== 1) return null;
    const degrees = (k * 180) / d;
    if (!Number.isInteger(degrees)) return null;
    return P(`Write ${API(k, d).disp} radians in degrees.`, AI(degrees), [
      'Multiply by 180 ÷ π.',
      `${API(k, d).disp} × 180/π = ${k} × 180 ÷ ${d} = ${degrees}.`,
    ]);
  });

  const arc = many(18, () => {
    const d = R.pk([2, 3, 4, 6]);
    const k = R.ri(1, d);
    if (gcd(k, d) !== 1) return null;
    const r = d * R.ri(1, 5);
    const num = (k * r) / d;
    if (!Number.isInteger(num)) return null;
    return P(
      `A circle has radius ${r}. How long is the arc cut off by an angle of ${API(k, d).disp} radians? Give your answer in terms of π.`,
      API(num, 1),
      [
        'Arc length is s = rθ, with θ in radians.',
        `s = ${r} × ${API(k, d).disp} = ${API(num, 1).disp}.`,
      ],
    );
  });

  const sector = many(16, () => {
    const d = R.pk([2, 3, 4, 6]);
    const k = 1;
    const r = R.pk([2, 4, 6, 8, 10]);
    const num = (r * r * k) / (2 * d);
    if (!Number.isInteger(num)) return null;
    return P(
      `A sector of a circle of radius ${r} has an angle of ${API(k, d).disp} radians. What is its area? Give your answer in terms of π.`,
      API(num, 1),
      [
        'Sector area is ½r²θ, with θ in radians.',
        `½ × ${r}² × ${API(k, d).disp} = ${API(num, 1).disp}.`,
      ],
    );
  });

  const common = many(16, () => {
    const pair = R.pk([
      [30, 1, 6],
      [45, 1, 4],
      [60, 1, 3],
      [90, 1, 2],
      [180, 1, 1],
      [270, 3, 2],
      [360, 2, 1],
    ]);
    const askDeg = R.pk([true, false]);
    if (askDeg)
      return P(`How many degrees is ${API(pair[1], pair[2]).disp} radians?`, AI(pair[0]), [
        'π radians is 180°.',
        `${API(pair[1], pair[2]).disp} × 180/π = ${pair[0]}.`,
      ]);
    return P(`Write ${deg(pair[0])} in radians, in terms of π.`, API(pair[1], pair[2]), [
      'π radians is 180°.',
      `${pair[0]} × π/180 = ${API(pair[1], pair[2]).disp}.`,
    ]);
  });

  const bigger = many(14, () => {
    const rad = R.ri(1, 5);
    const d = R.pk([40, 60, 100, 150, 200, 250, 300]);
    const radDeg = (rad * 180) / Math.PI;
    if (Math.abs(radDeg - d) < 8) return null;
    const radWins = radDeg > d;
    return P(
      `Which is the bigger angle, ${rad} radian${rad === 1 ? '' : 's'} or ${deg(d)}? Type 1 for the radians, 0 for the degrees.`,
      AI(radWins ? 1 : 0),
      [
        'One radian is 180 ÷ π, a little over 57°.',
        `${rad} radian${rad === 1 ? '' : 's'} is about ${Math.round(radDeg)}°, so ${radWins ? 'the radians win' : `${deg(d)} is bigger`}.`,
      ],
    );
  });

  const warm = mix(common, toRad, toDeg);
  const core = mix(toRad.slice(8), toDeg.slice(8), arc, bigger);
  const chal = mix(sector, arc.slice(6), toDeg.slice(15), toRad.slice(15));
  return { warm, core, chal };
}

// ───────── 9. Trig identities ─────────
function identities() {
  const R = setup('identities');

  const other = many(22, () => {
    const t = R.pk(TRIPLES);
    const give = R.pk(['sin', 'cos']);
    const want = give === 'sin' ? 'cos' : 'sin';
    const known = give === 'sin' ? [t[0], t[2]] : [t[1], t[2]];
    const answer = give === 'sin' ? AF(t[1], t[2]) : AF(t[0], t[2]);
    return P(`θ is acute and ${give} θ = ${known[0]}/${known[1]}. What is ${want} θ?`, answer, [
      `sin²θ + cos²θ = 1, so ${want}²θ = 1 − (${known[0]}/${known[1]})² = 1 − ${known[0] * known[0]}/${known[1] * known[1]}.`,
      `That is ${known[1] * known[1] - known[0] * known[0]}/${known[1] * known[1]}, and θ is acute, so ${want} θ is the positive root ${answer.disp}.`,
    ]);
  });

  const tanFrom = many(18, () => {
    const t = R.pk(TRIPLES);
    return P(
      `θ is acute with sin θ = ${t[0]}/${t[2]} and cos θ = ${t[1]}/${t[2]}. What is tan θ?`,
      AF(t[0], t[1]),
      ['tan θ = sin θ ÷ cos θ.', `(${t[0]}/${t[2]}) ÷ (${t[1]}/${t[2]}) = ${t[0]}/${t[1]}.`],
    );
  });

  const quadSigned = many(20, () => {
    const t = R.pk(TRIPLES);
    const q = R.pk([2, 3, 4]);
    const give = R.pk(['sin', 'cos']);
    const want = give === 'sin' ? 'cos' : 'sin';
    const giveTop = give === 'sin' ? t[0] : t[1];
    const wantTop = give === 'sin' ? t[1] : t[0];
    const giveNeg = !positive(give, q === 2 ? 120 : q === 3 ? 210 : 300);
    const wantNeg = !positive(want, q === 2 ? 120 : q === 3 ? 210 : 300);
    const answer = AF(wantNeg ? -wantTop : wantTop, t[2]);
    return P(
      `${give} θ = ${giveNeg ? M : ''}${giveTop}/${t[2]} and θ is in quadrant ${q}. What is ${want} θ?`,
      answer,
      [
        `sin²θ + cos²θ = 1 gives ${want}²θ = 1 − ${giveTop * giveTop}/${t[2] * t[2]} = ${wantTop * wantTop}/${t[2] * t[2]}, so the size is ${wantTop}/${t[2]}.`,
        `In quadrant ${q}, ${want} is ${wantNeg ? 'negative' : 'positive'} by CAST.`,
      ],
    );
  });

  const simplify = many(16, () => {
    const a = R.ri(11, 89);
    const kind = R.pk(['pyth', 'quotient']);
    if (kind === 'pyth')
      return P(`What is the value of sin²${deg(a)} + cos²${deg(a)}?`, AI(1), [
        'sin²θ + cos²θ = 1 is true for every angle.',
        'The angle makes no difference, so the value is 1.',
      ]);
    return P(
      `Simplify (sin ${deg(a)}) ÷ (cos ${deg(a)}) × (cos ${deg(a)}) ÷ (sin ${deg(a)}).`,
      AI(1),
      [
        'The first pair is tan ' + deg(a) + ' and the second is its reciprocal.',
        'Anything times its own reciprocal is 1.',
      ],
    );
  });

  const reciprocal = many(18, () => {
    const t = R.pk(TRIPLES);
    const which = R.pk(['sec', 'csc', 'cot']);
    const answer =
      which === 'sec' ? AF(t[2], t[1]) : which === 'csc' ? AF(t[2], t[0]) : AF(t[1], t[0]);
    const from =
      which === 'sec'
        ? `cos θ = ${t[1]}/${t[2]}`
        : which === 'csc'
          ? `sin θ = ${t[0]}/${t[2]}`
          : `tan θ = ${t[0]}/${t[1]}`;
    return P(`θ is acute and ${from}. What is ${which} θ?`, answer, [
      `${which} is the reciprocal: flip the fraction over.`,
      `So ${which} θ = ${answer.disp}.`,
    ]);
  });

  const secFromTan = many(16, () => {
    const t = R.pk(TRIPLES);
    return P(
      `θ is acute and tan θ = ${t[0]}/${t[1]}. Use 1 + tan²θ = sec²θ to find sec θ.`,
      AF(t[2], t[1]),
      [
        `sec²θ = 1 + (${t[0]}/${t[1]})² = 1 + ${t[0] * t[0]}/${t[1] * t[1]} = ${t[1] * t[1] + t[0] * t[0]}/${t[1] * t[1]}.`,
        `θ is acute, so sec θ is the positive root: ${t[2]}/${t[1]}.`,
      ],
    );
  });

  const warm = mix(other, simplify, reciprocal);
  const core = mix(other.slice(8), tanFrom, reciprocal.slice(6), simplify.slice(6));
  const chal = mix(quadSigned, secFromTan, quadSigned.slice(8), secFromTan.slice(8));
  return { warm, core, chal };
}

// ───────── 10. Solving trig equations ─────────
function equations() {
  const R = setup('equations');
  /** Ratios that have an exact special-angle solution. */
  const TARGETS = [];
  for (const fn of ['sin', 'cos', 'tan'])
    for (const a of [30, 45, 60]) {
      const v = exact(fn, a);
      TARGETS.push({ fn, v }, { fn, v: vNeg(v) });
    }

  const smallest = many(24, () => {
    const t = R.pk(TARGETS);
    const sols = solutions(t.fn, t.v);
    if (sols.length < 2) return null;
    return P(
      `Solve ${t.fn} θ = ${vText(t.v)} for 0° ≤ θ < 360°. What is the smallest solution, in degrees?`,
      AI(sols[0]),
      [
        `The reference angle comes from the size of the ratio: ${t.fn}⁻¹(${vText(t.v).replace(M, '')}) = ${deg(reference(sols[0]))}.`,
        `The ratio is ${t.v.n < 0 ? 'negative' : 'positive'}, so by CAST the solutions are in quadrants ${sols.map((s) => quadrant(s)).join(' and ')}: ${sols.map((s) => deg(s)).join(' and ')}.`,
        `The smallest is ${deg(sols[0])}.`,
      ],
    );
  });

  const second = many(20, () => {
    const t = R.pk(TARGETS);
    const sols = solutions(t.fn, t.v);
    if (sols.length !== 2) return null;
    return P(
      `${t.fn} θ = ${vText(t.v)} has two solutions between 0° and 360°. One is ${deg(sols[0])}. What is the other, in degrees?`,
      AI(sols[1]),
      [
        `The reference angle is ${deg(reference(sols[0]))}, and the ratio is ${t.v.n < 0 ? 'negative' : 'positive'}.`,
        `By CAST that puts a solution in quadrant ${quadrant(sols[1])} as well: ${deg(sols[1])}.`,
      ],
    );
  });

  const sum = many(18, () => {
    const t = R.pk(TARGETS);
    const sols = solutions(t.fn, t.v);
    if (sols.length !== 2) return null;
    return P(
      `Solve ${t.fn} θ = ${vText(t.v)} for 0° ≤ θ < 360° and add the solutions together. What do you get, in degrees?`,
      AI(sols[0] + sols[1]),
      [
        `The solutions are ${sols.map((s) => deg(s)).join(' and ')}.`,
        `${sols[0]} + ${sols[1]} = ${sols[0] + sols[1]}.`,
      ],
    );
  });

  const count = many(18, (i) => {
    const kind = i % 3;
    if (kind === 0) {
      const t = R.pk(TARGETS);
      const sols = solutions(t.fn, t.v);
      if (sols.length === 0) return null;
      return P(
        `How many solutions does ${t.fn} θ = ${vText(t.v)} have for 0° ≤ θ < 360°?`,
        AI(sols.length),
        [
          `The reference angle is ${deg(reference(sols[0]))}.`,
          `${t.fn} takes that ${t.v.n < 0 ? 'negative' : 'positive'} value in ${sols.length} quadrant${sols.length === 1 ? '' : 's'} of a full turn: ${sols.map((s) => deg(s)).join(', ')}.`,
        ],
      );
    }
    if (kind === 1) {
      const big = R.pk([2, 3, 4, 5]);
      return P(`How many solutions does sin θ = ${big} have for 0° ≤ θ < 360°?`, AI(0), [
        'On the unit circle the sine is a coordinate of a point on a circle of radius 1, so it never leaves −1 to 1.',
        `${big} is outside that range, so there is no solution.`,
      ]);
    }
    const edge = R.pk([
      ['sin θ = 1', 1, '90°'],
      ['cos θ = 1', 1, '0°'],
      ['cos θ = −1', 1, '180°'],
      ['sin θ = −1', 1, '270°'],
      ['sin θ = 0', 2, '0° and 180°'],
    ]);
    return P(`How many solutions does ${edge[0]} have for 0° ≤ θ < 360°?`, AI(edge[1]), [
      'The wave reaches its highest and lowest points once each in a full turn, and crosses the middle twice.',
      `Here the solution${edge[1] === 1 ? ' is' : 's are'} ${edge[2]}.`,
    ]);
  });

  const scaled = many(20, () => {
    const t = R.pk(TARGETS.filter((x) => x.v.n > 0));
    const mult = R.pk([2, 3, 4]);
    const sols = solutions(t.fn, t.v);
    if (sols.length < 2) return null;
    const left = `${mult} `;
    const rightV = { ...t.v, n: t.v.n * mult };
    return P(
      `Solve ${left}${t.fn} θ = ${vText(V(rightV.n, rightV.r, rightV.d))} for 0° ≤ θ < 360°. What is the smallest solution, in degrees?`,
      AI(sols[0]),
      [
        `Divide both sides by ${mult}: ${t.fn} θ = ${vText(t.v)}.`,
        `The reference angle is ${deg(reference(sols[0]))} and the ratio is positive, so the smallest solution is ${deg(sols[0])}.`,
      ],
    );
  });

  const warm = mix(smallest, count, second);
  const core = mix(second.slice(6), sum, smallest.slice(8), count.slice(6));
  const chal = mix(scaled, sum.slice(6), smallest.slice(16), second.slice(12));
  return { warm, core, chal };
}

module.exports = { beyond90, graphs, radians, identities, equations };
