import { GEOMETRY_EOC_2_PROBLEMS } from './psat-geometry-eoc-2-problems';
import { type Guide, GuideTopicPage, StudyGuide, type Topic } from './study-guide';

const FIGURES: Guide['figures'] = {
  trapezoids: {
    file: 'trapezoids',
    alt: 'A trapezoid with bases 8 and 16 and a midsegment of 12 halfway up. The midsegment is half the sum of the bases and the area is half the height times the sum of the bases.',
  },
  polygons: {
    file: 'polygons',
    alt: 'A regular hexagon with its apothem drawn to the middle of one side. The area of a regular polygon is half the apothem times the perimeter, and the area of a triangle is half the base times the height.',
  },
  similar: {
    file: 'similar',
    alt: 'Two similar rectangles, 3 by 4 and 9 by 12. Matching sides are in the same ratio, lengths scale by k and areas by k squared.',
  },
  scale: {
    file: 'scale',
    alt: 'A square dilated by a scale factor of 2. Lengths are multiplied by k, areas and surface areas by k squared and volumes by k cubed.',
  },
  circleeq: {
    file: 'circleeq',
    alt: 'A circle on a grid with centre (2, minus 1) and radius 5. Its equation is (x minus 2) squared plus (y plus 1) squared equals 25: take the opposite sign of the numbers in the equation.',
  },
  distance: {
    file: 'distance',
    alt: 'Two points on a grid joined by a segment, with the horizontal and vertical steps drawn as the legs of a right triangle. The distance is the square root of the sum of the squares of the steps.',
  },
  chords: {
    file: 'chords',
    alt: 'A circle with a chord AB and a diameter through the centre perpendicular to it. The diameter bisects the chord and its arc, and half the chord, the distance to the centre and the radius make a right triangle.',
  },
  arcs: {
    file: 'arcs',
    alt: 'A circle with a central angle and an inscribed angle that intercept the same arc. The central angle equals the arc and the inscribed angle is half of it.',
  },
  revolve: {
    file: 'revolve',
    alt: 'A rectangle spun about a vertical line makes a cylinder, a right triangle with a leg on the line makes a cone and a semicircle makes a sphere. A shape held away from the line leaves a hollow middle.',
  },
  construct: {
    file: 'construct',
    alt: 'A perpendicular bisector built with arcs from both ends of a segment, opened wider than half of it. One counterexample is enough to make a claim false.',
  },
  final: {
    file: 'final',
    alt: 'The Geometry EOC Part 2 facts on one page: trapezoids, areas, similar figures, scale factor, the equation of a circle, distance, chords, inscribed angles, solids of revolution and polygon angle sums.',
  },
};

const TOPICS: Topic[] = [
  {
    id: 'trapezoids',
    title: 'Trapezoids: midsegment and area',
    start: '2:30',
    intro:
      'A trapezoid has one pair of parallel sides, the bases. The midsegment joins the midpoints of the two legs: it runs parallel to the bases, it is half their sum, and it sits halfway up, so it cuts the height in two.',
    rules: [
      'Midsegment = ½ × (base 1 + base 2), so the two bases add up to twice the midsegment.',
      'Area = ½ × height × (base 1 + base 2).',
      'Given the area and the bases, the height is 2 × area ÷ (base 1 + base 2).',
      'In an isosceles trapezoid the legs are equal and opposite angles add up to 180°.',
      'Drop a perpendicular from each end of the short base: each end sticks out by half the difference of the bases, which gives a right triangle for the leg or the height.',
    ],
    example:
      'Bases 8 and 20 with a height of 6: the midsegment is (8 + 20) ÷ 2 = 14 and the area is ½ × 6 × 28 = 84.',
    tip: 'For the part above or below the midsegment, use that part’s own height (half the whole) and its own two bases.',
  },
  {
    id: 'polygons',
    title: 'Areas of triangles and regular polygons',
    intro:
      'Most area questions are one formula and one missing length. A regular polygon is handled with its apothem, the distance from the centre to the middle of a side, which turns the polygon into equal triangles.',
    rules: [
      'Triangle: area = ½ × base × height. In a right triangle the two legs are the base and the height.',
      'Regular polygon: area = ½ × apothem × perimeter, and the perimeter is the number of sides times the side length.',
      'Working backwards: base = 2 × area ÷ height, and apothem = 2 × area ÷ perimeter.',
      'A composite shape is the sum of simple pieces; a cut-out is the big area minus the piece removed.',
      'Congruent figures have equal areas, so find the area of whichever copy is easier.',
    ],
    example:
      'A regular hexagon with sides of 6 and an apothem of 5 has perimeter 36, so its area is ½ × 5 × 36 = 90.',
    tip: 'Check what the question gives you: a side length is not a perimeter, and a slant height is not an apothem.',
  },
  {
    id: 'similar',
    title: 'Similar figures and proportions',
    start: '11:32',
    intro:
      'Similar figures have the same shape, so matching sides are in the same ratio. Write the proportion with the same two measurements on both sides, then cross multiply.',
    rules: [
      'Matching sides are proportional: a/b = c/d, which gives ad = bc.',
      'Keep the same order on both sides: “length over width” on the left means “length over width” on the right.',
      'In similar triangles the letters of the names match in order: AB/BC = DE/EF.',
      'A line parallel to one side of a triangle cuts off a smaller, similar triangle.',
      'Lengths and perimeters are in the ratio k; areas are in the ratio k².',
    ],
    example:
      'A 6-foot person casts a 4-foot shadow while a flagpole casts a 20-foot shadow. Then 6/4 = H/20, so 4H = 120 and H = 30 feet.',
    tip: 'Name each number before you write the proportion. Mixing up which figure is which is the most common slip.',
  },
  {
    id: 'scale',
    title: 'Scale factor: lengths, areas and volumes',
    intro:
      'A dilation multiplies every length by the scale factor k. Areas and volumes do not grow at the same rate: a shape twice as long has four times the area and eight times the volume.',
    rules: [
      'Lengths, perimeters, radii and heights are multiplied by k.',
      'Areas and surface areas are multiplied by k².',
      'Volumes are multiplied by k³.',
      'From two areas, k is the square root of their ratio. From two volumes, k is the cube root.',
      'A scale factor between 0 and 1 makes the figure smaller; k = 1 changes nothing.',
    ],
    example:
      'Two similar solids have volumes of 8 and 216. The ratio is 27, so k = 3 and their surface areas are in the ratio 9.',
    tip: 'Surface area is an area, so it uses k², not k. Read the units: square units point at k², cubic units at k³.',
  },
  {
    id: 'circleeq',
    title: 'The equation of a circle',
    start: '3:29',
    intro:
      'A circle with centre (h, k) and radius r has the equation (x − h)² + (y − k)² = r². Read the centre by taking the opposite of the number inside each bracket, and remember the right-hand side is r², not r.',
    rules: [
      '(x − h)² + (y − k)² = r², with centre (h, k) and radius r.',
      '(x + 2)² + (y − 3)² = 49 has centre (−2, 3) and radius 7: the signs flip.',
      'To write the equation from a centre and a point on the circle, r² is the squared distance between them.',
      'The centre is the midpoint of a diameter, and the radius is half the diameter’s length.',
      'For x² + y² + Dx + Ey = F, complete the square: the centre is (−D/2, −E/2) and r² = (D/2)² + (E/2)² + F.',
    ],
    example:
      'A circle has centre (2, −1) and passes through (6, 2). Then r² = 4² + 3² = 25, so the equation is (x − 2)² + (y + 1)² = 25.',
    tip: 'Compare the squared distance with r² and you never need a square root to decide whether a point is inside, on or outside.',
  },
  {
    id: 'distance',
    title: 'Distance, midpoint and the coordinate plane',
    intro:
      'The distance formula is the Pythagorean theorem written with coordinates: the horizontal and vertical steps are the legs of a right triangle. The midpoint simply averages the coordinates.',
    rules: [
      'Distance = √((x₂ − x₁)² + (y₂ − y₁)²).',
      'Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
      'Given one endpoint and the midpoint, take the same step again to reach the other endpoint.',
      'Perpendicular lines have slopes that multiply to −1, which is how you check for a right angle.',
      'Pythagorean triples (3-4-5, 5-12-13, 8-15-17, 7-24-25) turn up again and again, so learn to spot them.',
    ],
    example:
      'From (1, 2) to (13, 7): Δx = 12 and Δy = 5, so the distance is √(144 + 25) = √169 = 13.',
    tip: 'Subtract in the same order for both coordinates, and square before you worry about signs.',
  },
  {
    id: 'chords',
    title: 'Chords, diameters and arcs',
    start: '5:25',
    intro:
      'A chord joins two points on a circle. A diameter perpendicular to a chord cuts both the chord and its arc in half, and the right triangle it leaves behind links the chord, the radius and the distance from the centre.',
    rules: [
      'A diameter perpendicular to a chord bisects the chord and bisects its arc.',
      'Half the chord, the distance from the centre to the chord, and the radius form a right triangle: half² + distance² = r².',
      'Congruent chords of the same circle cut off congruent arcs.',
      'A diameter cuts the circle into two arcs of 180°, and all the arcs of a circle add up to 360°.',
      'When two expressions describe the same half chord or the same arc, set them equal and solve.',
    ],
    example:
      'A chord of length 48 lies 7 units from the centre. Half the chord is 24, so r² = 24² + 7² = 625 and the radius is 25.',
    tip: 'Draw the radius to one end of the chord: the right triangle you need is already in the picture.',
  },
  {
    id: 'arcs',
    title: 'Arcs, central angles and inscribed angles',
    intro:
      'A central angle has its vertex at the centre and equals its arc. An inscribed angle has its vertex on the circle and is half its arc, so two inscribed angles on the same arc are equal.',
    rules: [
      'Central angle = the arc it intercepts.',
      'Inscribed angle = half the arc it intercepts, so the arc is twice the angle.',
      'Inscribed angles that intercept the same arc are congruent.',
      'An angle inscribed in a semicircle (its sides ending at a diameter) is a right angle.',
      'Opposite angles of a quadrilateral inscribed in a circle add up to 180°.',
      'A sector with a central angle of n° is n/360 of the circle, for both its arc and its area.',
    ],
    example:
      'An inscribed angle of 35° intercepts an arc of 70°, and the rest of the circle is 360° − 70° = 290°.',
    tip: 'Decide first where the vertex is: at the centre the angle equals the arc, on the circle it is half.',
  },
  {
    id: 'revolve',
    title: 'Solids of revolution',
    start: '0:19',
    intro:
      'Spinning a flat shape all the way round a line sweeps out a solid. A shape with a side on the line fills the middle; a shape held away from the line leaves a hollow.',
    rules: [
      'Rectangle with a side on the line → cylinder. Right triangle with a leg on the line → cone. Semicircle on its diameter → sphere. Quarter circle → hemisphere.',
      'A triangle spun about one of its sides gives two cones joined at their base (a double cone).',
      'A shape that does not touch the line → a hollow tube: π(R² − r²)h, outer radius minus inner.',
      'Volumes: cylinder πr²h, cone ⅓πr²h, sphere ⁴⁄₃πr³, hemisphere ⅔πr³.',
      'Surface areas: cylinder 2πr² + 2πrh, cone πr² + πrl with r² + h² = l².',
    ],
    example:
      'A right triangle with legs 3 and 4, spun about the leg of 4, makes a cone with r = 3 and h = 4, so its volume is ⅓ × 9 × 4 × π = 12π.',
    tip: 'The leg or side on the line is the height; the distance out to the far edge is the radius.',
  },
  {
    id: 'construct',
    title: 'Constructions and counterexamples',
    intro:
      'A compass and straightedge can bisect a segment or an angle, with no measuring. Then come the two ideas the test likes to pair with them: the angle sum of a polygon, and the single example that makes a claim false.',
    rules: [
      'Perpendicular bisector: open the compass to more than half the segment and draw an arc from each end; the line through the two crossings is the bisector. A smaller opening makes arcs that never meet.',
      'An angle bisector splits an angle in two; bisecting a half again gives a quarter.',
      'The interior angles of a polygon with s sides add up to (s − 2) × 180°.',
      'Each interior angle of a regular polygon is (s − 2) × 180° ÷ s, and each exterior angle is 360° ÷ s.',
      'A counterexample is one case that fits the claim and breaks it. A claim that is always true has none.',
    ],
    example:
      'Each interior angle of a regular polygon is 150°, so each exterior angle is 30° and the polygon has 360 ÷ 30 = 12 sides.',
    tip: 'To disprove “every A is a B”, look for the odd A: a long rectangle, a non-square rhombus, a lopsided trapezoid.',
  },
  {
    id: 'final',
    title: 'Final test: everything together',
    intro:
      'Fifty problems that mix all ten chapters: trapezoids, areas, similar figures, scale factor, circle equations, distance, chords, inscribed angles, solids of revolution, constructions and counterexamples. Name the idea before you start the arithmetic.',
    rules: [
      'Midsegment ½(b₁ + b₂); trapezoid area ½h(b₁ + b₂); regular polygon ½ × apothem × perimeter.',
      'Similar: sides proportional, lengths × k, areas × k², volumes × k³.',
      '(x − h)² + (y − k)² = r², centre (h, k), and d = √(Δx² + Δy²).',
      'A diameter perpendicular to a chord bisects it and its arc; half² + d² = r².',
      'Central angle = arc; inscribed angle = half the arc; a diameter gives a right angle.',
      'Spinning: rectangle → cylinder, right triangle → cone, semicircle → sphere; (s − 2) × 180° for polygon angles.',
    ],
    example:
      'Two similar solids have surface areas 4 and 36, so k = 3 and their volumes are in the ratio 27.',
    tip: 'Read for the key word first: trapezoid, similar, scale, circle, distance, chord, inscribed, spun, or polygon.',
  },
];

const REVIEW: Guide['review'] = [
  ['Trapezoid midsegment', '½(b₁ + b₂), halfway up and parallel to the bases'],
  ['Trapezoid area', '½ × h × (b₁ + b₂)'],
  ['Isosceles trapezoid', 'equal legs; opposite angles add to 180°'],
  ['Triangle area', '½ × base × height (legs, in a right triangle)'],
  ['Regular polygon area', '½ × apothem × perimeter'],
  ['Similar figures', 'matching sides proportional; a/b = c/d gives ad = bc'],
  ['Parallel to one side', 'cuts off a smaller similar triangle'],
  ['Scale factor k', 'lengths × k, areas and surface areas × k², volumes × k³'],
  ['Finding k', '√(area ratio); cube root of the volume ratio'],
  ['Circle equation', '(x − h)² + (y − k)² = r², centre (h, k), radius √r²'],
  ['From the general form', 'centre (−D/2, −E/2); r² = (D/2)² + (E/2)² + F'],
  ['Inside, on, outside', 'compare the squared distance with r²'],
  ['Distance', '√((x₂ − x₁)² + (y₂ − y₁)²)'],
  ['Midpoint', '((x₁ + x₂)/2, (y₁ + y₂)/2); same step again for the far endpoint'],
  ['Perpendicular slopes', 'negative reciprocals, product −1'],
  ['Diameter ⊥ chord', 'bisects the chord and its arc; half² + d² = r²'],
  ['Central and inscribed', 'central = arc; inscribed = ½ arc; same arc ⇒ equal'],
  ['Angle on a diameter', '90°; cyclic quadrilateral: opposite angles 180°'],
  ['Sector of n°', 'n/360 of the circle, for arc and for area'],
  ['Spinning a shape', 'rectangle → cylinder, right triangle → cone, semicircle → sphere'],
  ['Hollow tube', 'π(R² − r²)h'],
  ['Cone', 'volume ⅓πr²h; surface πr² + πrl with r² + h² = l²'],
  ['Polygon angles', 'sum (s − 2) × 180°; regular: ÷ s; exterior 360° ÷ s'],
  ['Counterexample', 'one case that fits the claim and breaks it'],
];

const PRACTICE: Guide['practice'] = [
  { q: 'A trapezoid has bases of 7 and 15. How long is its midsegment?', a: '11' },
  { q: 'A trapezoid has bases of 5 and 11 and a height of 4. What is its area?', a: '32' },
  {
    q: 'A regular octagon has sides of 4 and an apothem of 5. What is its area?',
    a: '80',
  },
  {
    q: 'Two similar rectangles have matching sides of 3 and 12. The smaller has an area of 10. What is the area of the larger?',
    a: '160',
  },
  {
    q: 'A solid is dilated by a scale factor of 4. Its surface area is multiplied by what number?',
    a: '16',
  },
  { q: 'What is the centre of the circle (x + 5)² + (y − 2)² = 81?', a: '(−5, 2)' },
  { q: 'What is the radius of that circle?', a: '9' },
  { q: 'What is the distance between (2, 3) and (10, 18)?', a: '17' },
  {
    q: 'A chord of length 16 lies 6 units from the centre of a circle. What is the radius?',
    a: '10',
  },
  { q: 'An inscribed angle intercepts an arc of 96°. How big is the angle?', a: '48°' },
  {
    q: 'A rectangle 2 by 7 is spun about its side of length 7. What is the volume of the solid?',
    a: '28π',
  },
  {
    q: 'Each exterior angle of a regular polygon is 24°. How many sides does it have?',
    a: '15',
  },
];

/** Geometry EOC Part 2: ten chapters and a final test, in our own words from the second video. */
export const GEOMETRY_EOC_2: Guide = {
  title: 'Geometry EOC Part 2',
  blurb:
    'Trapezoids and areas, similar figures and proportions, scale factor with areas and volumes, the equation of a circle, distance and midpoint, chords and arcs, central and inscribed angles, solids of revolution, and constructions with counterexamples. Each chapter has a diagram, notes and 50 original problems from easy to hard, and a final test mixes them all.',
  folder: 'geometry-eoc-2',
  href: '/psat/geometry-eoc-2',
  video: {
    url: 'https://www.youtube.com/watch?v=Yb1xaZeXG1k',
    label: 'Mr. Sedano’s Class, “Florida Geometry EOC Released Test Questions #16-30” on YouTube',
  },
  topics: TOPICS,
  figures: FIGURES,
  review: REVIEW,
  practice: PRACTICE,
  problems: GEOMETRY_EOC_2_PROBLEMS,
};

export function PsatGeometryEoc2Guide() {
  return <StudyGuide guide={GEOMETRY_EOC_2} />;
}

/** One Geometry EOC Part 2 chapter as a sub-module: its notes and 50 problems. */
export function PsatGeometryEoc2Topic({ topicId }: { topicId: string }) {
  return <GuideTopicPage guide={GEOMETRY_EOC_2} topicId={topicId} />;
}
