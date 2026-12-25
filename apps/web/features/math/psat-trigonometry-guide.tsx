import { TRIGONOMETRY_PROBLEMS } from './psat-trigonometry-problems';
import { type Guide, GuideTopicPage, StudyGuide, type Topic } from './study-guide';

const FIGURES: Guide['figures'] = {
  similar: {
    file: 'similar',
    alt: 'Two similar triangles. The small one has sides 3, 4 and 5; the large one has sides 6, 8 and 10 with the same three angles. Every side of the large triangle is 2 times the matching side of the small one, so the scale factor is 2.',
  },
  sohcahtoa: {
    file: 'sohcahtoa',
    alt: 'A right triangle labelled from angle theta: the side across from theta is the opposite, the side next to theta that is not the hypotenuse is the adjacent, and the side across from the right angle is the hypotenuse. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent.',
  },
  laws: {
    file: 'laws',
    alt: 'A triangle with vertices A, B and C and the sides a, b and c opposite them. The sine law says a over sine A equals b over sine B equals c over sine C. The cosine law says a squared equals b squared plus c squared minus 2bc times cosine A.',
  },
  special: {
    file: 'special',
    alt: 'The two special triangles. The 45-45-90 triangle has legs 1 and 1 and hypotenuse root 2. The 30-60-90 triangle has the short leg 1 across from 30 degrees, the long leg root 3 across from 60 degrees, and the hypotenuse 2.',
  },
  unitcircle: {
    file: 'unitcircle',
    alt: 'The unit circle: a circle of radius 1 centred at the origin. A point on the circle at angle theta has coordinates cosine theta across and sine theta up. The CAST rule labels the quadrants: in quadrant 1 all ratios are positive, in quadrant 2 only sine, in quadrant 3 only tangent, in quadrant 4 only cosine.',
  },
  beyond90: {
    file: 'beyond90',
    alt: 'Reference angles. An angle of 150 degrees in quadrant 2 has the reference angle 30 degrees, measured to the x-axis. Its sine matches sine 30 and is positive, while its cosine and tangent are the negatives of those for 30 degrees.',
  },
  graphs: {
    file: 'graphs',
    alt: 'A sine curve for y equals a sine of k x plus c. The midline is the line y equals c, the amplitude a is the distance from the midline up to a peak, and the period is the horizontal distance from one peak to the next, which is 360 degrees divided by k.',
  },
  radians: {
    file: 'radians',
    alt: 'Radians on a circle. One radian is the angle whose arc is as long as the radius. A half turn is pi radians, which is 180 degrees, so 30 degrees is pi over 6, 45 degrees is pi over 4, 60 degrees is pi over 3 and 90 degrees is pi over 2.',
  },
  identities: {
    file: 'identities',
    alt: 'The Pythagorean identity on the unit circle. A point at angle theta has coordinates cosine theta and sine theta, and the radius is 1, so by Pythagoras sine squared theta plus cosine squared theta equals 1. Dividing through by cosine squared gives 1 plus tangent squared equals secant squared.',
  },
  equations: {
    file: 'equations',
    alt: 'Solving sine theta equals one half between 0 and 360 degrees. The reference angle is 30 degrees, and sine is positive in quadrants 1 and 2, so the solutions are 30 degrees and 150 degrees.',
  },
};

const TOPICS: Topic[] = [
  {
    id: 'similar',
    title: 'Similar triangles',
    start: '0:00',
    intro:
      'Trigonometry starts here. Two triangles with the same three angles are similar: one is a scaled copy of the other. That is why a ratio of two sides depends only on the angle, which is the whole idea behind sine, cosine and tangent.',
    rules: [
      'Two triangles are similar when two angles of one match two angles of the other (AA).',
      'In similar triangles, matching sides are in the same ratio. That ratio is the scale factor.',
      'Write the vertices in matching order, so ABC ~ DEF means A pairs with D, B with E and C with F.',
      'A ratio taken inside one triangle (short side ÷ long side) is the same in the other.',
    ],
    example:
      'A 3-4-5 triangle and a 6-8-10 triangle have the same angles. The scale factor is 6 ÷ 3 = 2, and every other pair agrees: 8 ÷ 4 = 2 and 10 ÷ 5 = 2. Inside each triangle, short ÷ long is 3/5 and 6/10, the same ratio.',
    tip: 'A pair of sides you are comparing must sit in the same place in both triangles. Match them by the angle they are across from, not by how the picture is turned.',
  },
  {
    id: 'sohcahtoa',
    title: 'SOHCAHTOA',
    start: '3:05',
    intro:
      'In a right triangle, each angle fixes three ratios. Name the sides from the angle you are working with: opposite, adjacent and hypotenuse. The hypotenuse is always the side across from the right angle.',
    rules: [
      'sin θ = opposite ÷ hypotenuse.',
      'cos θ = adjacent ÷ hypotenuse.',
      'tan θ = opposite ÷ adjacent.',
      'To find a side: put the known pieces in the right ratio and solve the equation.',
      'To find an angle: use the inverse, sin⁻¹, cos⁻¹ or tan⁻¹, on the ratio.',
      'These three ratios work in right triangles only.',
    ],
    example:
      'In a right triangle the side opposite θ is 3 and the hypotenuse is 5, so sin θ = 3/5. The third side is 4 by Pythagoras, so cos θ = 4/5 and tan θ = 3/4.',
    tip: 'Opposite and adjacent swap when you switch to the other acute angle; the hypotenuse never changes. That is why sin of one acute angle equals cos of the other.',
  },
  {
    id: 'laws',
    title: 'Sine law and cosine law',
    start: '6:48',
    intro:
      'SOHCAHTOA needs a right angle. For any other triangle there are two laws, and which one you use depends on what you are given.',
    rules: [
      'Sine law: a ÷ sin A = b ÷ sin B = c ÷ sin C, where side a is across from angle A.',
      'Use the sine law when you have a side and the angle across from it, plus one more side or angle.',
      'Cosine law: a² = b² + c² − 2bc·cos A.',
      'Use the cosine law with two sides and the angle between them, or with all three sides.',
      'Rearranged for an angle: cos A = (b² + c² − a²) ÷ (2bc).',
      'With a right angle, cos A = 0 and the cosine law becomes Pythagoras.',
    ],
    example:
      'Sides 5 and 8 with a 60° angle between them: a² = 5² + 8² − 2(5)(8)cos 60° = 25 + 64 − 80(1/2) = 49, so a = 7.',
    tip: 'The cosine law needs the angle sitting between the two sides you know. If the angle is somewhere else, the sine law is the one to reach for.',
  },
  {
    id: 'special',
    title: 'Special triangles',
    start: '9:48',
    intro:
      'Two right triangles give exact ratios with no calculator. Learn these and every question about 30°, 45° and 60° becomes arithmetic.',
    tables: [
      {
        caption: 'Exact ratios for the special angles',
        table: {
          head: ['θ', 'sin θ', 'cos θ', 'tan θ'],
          rows: [
            ['30°', '1/2', '√3/2', '√3/3'],
            ['45°', '√2/2', '√2/2', '1'],
            ['60°', '√3/2', '1/2', '√3'],
          ],
        },
      },
    ],
    rules: [
      'The 45-45-90 triangle has legs 1 and 1 and hypotenuse √2.',
      'The 30-60-90 triangle has the short leg 1 (across from 30°), the long leg √3 (across from 60°) and hypotenuse 2.',
      'Any triangle with those angles is a scaled copy, so multiply every side by the same number.',
      'The short leg of a 30-60-90 triangle is always half the hypotenuse.',
      'Write a radical answer in simplest form: tan 30° is 1/√3, which tidies up to √3/3.',
    ],
    example:
      'A 30-60-90 triangle with hypotenuse 10: the short leg is 5 and the long leg is 5√3. Checking with the ratios, sin 30° = 5/10 = 1/2.',
    tip: 'Keep answers exact. √3/2 is the answer; 0.866 is a rounded version of it, and rounding early spoils later steps.',
  },
  {
    id: 'unitcircle',
    title: 'The unit circle and CAST',
    start: '13:02',
    intro:
      'Draw a circle of radius 1 at the origin. The point at angle θ, measured counterclockwise from the positive x-axis, has coordinates (cos θ, sin θ). That one picture extends the ratios to every angle, not just the acute ones.',
    rules: [
      'On the unit circle, x = cos θ and y = sin θ, and tan θ = sin θ ÷ cos θ.',
      'CAST, starting in quadrant 4 and going counterclockwise: Cos positive in Q4, All positive in Q1, Sin positive in Q2, Tan positive in Q3.',
      'The quadrant decides the sign; the reference angle decides the size.',
      'At the axes: sin 0° = 0, cos 0° = 1, sin 90° = 1, cos 90° = 0.',
      'tan 90° does not exist, because cos 90° = 0 and nothing may be divided by 0.',
    ],
    example:
      'cos 210°: the angle is in quadrant 3, where only tangent is positive, so the cosine is negative. Its reference angle is 30°, so cos 210° = −√3/2.',
    tip: 'Sine is the up-and-down coordinate and cosine is the across one. If you remember which is which, the signs follow from the quadrant without memorising a table.',
  },
  {
    id: 'beyond90',
    title: 'Angles past 90°',
    start: '18:53',
    intro:
      'Every angle has a reference angle: the acute angle between its arm and the x-axis. The ratio for the big angle is the ratio for the reference angle, with a sign from CAST.',
    rules: [
      'Quadrant 2: reference angle = 180° − θ.',
      'Quadrant 3: reference angle = θ − 180°.',
      'Quadrant 4: reference angle = 360° − θ.',
      'Work out the ratio for the reference angle, then attach the sign the quadrant gives.',
      'Angles past 360° or below 0° land in the same place as θ ± 360°, and have the same ratios.',
    ],
    example:
      'sin 240°: quadrant 3, reference angle 240° − 180° = 60°. Sine is negative in quadrant 3, so sin 240° = −√3/2.',
    tip: 'Sketch the angle before anything else. A rough quarter-circle drawing settles the sign faster than trying to recall a rule.',
  },
  {
    id: 'graphs',
    title: 'Sine and cosine graphs',
    start: '22:41',
    intro:
      'Walking round the circle once and plotting the height gives a wave. Every sine or cosine graph is that wave stretched, shifted or flipped, and four numbers describe it.',
    rules: [
      'In y = a·sin(k(x − d)) + c, |a| is the amplitude, c is the midline, d is the horizontal shift.',
      'Period = 360° ÷ |k| in degrees, or 2π ÷ |k| in radians.',
      'Maximum = c + |a| and minimum = c − |a|.',
      'A negative a flips the wave upside down.',
      'y = sin x starts at the midline going up; y = cos x starts at a maximum.',
    ],
    example:
      'y = 3·sin(2x) + 1: amplitude 3, midline y = 1, period 360° ÷ 2 = 180°, maximum 1 + 3 = 4 and minimum 1 − 3 = −2.',
    tip: 'Amplitude is a distance, so it is never negative. The minus sign in front of a belongs to the flip, not to the amplitude.',
  },
  {
    id: 'radians',
    title: 'Radians',
    start: '26:12',
    intro:
      'A radian measures an angle by arc length: one radian is the angle whose arc is exactly one radius long. A full turn is 2π radians, so half a turn, 180°, is π radians.',
    rules: [
      'π radians = 180°.',
      'Degrees to radians: multiply by π ÷ 180.',
      'Radians to degrees: multiply by 180 ÷ π.',
      'Common angles: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 360° = 2π.',
      'Arc length s = rθ and sector area = ½r²θ, with θ in radians.',
    ],
    example: '135° in radians: 135 × π/180 = 3π/4. Going back, 3π/4 × 180/π = 135°.',
    tip: 'Leave radians in terms of π. 3π/4 is exact and easy to place on the circle; 2.356 is neither.',
  },
  {
    id: 'identities',
    title: 'Trig identities',
    start: '28:51',
    intro:
      'An identity is true for every angle. They come from the unit circle, and they let you swap one expression for another when solving or simplifying.',
    rules: [
      'Pythagorean: sin²θ + cos²θ = 1.',
      'Quotient: tan θ = sin θ ÷ cos θ.',
      'Reciprocals: csc θ = 1 ÷ sin θ, sec θ = 1 ÷ cos θ, cot θ = 1 ÷ tan θ.',
      'Dividing the Pythagorean identity by cos²θ gives 1 + tan²θ = sec²θ.',
      'Given one ratio and the quadrant, the identity gives the others.',
    ],
    example:
      'sin θ = 3/5 with θ acute: cos²θ = 1 − 9/25 = 16/25, so cos θ = 4/5 and tan θ = (3/5) ÷ (4/5) = 3/4.',
    tip: 'When an expression looks tangled, write every tan, csc, sec and cot in terms of sin and cos. The mess usually collapses.',
  },
  {
    id: 'equations',
    title: 'Solving trig equations',
    start: '31:56',
    intro:
      'A trig equation asks which angles give a ratio. Because the wave repeats, there is usually more than one answer, and the question tells you the range to search.',
    rules: [
      'Get the ratio alone first, as in sin θ = 1/2.',
      'Find the reference angle from the positive value of the ratio.',
      'Use CAST to see which quadrants have that sign: two of them, in a full turn.',
      'Turn each quadrant into an angle with the rules from "Angles past 90°".',
      'Check every answer is inside the range the question gives.',
    ],
    example:
      'sin θ = 1/2 for 0° ≤ θ < 360°: the reference angle is 30°, and sine is positive in quadrants 1 and 2, so θ = 30° and θ = 150°.',
    tip: 'One missing solution is the usual lost mark. Ask yourself which two quadrants carry the sign before writing the answer down.',
  },
];

const REVIEW: [string, string][] = [
  [
    'Similar triangles',
    'Two matching angles (AA) make triangles similar; matching sides share one scale factor',
  ],
  ['Scale factor', 'Large side ÷ matching small side, the same for all three pairs'],
  ['sin θ', 'opposite ÷ hypotenuse'],
  ['cos θ', 'adjacent ÷ hypotenuse'],
  ['tan θ', 'opposite ÷ adjacent, and also sin θ ÷ cos θ'],
  ['Finding an angle', 'Use sin⁻¹, cos⁻¹ or tan⁻¹ on the ratio'],
  ['Pythagoras', 'a² + b² = c², with c the hypotenuse'],
  ['Sine law', 'a ÷ sin A = b ÷ sin B = c ÷ sin C'],
  ['Cosine law', 'a² = b² + c² − 2bc·cos A'],
  ['Cosine law for an angle', 'cos A = (b² + c² − a²) ÷ (2bc)'],
  ['45-45-90', 'Legs 1 and 1, hypotenuse √2'],
  ['30-60-90', 'Short leg 1, long leg √3, hypotenuse 2'],
  ['sin 30°, cos 30°, tan 30°', '1/2, √3/2, √3/3 (the same as 1/√3)'],
  ['sin 45°, cos 45°, tan 45°', '√2/2, √2/2, 1'],
  ['sin 60°, cos 60°, tan 60°', '√3/2, 1/2, √3'],
  ['Unit circle', 'The point at angle θ is (cos θ, sin θ) on a circle of radius 1'],
  ['CAST', 'Q1 all positive, Q2 sine, Q3 tangent, Q4 cosine'],
  ['Reference angle', '180° − θ in Q2, θ − 180° in Q3, 360° − θ in Q4'],
  ['Amplitude and midline', 'In y = a·sin(k(x − d)) + c: amplitude |a|, midline y = c'],
  ['Period', '360° ÷ |k|, or 2π ÷ |k| in radians'],
  ['Maximum and minimum', 'c + |a| and c − |a|'],
  ['Degrees to radians', 'Multiply by π ÷ 180; π radians = 180°'],
  ['Radians to degrees', 'Multiply by 180 ÷ π'],
  ['Arc length', 's = rθ, with θ in radians'],
  ['Pythagorean identity', 'sin²θ + cos²θ = 1, so 1 + tan²θ = sec²θ'],
  ['Reciprocals', 'csc θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ'],
  [
    'Solving a trig equation',
    'Isolate the ratio, find the reference angle, place it in the two quadrants with that sign',
  ],
];

const PRACTICE: { q: string; a: string }[] = [
  {
    q: 'Triangle ABC ~ triangle DEF. AB = 4, DE = 10 and BC = 6. What is EF?',
    a: '15, because the scale factor is 10 ÷ 4 = 2.5 and 6 × 2.5 = 15.',
  },
  {
    q: 'In a right triangle the side opposite θ is 7 and the hypotenuse is 25. What are sin θ and cos θ?',
    a: 'sin θ = 7/25. The third side is 24, so cos θ = 24/25.',
  },
  {
    q: 'A right triangle has legs 8 and 15. How long is the hypotenuse?',
    a: '17, since 8² + 15² = 64 + 225 = 289 = 17².',
  },
  {
    q: 'Two sides of a triangle are 6 and 10 with a 60° angle between them. How long is the third side?',
    a: '√76 = 2√19. By the cosine law, a² = 36 + 100 − 2(6)(10)(1/2) = 76.',
  },
  {
    q: 'A 30-60-90 triangle has hypotenuse 14. How long are the other two sides?',
    a: 'The short leg is 7 and the long leg is 7√3.',
  },
  {
    q: 'What is the exact value of cos 45°?',
    a: '√2/2, from the 45-45-90 triangle: adjacent ÷ hypotenuse = 1/√2.',
  },
  {
    q: 'In which quadrants is the tangent negative?',
    a: 'Quadrants 2 and 4. By CAST, tangent is positive only in quadrants 1 and 3.',
  },
  {
    q: 'What is the reference angle for 310°?',
    a: '50°, because 310° is in quadrant 4 and 360° − 310° = 50°.',
  },
  {
    q: 'Find the exact value of sin 225°.',
    a: '−√2/2. The reference angle is 45° and sine is negative in quadrant 3.',
  },
  {
    q: 'For y = 4·sin(3x) − 2, give the amplitude, period, maximum and minimum.',
    a: 'Amplitude 4, period 360° ÷ 3 = 120°, maximum −2 + 4 = 2, minimum −2 − 4 = −6.',
  },
  { q: 'Write 210° in radians.', a: '7π/6, since 210 × π/180 = 7π/6.' },
  { q: 'Write 5π/4 radians in degrees.', a: '225°, since 5π/4 × 180/π = 225.' },
  {
    q: 'If cos θ = 5/13 and θ is acute, what are sin θ and tan θ?',
    a: 'sin θ = 12/13 and tan θ = 12/5, from sin²θ = 1 − 25/169 = 144/169.',
  },
  {
    q: 'Solve cos θ = −1/2 for 0° ≤ θ < 360°.',
    a: 'θ = 120° and θ = 240°. The reference angle is 60°, and cosine is negative in quadrants 2 and 3.',
  },
];

/** The PSAT trigonometry guide: the ten topics of a JensenMath video, in our own words. */
export const TRIGONOMETRY: Guide = {
  title: 'Trigonometry',
  blurb:
    'Ten must-know trigonometry topics, from similar triangles and SOHCAHTOA to the unit circle, radians, identities and solving equations. Rules, worked examples, exact values and practice, with each topic linked to its part of the video.',
  folder: 'trigonometry',
  href: '/psat/trigonometry',
  video: {
    url: 'https://www.youtube.com/watch?v=v4eUxyMip0c',
    label: 'JensenMath, “All of TRIGONOMETRY in 36 minutes! (top 10 must knows)” on YouTube',
  },
  topics: TOPICS,
  figures: FIGURES,
  review: REVIEW,
  practice: PRACTICE,
  problems: TRIGONOMETRY_PROBLEMS,
};

export function PsatTrigonometryGuide() {
  return <StudyGuide guide={TRIGONOMETRY} />;
}

/** One Trigonometry chapter as a sub-module: its notes and 25 problems. */
export function PsatTrigonometryTopic({ topicId }: { topicId: string }) {
  return <GuideTopicPage guide={TRIGONOMETRY} topicId={topicId} />;
}
