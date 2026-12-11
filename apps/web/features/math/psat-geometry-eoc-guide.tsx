import { GEOMETRY_EOC_PROBLEMS } from './psat-geometry-eoc-problems';
import { type Guide, GuideTopicPage, StudyGuide, type Topic } from './study-guide';

const FIGURES: Guide['figures'] = {
  trig: {
    file: 'trig',
    alt: 'Right triangle JKL with the right angle at L. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse and tangent is opposite over adjacent. The sine of one acute angle equals the cosine of the other.',
  },
  segment: {
    file: 'segment',
    alt: 'Segment MN with point P between them so that MP to PN is 2 to 1. The segment is three equal steps and P is two steps from M, so P is two thirds of the way from M to N.',
  },
  dilation: {
    file: 'dilation',
    alt: 'A square dilated by a scale factor of 2. Lengths are multiplied by k, areas and surface areas by k squared, and volumes by k cubed.',
  },
  transversal: {
    file: 'transversal',
    alt: 'Two parallel lines cut by a transversal. Alternate interior and corresponding angles are equal. Consecutive interior angles and a linear pair add up to 180 degrees.',
  },
  parallelogram: {
    file: 'parallelogram',
    alt: 'A parallelogram with its diagonals. Opposite sides and angles are equal, consecutive angles add to 180 degrees and the diagonals bisect each other. Rectangles have equal diagonals; rhombuses have perpendicular diagonals.',
  },
  logic: {
    file: 'logic',
    alt: 'The statement if p then q, its converse if q then p, its inverse if not p then not q, and its contrapositive if not q then not p. The statement and its contrapositive are equivalent, and so are the converse and the inverse.',
  },
  congruence: {
    file: 'congruence',
    alt: 'A triangle and its reflection. Translations, reflections and rotations keep size and shape, so the image is congruent. A dilation changes size, so it is not. Letters in a congruence statement match in order.',
  },
  circles: {
    file: 'circles',
    alt: 'A circle with a central angle and an inscribed angle that intercept the same arc. The central angle equals the arc and the inscribed angle is half the arc.',
  },
  coordinates: {
    file: 'coordinates',
    alt: 'Midpoint, slope and perpendicular slopes on the coordinate plane. The midpoint averages the coordinates. Perpendicular lines have negative reciprocal slopes, so two legs of a right triangle have slopes whose product is negative one.',
  },
  solids: {
    file: 'solids',
    alt: 'A cone with radius 3, height 4 and slant height 5. Its surface area is pi r squared plus pi r l, which is 24 pi. Slicing a solid gives circles, rectangles, triangles or trapezoids depending on the direction of the cut.',
  },
  trapezoid: {
    file: 'trapezoid',
    alt: 'A trapezoid with bases 6 and 12 and a midsegment of 9 halfway down. The midsegment is half the sum of the bases, the area is half the height times the sum of the bases, and a regular polygon has area half the apothem times the perimeter.',
  },
  similar: {
    file: 'similar',
    alt: 'Two similar rectangles. Matching sides are in the same ratio, so 3 over 4 equals 18 over 24. Lengths scale by k, areas by k squared.',
  },
  circleeq: {
    file: 'circleeq',
    alt: 'A circle on a grid with center (1, minus 4) and radius 3. The equation is (x minus h) squared plus (y minus k) squared equals r squared, with center (h, k); take the opposite sign of the numbers in the equation. The distance formula is the square root of delta x squared plus delta y squared.',
  },
  chords: {
    file: 'chords',
    alt: 'A circle with a chord AB and a diameter CD that is its perpendicular bisector. The diameter bisects the chord and its arc, so arc AC equals arc CB, and arc CD is a semicircle of 180 degrees.',
  },
  revolve: {
    file: 'revolve',
    alt: 'A rectangle touching a vertical line makes a cylinder when rotated, and a right triangle with a leg on the line makes a cone. A semicircle makes a sphere. A perpendicular bisector is built with arcs from both endpoints, opened wider than half the segment.',
  },
  final: {
    file: 'final',
    alt: 'The Geometry EOC facts on one page: trig ratios, ratios on a segment, dilations, parallel lines, parallelograms, converse and contrapositive, congruence, circle angles, midpoint and slope, and surface area.',
  },
};

const TOPICS: Topic[] = [
  {
    id: 'trig',
    title: 'Right-triangle trigonometry',
    start: '0:15',
    intro:
      'In a right triangle, the sine, cosine and tangent of an acute angle are ratios of two sides. Draw the triangle first, put the letters in the right places, and decide which sides are opposite, adjacent and the hypotenuse for the angle you are asked about.',
    rules: [
      'SOH CAH TOA: sine = opposite ÷ hypotenuse, cosine = adjacent ÷ hypotenuse, tangent = opposite ÷ adjacent.',
      'The hypotenuse is across from the right angle. The opposite side is across from the angle you are using.',
      'The two acute angles are complementary, so the sine of one equals the cosine of the other: sin A = cos(90° − A).',
      'If sin (one expression)° = cos (another)°, the two angles add up to 90°.',
      'To find the third side, use the Pythagorean theorem: a² + b² = c².',
    ],
    example:
      'In a right triangle with legs 8 and 15 and hypotenuse 17, the sine of the angle opposite the 8 is 8/17. The cosine of the other acute angle is also 8/17.',
    tip: 'Sketch and label the triangle before you pick a ratio. In triangle JKL with the right angle at L, the hypotenuse is JK, the side across from L.',
  },
  {
    id: 'segment',
    title: 'Points on a segment',
    start: '2:06',
    intro:
      'When a point splits a segment in a ratio m : n, think in equal steps. The whole segment is m + n steps, and the point is m of them from the start. Then use that fraction of the change in x and of the change in y.',
    rules: [
      'MP : PN = m : n means P is m/(m + n) of the way from M to N.',
      'New coordinate = start + fraction × (end − start), done for x and for y separately.',
      'A midpoint is the case 1 : 1, one half of the way.',
      'To find an endpoint from a point and a ratio, work out the size of one step and then take all the steps.',
    ],
    example:
      'M is at x = 1 and N is at x = 13, and MP : PN = 1 : 3. That is 4 steps, P is 1/4 of the way, and 1/4 of 12 is 3, so P is at x = 4.',
    tip: 'A ratio of 2 : 1 does not mean “2/1 of the way”. Add the parts first: 2 + 1 = 3, so the point is 2/3 of the way.',
  },
  {
    id: 'dilation',
    title: 'Dilations and scale factor',
    start: '4:18',
    intro:
      'A dilation multiplies every length by the scale factor k. A scale factor greater than 1 makes the figure bigger, between 0 and 1 makes it smaller, and exactly 1 changes nothing. Areas and volumes change by powers of k.',
    rules: [
      'Lengths and perimeters are multiplied by k.',
      'Areas and surface areas are multiplied by k².',
      'Volumes are multiplied by k³.',
      'A dilation about the origin sends (x, y) to (kx, ky).',
      'To find k from two areas, take the square root of their ratio. From two volumes, take the cube root.',
    ],
    example:
      'A solid with a volume of 40 is dilated by a scale factor of 3. The volume of the image is 40 × 3³ = 40 × 27 = 1080.',
    tip: 'Surface area is an area, so it uses k², not k. A scale factor between 0 and 1 shrinks the area, it does not enlarge it.',
  },
  {
    id: 'transversal',
    title: 'Parallel lines and a transversal',
    start: '6:25',
    intro:
      'When two parallel lines are cut by a transversal, the eight angles take only two sizes. Name the relationship between the two angles in the problem, write the equation it gives, and solve one unknown at a time.',
    rules: [
      'Alternate interior, alternate exterior, corresponding and vertical angles are equal.',
      'Consecutive (same-side) interior angles add up to 180°, and so does a linear pair.',
      'With two unknowns, use one pair of angles to find x first, then a second pair to find y.',
      'Check the answer by looking at whether each angle is x, 180° − x, or a larger expression you have found.',
    ],
    example:
      'Two consecutive interior angles are x and 110. Then x + 110 = 180, so x = 70. If an alternate interior angle to the 110° angle is (x + y), then x + y = 110 and y = 40.',
    tip: 'Say the name of the pair out loud: “inside, same side” means consecutive interior and 180°.',
  },
  {
    id: 'parallelogram',
    title: 'Parallelograms and special quadrilaterals',
    start: '8:22',
    intro:
      'A parallelogram has two pairs of parallel sides. Some properties are true for every parallelogram, and others belong only to special ones: rectangles, rhombuses and squares. Test each statement against all parallelograms.',
    rules: [
      'Every parallelogram: opposite sides parallel and congruent, opposite angles congruent, consecutive angles supplementary, diagonals bisect each other.',
      'Rectangle: also four right angles and congruent diagonals.',
      'Rhombus: also four congruent sides, perpendicular diagonals, and diagonals that bisect the angles.',
      'Square: every property of a rectangle and a rhombus.',
      'The half-diagonals of a rhombus and its side form a right triangle.',
    ],
    example:
      'The diagonals of a rhombus are 10 and 24. Each half-diagonal is 5 and 12, so the side is √(25 + 144) = 13.',
    tip: '“Must be true for all” is the key phrase. A property that holds for a rectangle only is not a property of every parallelogram.',
  },
  {
    id: 'logic',
    title: 'Converse, inverse and contrapositive',
    start: '9:20',
    intro:
      'A conditional statement has the form “if p, then q”. You can switch the parts, negate them, or do both, and each new statement has a name. Know which statements always share a truth value with the original.',
    rules: [
      'Converse: switch the parts, “if q, then p”.',
      'Inverse: negate both parts, “if not p, then not q”.',
      'Contrapositive: switch and negate, “if not q, then not p”.',
      'A statement and its contrapositive are always both true or both false.',
      'The converse and the inverse always have the same truth value as each other, but not necessarily as the original.',
      'To show a statement is false, give one counterexample.',
    ],
    example:
      'Statement: “If a number ends in 0, then it is divisible by 10.” Converse: “If a number is divisible by 10, then it ends in 0.” Contrapositive: “If a number is not divisible by 10, then it does not end in 0.”',
    tip: 'To write the contrapositive, do the converse first, then put “not” on both parts.',
  },
  {
    id: 'congruence',
    title: 'Congruence and transformations',
    start: '10:40',
    intro:
      'Two figures are congruent when one can be moved onto the other. Translations, reflections and rotations move a figure without changing its size, so the image is congruent. A dilation changes the size, so it is not. In a congruence statement, the letters match in order.',
    rules: [
      'Rigid motions (translation, reflection, rotation) give a congruent image. A dilation by a factor other than 1 does not.',
      'Translation by (a, b): (x, y) → (x + a, y + b). Reflection over the x-axis: (x, −y). Over the y-axis: (−x, y). Rotation by 180°: (−x, −y).',
      'In triangle ABC ≅ triangle DEF, A matches D, B matches E and C matches F, so AB matches DE.',
      'To describe the move, compare one vertex before and after, one coordinate at a time.',
      'SSS: triangles with three matching side lengths are congruent.',
    ],
    example:
      'A point (3, 5) moves to (7, −5). The x-coordinate gained 4 and the y-coordinate changed sign, so the rule is (x, y) → (x + 4, −y).',
    tip: 'A rule that multiplies x or y by a number other than 1 or −1 is a dilation or a stretch, so the image is not congruent.',
  },
  {
    id: 'circles',
    title: 'Central and inscribed angles',
    start: '13:41',
    intro:
      'A central angle has its vertex at the centre of the circle, and an inscribed angle has its vertex on the circle. Both can intercept the same arc, and the arc is the link between them.',
    rules: [
      'A central angle equals its intercepted arc.',
      'An inscribed angle is half its intercepted arc, so it is half the central angle on the same arc.',
      'Inscribed angles on the same arc are equal.',
      'An angle inscribed in a semicircle (on a diameter) is 90°.',
      'Opposite angles of a quadrilateral inscribed in a circle add up to 180°, and all the arcs of a circle add up to 360°.',
    ],
    example:
      'An inscribed angle is (3x + 4)° and its arc is (8x − 4)°. Half the arc is the angle: 3x + 4 = (8x − 4) ÷ 2 = 4x − 2, so x = 6 and the angle is 22°.',
    tip: 'Say which arc the angle “looks at” before you write any equation.',
  },
  {
    id: 'coordinates',
    title: 'Midpoints, slopes and right triangles',
    start: '16:52',
    intro:
      'Coordinate geometry uses a few formulas over and over. The midpoint averages the coordinates, slope is rise over run, and two lines are perpendicular when their slopes are negative reciprocals. Together they show whether a triangle has a right angle.',
    rules: [
      'Midpoint = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2).',
      'To find the other endpoint from a midpoint M and an endpoint A, double M and subtract A: 2M − A.',
      'Slope = (y₂ − y₁) ÷ (x₂ − x₁).',
      'Perpendicular lines have slopes whose product is −1. Parallel lines have equal slopes.',
      'A triangle is a right triangle if two of its sides are perpendicular.',
      'Distance = √((x₂ − x₁)² + (y₂ − y₁)²).',
    ],
    example:
      'A has slope 1/5 to B and slope −5 to C from the same vertex. The product is −1, so the two sides are perpendicular and the angle is a right angle.',
    tip: 'When you are given the midpoint and one endpoint, do not find the midpoint again. You already have it, so work backwards.',
  },
  {
    id: 'solids',
    title: 'Solids, cross-sections and surface area',
    start: '19:26',
    intro:
      'A cross-section is the flat shape you see when a plane slices through a solid. The shape depends on the direction of the cut. Surface area and volume formulas finish the topic, and the slant height of a cone is part of its surface area.',
    rules: [
      'Parallel to the base: a cone gives a circle, a cylinder a circle, a pyramid a smaller copy of its base, a prism a copy of its base.',
      'A cut through a cone’s apex gives a triangle. A straight cut of a prism or cylinder gives a rectangle. An off-centre vertical cut of a pyramid gives a trapezoid.',
      'Cone: surface area = πr² + πrl, and r² + h² = l² where l is the slant height.',
      'Cylinder: surface area = 2πr² + 2πrh. Sphere: 4πr². Rectangular prism: 2(lw + lh + wh).',
      'Volumes: cylinder πr²h, cone ⅓πr²h, pyramid ⅓ × base × h, sphere ⁴⁄₃πr³.',
    ],
    example:
      'A cone has radius 6 and slant height 10. Its surface area is π(6)² + π(6)(10) = 36π + 60π = 96π.',
    tip: 'Use the slant height in the side area and the vertical height in the volume. They are not the same number.',
  },
  {
    id: 'trapezoid',
    title: 'Trapezoids, triangles and areas',
    start: '2:30',
    url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
    intro:
      'Area problems come down to remembering the right formula and finding the missing length. For a trapezoid, the midsegment joins the midpoints of the two non-parallel sides, runs parallel to the bases and sits halfway up, so it cuts the height in half.',
    rules: [
      'Triangle: area = ½ × base × height. Congruent triangles have equal areas.',
      'Trapezoid: area = ½ × height × (base 1 + base 2).',
      'Midsegment of a trapezoid = ½ × (base 1 + base 2), and it is parallel to the bases.',
      'A midsegment cuts the height in half, so the top part has half the height and the midsegment as its lower base.',
      'Opposite angles of an isosceles trapezoid add up to 180°.',
      'Regular polygon: area = ½ × apothem × perimeter. A regular pyramid adds ½ × side × slant height for each side.',
    ],
    example:
      'A trapezoid has bases 8 and 20 and a height of 6. Its area is ½ × 6 × (8 + 20) = 84, and its midsegment is (8 + 20) ÷ 2 = 14.',
    tip: 'For the part above the midsegment use its own height and its own two bases, not the whole trapezoid’s height.',
  },
  {
    id: 'similar',
    title: 'Similar figures and proportions',
    start: '11:32',
    url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
    intro:
      'Similar figures have the same shape and matching sides in the same ratio. Write the ratio for one pair of sides, then set up a proportion with the same order on both sides and solve for the missing length.',
    rules: [
      'Matching sides of similar figures are proportional: small ÷ large is the same for every pair.',
      'Keep the same order on both sides, for example length over width on both.',
      'Cross multiply: a/b = c/d means ad = bc.',
      'If the units differ, the ratio still works, and the answer is in the units of the figure you are finding.',
      'Lengths scale by k, areas by k², so the area ratio is the square of the side ratio.',
      'A line parallel to one side of a triangle makes a smaller, similar triangle.',
    ],
    example:
      'A rectangle is 15 by 20. A similar rectangle is 18 long. The ratio is 3/4 = 18/w, so 3w = 72 and w = 24.',
    tip: 'Say what each number is before you write the proportion: “length over width” on the left means “length over width” on the right.',
  },
  {
    id: 'circleeq',
    title: 'Equations and distances of circles',
    start: '3:29',
    url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
    intro:
      'A circle with centre (h, k) and radius r has the equation (x − h)² + (y − k)² = r². Read the centre by taking the opposite of the numbers added to or taken from x and y, and read r² from the right side. The distance formula tells you whether a point is inside, on or outside.',
    rules: [
      '(x − h)² + (y − k)² = r², with centre (h, k) and radius r.',
      '(x − 1)² + (y + 4)² = 9 has centre (1, −4): the signs flip. The radius is √9 = 3.',
      'The centre of a circle is the midpoint of a diameter.',
      'Distance = √((x₂ − x₁)² + (y₂ − y₁)²).',
      'A point is inside the circle if its distance to the centre is less than r, on it if equal, and outside if greater.',
    ],
    example:
      'A circle has centre (2, −1) and passes through (5, 3). Then r² = (5 − 2)² + (3 + 1)² = 9 + 16 = 25, so the equation is (x − 2)² + (y + 1)² = 25.',
    tip: 'Compare r² with the squared distance, so you do not need a square root.',
  },
  {
    id: 'chords',
    title: 'Chords, diameters and arcs',
    start: '5:25',
    url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
    intro:
      'A chord joins two points on a circle. A diameter that is perpendicular to a chord cuts the chord in half and also cuts its arc in half. Together with the right triangle from the centre, this gives lengths and arcs.',
    rules: [
      'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
      'A diameter cuts the circle into two arcs of 180°.',
      'Half the chord, the distance from the centre to the chord, and the radius form a right triangle: half² + distance² = r².',
      'Congruent chords in the same circle have congruent arcs.',
      'The full circle is 360°, and a central angle equals its arc.',
    ],
    example:
      'A diameter CD is perpendicular to chord AB and arc AC is 28°. Then arc CB is 28° too, and arc BD = 180° − 28° = 152°.',
    tip: 'Draw the radius to one end of the chord: the right triangle you need is already there.',
  },
  {
    id: 'revolve',
    title: 'Rotations, constructions and counterexamples',
    start: '0:19',
    url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
    intro:
      'Rotating a flat shape about a line sweeps out a solid. A shape touching the line fills in the middle, and one that does not touch it leaves a hollow. A compass and straightedge can bisect a segment or an angle, and one counterexample is enough to disprove a claim.',
    rules: [
      'A rectangle with a side on the line makes a cylinder; a right triangle with a leg on the line makes a cone; a semicircle on the line makes a sphere.',
      'A shape that does not touch the line leaves a hollow in the middle: its volume is the outer solid minus the inner one.',
      'Perpendicular bisector: open the compass past half the segment, draw an arc from each end, and join the two crossing points.',
      'An angle bisector splits an angle into two equal angles; bisecting again splits it into quarters.',
      'A counterexample is one example that makes a claim false. The angle sum of a polygon with s sides is (s − 2) × 180°.',
    ],
    example:
      'A rectangle 3 wide and 5 tall is spun about its 5-unit side. The solid is a cylinder with r = 3 and h = 5, so its volume is π × 9 × 5 = 45π.',
    tip: 'For a hollow shape, find the outer radius (distance to the far side) and the inner radius (distance to the near side).',
  },
  {
    id: 'final',
    title: 'Final test: everything together',
    intro:
      'Fifty problems that mix every chapter: trig, points on a segment, dilations, parallel lines, parallelograms, logic, congruence, circle angles, coordinates, solids, trapezoids, similar figures, circle equations, chords and rotations. Read each problem for the key word first.',
    rules: [
      'SOH CAH TOA, and the sine of an angle equals the cosine of its complement.',
      'MP : PN = m : n puts P m/(m + n) of the way along the segment.',
      'Lengths × k, areas × k², volumes × k³.',
      'Alternate and corresponding angles are equal; consecutive interior angles add to 180°.',
      'Contrapositive matches the statement; converse matches the inverse.',
      'Central angle = arc; inscribed angle = half the arc.',
    ],
    example:
      'The contrapositive of a true statement is true. The converse of “if two angles are vertical, then they are congruent” is false.',
    tip: 'Name the idea before you write anything: trig, ratio, scale, parallel, logic, circle, coordinates, or solid.',
  },
];

const REVIEW: Guide['review'] = [
  ['SOH CAH TOA', 'sin = opp/hyp, cos = adj/hyp, tan = opp/adj'],
  ['Acute angles in a right triangle', 'complementary; sin A = cos(90° − A)'],
  ['Ratio m : n on a segment', 'P is m/(m + n) of the way from M to N'],
  ['Dilation, scale factor k', 'lengths × k, areas × k², volumes × k³'],
  [
    'Parallel lines',
    'alternate, corresponding, vertical equal; consecutive interior, linear pair 180°',
  ],
  ['Every parallelogram', 'opposite sides and angles equal; diagonals bisect each other'],
  ['Rectangle / rhombus', 'diagonals equal / diagonals perpendicular'],
  [
    'Converse, inverse, contrapositive',
    'switch / negate both / switch and negate; contrapositive matches the statement',
  ],
  ['Congruent figures', 'rigid motions; letters match in order; SSS'],
  ['Central angle, inscribed angle', 'central = arc; inscribed = ½ arc'],
  ['Midpoint, slope', '((x₁ + x₂)/2, (y₁ + y₂)/2); rise ÷ run'],
  ['Perpendicular slopes', 'negative reciprocals, product −1'],
  ['Cone surface area', 'πr² + πrl, with r² + h² = l²'],
  ['Trapezoid', 'midsegment = ½(b₁ + b₂); area = ½ × h × (b₁ + b₂)'],
  ['Regular polygon', 'area = ½ × apothem × perimeter'],
  ['Similar figures', 'matching sides proportional; areas × k²'],
  ['Circle equation', '(x − h)² + (y − k)² = r², centre (h, k)'],
  ['Diameter ⊥ chord', 'bisects the chord and its arc; half² + distance² = r²'],
  ['Rotating a shape', 'rectangle → cylinder, right triangle → cone, semicircle → sphere'],
];

const PRACTICE: Guide['practice'] = [
  {
    q: 'In right triangle ABC with the right angle at C, sin A = 5/13. What is cos B?',
    a: '5/13',
  },
  {
    q: 'M is at x = 2 and N is at x = 14. P is on MN with MP : PN = 1 : 2. What is the x-coordinate of P?',
    a: '6',
  },
  {
    q: 'A solid has a surface area of 20. It is dilated by a scale factor of 3. What is the new surface area?',
    a: '180',
  },
  { q: 'Consecutive interior angles are x and 115°. What is x?', a: '65°' },
  { q: 'What is the contrapositive of “if p, then q”?', a: 'If not q, then not p' },
  { q: 'An inscribed angle intercepts an arc of 110°. What is the angle?', a: '55°' },
  {
    q: 'A segment has endpoint (1, 5) and midpoint (4, 2). What is the other endpoint?',
    a: '(7, −1)',
  },
  { q: 'A cone has radius 3, height 4 and slant height 5. What is its surface area?', a: '24π' },
  { q: 'A trapezoid has bases 6 and 12. How long is its midsegment?', a: '9' },
  { q: 'Similar rectangles: 3 by 4 and ? by 12. What is the missing length?', a: '9' },
  { q: 'Find the centre of the circle (x − 2)² + (y + 5)² = 49.', a: '(2, −5)' },
  {
    q: 'A diameter perpendicular to a chord cuts off arc AC = 40°. What is the whole arc AB?',
    a: '80°',
  },
];

/** The PSAT Geometry EOC guide: fifteen topics and a final test, summarised in our own words from a video. */
export const GEOMETRY_EOC: Guide = {
  title: 'Geometry EOC',
  blurb:
    'Right-triangle trig, points on a segment, dilations, parallel lines, parallelograms, converse and contrapositive, congruence and transformations, circle angles, coordinate geometry, solids, trapezoids and areas, similar figures, circle equations, chords and arcs, and rotations. Each topic has a diagram, notes and 50 original problems from easy to hard, and a final test mixes them all.',
  folder: 'geometry-eoc',
  href: '/psat/geometry-eoc',
  video: {
    url: 'https://www.youtube.com/watch?v=bo65zzGL_lk',
    label: 'Mr. Sedano’s Class, “2025 Florida Geometry EOC Released Test #1-15” on YouTube',
  },
  moreVideos: [
    {
      url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
      label: 'Mr. Sedano’s Class, “Florida Geometry EOC Released Test Questions #16-30” on YouTube',
    },
  ],
  topics: TOPICS,
  figures: FIGURES,
  review: REVIEW,
  practice: PRACTICE,
  problems: GEOMETRY_EOC_PROBLEMS,
};

export function PsatGeometryEocGuide() {
  return <StudyGuide guide={GEOMETRY_EOC} />;
}

/** One Geometry EOC chapter as a sub-module: its notes and 50 problems. */
export function PsatGeometryEocTopic({ topicId }: { topicId: string }) {
  return <GuideTopicPage guide={GEOMETRY_EOC} topicId={topicId} />;
}
