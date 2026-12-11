// Draws the Geometry EOC diagrams (our own): apps/web/public/guides/geometry-eoc/<chapter>.svg
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(__dirname, '../../../apps/web/public/guides/geometry-eoc');
const STYLE = `<style>
text{font:15px system-ui,-apple-system,'Segoe UI',sans-serif;fill:#334155}
.t{font-weight:700;font-size:17px}
.s{font-size:13px;fill:#64748b}
.n{font-size:14px;font-weight:700}
.m{text-anchor:middle}
.a{fill:#0f766e;font-weight:700}
.o{fill:#c2410c;font-weight:700}
.b{fill:#1d4ed8;font-weight:700}
.ln{stroke:#334155;stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
.th{stroke:#2563eb;stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
.dsh{stroke:#c2410c;stroke-width:2;fill:none;stroke-dasharray:6 4}
.ar{stroke:#334155;stroke-width:1.8;fill:none}
.wa{fill:#0d9488;fill-opacity:.3;stroke:none}
.wo{fill:#ea580c;fill-opacity:.3;stroke:none}
.box{fill:none;stroke:#64748b;stroke-width:1.5}
.dot{fill:#c2410c}
@media (prefers-color-scheme:dark){
text{fill:#e2e8f0}.s{fill:#94a3b8}.a{fill:#5eead4}.o{fill:#fdba74}.b{fill:#93c5fd}
.ln,.ar{stroke:#e2e8f0}.box{stroke:#94a3b8}.th{stroke:#93c5fd}.dsh{stroke:#fdba74}.dot{fill:#fdba74}
}
</style>`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const tx = (x, y, s, cls = '') =>
  `<text x="${x}" y="${y}"${cls ? ` class="${cls}"` : ''}>${esc(s)}</text>`;
const svg = (
  alt,
  body,
  h = 250,
) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${h}" width="640" height="${h}" role="img" aria-label="${esc(alt)}">
<title>${esc(alt)}</title>
${STYLE}
${body}
</svg>`;
const path_ = (pts, cls = 'ln', close = true) =>
  `<path d="M${pts.map((p) => p.join(' ')).join(' L')}${close ? ' Z' : ''}" class="${cls}"/>`;
const line = (a, b, cls = 'ln') =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${cls}"/>`;
const dot = (p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="dot"/>`;
const rows = (list, y0) =>
  list
    .map(
      ([n, r, c], i) =>
        `<rect x="20" y="${y0 + i * 28}" width="600" height="24" rx="6" class="box"/>` +
        tx(32, y0 + 17 + i * 28, n) +
        tx(330, y0 + 17 + i * 28, r, c),
    )
    .join('');

const FIGS = {
  trig: {
    alt: 'Right triangle JKL with the right angle at L. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse and tangent is opposite over adjacent. The sine of one acute angle equals the cosine of the other.',
    body: () =>
      tx(20, 28, 'SOH CAH TOA', 't') +
      path_(
        [
          [60, 200],
          [230, 200],
          [60, 70],
        ],
        'ln',
      ) +
      path_(
        [
          [60, 184],
          [76, 184],
          [76, 200],
        ],
        'ar',
        false,
      ) +
      tx(36, 214, 'L', 'n') +
      tx(236, 214, 'K', 'n') +
      tx(40, 66, 'J', 'n') +
      tx(110, 218, 'a (opposite J)', 's') +
      tx(8, 140, 'b', 's') +
      tx(160, 120, 'c (hypotenuse)', 's') +
      tx(330, 70, 'sin = opposite ÷ hypotenuse', 'a') +
      tx(330, 100, 'cos = adjacent ÷ hypotenuse', 'b') +
      tx(330, 130, 'tan = opposite ÷ adjacent', 'o') +
      tx(330, 172, 'sin J = a/c = cos K', '') +
      tx(330, 198, 'The acute angles are complementary.', 's'),
  },
  segment: {
    alt: 'Segment MN with point P between them so that MP to PN is 2 to 1. The segment is three equal steps and P is two steps from M, so P is two thirds of the way from M to N.',
    body: () =>
      tx(20, 28, 'A point P with MP : PN = 2 : 1', 't') +
      line([60, 110], [580, 110]) +
      dot([60, 110]) +
      dot([407, 110]) +
      dot([580, 110]) +
      tx(52, 140, 'M', 'n') +
      tx(400, 140, 'P', 'n') +
      tx(572, 140, 'N', 'n') +
      line([60, 84], [407, 84], 'th') +
      line([407, 84], [580, 84], 'dsh') +
      tx(200, 74, '2 steps', 'b') +
      tx(470, 74, '1 step', 'o') +
      tx(20, 184, 'P = M + 2/3 × (N − M)', 'a') +
      tx(20, 212, 'Add the parts (2 + 1 = 3). P is 2 of the 3 steps from M.', 's') +
      tx(20, 234, 'Do the x-coordinate and the y-coordinate separately.', 's'),
  },
  dilation: {
    alt: 'A square dilated by a scale factor of 2. Lengths are multiplied by k, areas and surface areas by k squared, and volumes by k cubed.',
    body: () =>
      tx(20, 28, 'Dilation by scale factor k', 't') +
      path_(
        [
          [40, 170],
          [100, 170],
          [100, 110],
          [40, 110],
        ],
        'th',
      ) +
      path_(
        [
          [150, 170],
          [270, 170],
          [270, 50],
          [150, 50],
        ],
        'ln',
      ) +
      tx(48, 192, 'side 3', 's') +
      tx(180, 192, 'side 6 (k = 2)', 's') +
      tx(330, 70, 'lengths × k', 'a') +
      tx(330, 100, 'area, surface area × k²', 'b') +
      tx(330, 130, 'volume × k³', 'o') +
      tx(330, 168, 'k > 1: bigger. 0 < k < 1: smaller.', '') +
      tx(330, 194, 'k = 1: same size.', '') +
      tx(20, 234, 'k = 2: area × 4, volume × 8.', 's'),
  },
  transversal: {
    alt: 'Two parallel lines cut by a transversal. Alternate interior and corresponding angles are equal. Consecutive interior angles and a linear pair add up to 180 degrees.',
    body: () =>
      tx(20, 28, 'Parallel lines and a transversal', 't') +
      line([40, 85], [330, 85]) +
      line([40, 175], [330, 175]) +
      line([130, 215], [260, 45], 'th') +
      `<path d="M${230} 85 L${222} 79 M${230} 85 L${222} 91" class="ar"/>` +
      tx(236, 78, '1', 'n') +
      tx(168, 78, '2', 'n') +
      tx(236, 106, '3', 'n') +
      tx(168, 106, '4', 'n') +
      tx(206, 168, '5', 'n') +
      tx(138, 168, '6', 'n') +
      tx(206, 196, '7', 'n') +
      tx(138, 196, '8', 'n') +
      tx(360, 70, 'Alternate interior: equal', 'a') +
      tx(360, 98, 'Corresponding: equal', 'a') +
      tx(360, 126, 'Vertical: equal', 'a') +
      tx(360, 154, 'Consecutive interior: add to 180°', 'o') +
      tx(360, 182, 'Linear pair: add to 180°', 'o') +
      tx(360, 222, 'Name the pair, then write the equation.', 's'),
  },
  parallelogram: {
    alt: 'A parallelogram with its diagonals. Opposite sides and angles are equal, consecutive angles add to 180 degrees and the diagonals bisect each other. Rectangles have equal diagonals; rhombuses have perpendicular diagonals.',
    body: () =>
      tx(20, 28, 'Parallelogram ABCD', 't') +
      path_(
        [
          [70, 190],
          [250, 190],
          [310, 70],
          [130, 70],
        ],
        'ln',
      ) +
      line([70, 190], [310, 70], 'dsh') +
      line([250, 190], [130, 70], 'dsh') +
      dot([190, 130]) +
      tx(52, 206, 'A', 'n') +
      tx(252, 208, 'B', 'n') +
      tx(314, 64, 'C', 'n') +
      tx(112, 62, 'D', 'n') +
      tx(198, 124, 'E', 'n') +
      tx(350, 62, 'Opposite sides: equal', 'a') +
      tx(350, 88, 'Opposite angles: equal', 'a') +
      tx(350, 114, 'Consecutive angles: 180°', 'o') +
      tx(350, 140, 'Diagonals bisect each other', 'b') +
      tx(350, 176, 'Rectangle: diagonals equal', '') +
      tx(350, 200, 'Rhombus: diagonals perpendicular', '') +
      tx(350, 224, 'Square: both', 's'),
  },
  logic: {
    alt: 'The statement if p then q, its converse if q then p, its inverse if not p then not q, and its contrapositive if not q then not p. The statement and its contrapositive are equivalent, and so are the converse and the inverse.',
    body: () =>
      tx(20, 28, 'Four forms of “if p, then q”', 't') +
      `<rect x="30" y="50" width="270" height="56" rx="8" class="box"/>` +
      tx(46, 74, 'Statement', 'a') +
      tx(46, 96, 'if p, then q', '') +
      `<rect x="340" y="50" width="270" height="56" rx="8" class="box"/>` +
      tx(356, 74, 'Converse (switch)', 'b') +
      tx(356, 96, 'if q, then p', '') +
      `<rect x="30" y="140" width="270" height="56" rx="8" class="box"/>` +
      tx(46, 164, 'Inverse (negate both)', 'b') +
      tx(46, 186, 'if not p, then not q', '') +
      `<rect x="340" y="140" width="270" height="56" rx="8" class="box"/>` +
      tx(356, 164, 'Contrapositive (both)', 'a') +
      tx(356, 186, 'if not q, then not p', '') +
      tx(30, 228, 'Statement = contrapositive. Converse = inverse. Converse can be false.', 's'),
  },
  congruence: {
    alt: 'A triangle and its reflection. Translations, reflections and rotations keep size and shape, so the image is congruent. A dilation changes size, so it is not. Letters in a congruence statement match in order.',
    body: () =>
      tx(20, 28, 'Rigid motions keep the shape', 't') +
      path_(
        [
          [40, 190],
          [140, 190],
          [40, 90],
        ],
        'th',
      ) +
      path_(
        [
          [280, 190],
          [180, 190],
          [280, 90],
        ],
        'ln',
      ) +
      line([160, 70], [160, 215], 'dsh') +
      tx(150, 232, 'mirror', 's') +
      tx(330, 62, 'Congruent: translate, reflect, rotate', 'a') +
      tx(330, 90, '(x, y) → (x + 2, −y)', '') +
      tx(330, 116, 'Not congruent: dilate (2x, 2y), stretch', 'o') +
      tx(330, 150, 'ABC ≅ DEF: A↔D, B↔E, C↔F', 'b') +
      tx(330, 176, 'AB matches DE, BC matches EF', '') +
      tx(330, 214, 'Match by the order of the letters.', 's'),
  },
  circles: {
    alt: 'A circle with a central angle and an inscribed angle that intercept the same arc. The central angle equals the arc and the inscribed angle is half the arc.',
    body: () =>
      tx(20, 28, 'Central and inscribed angles', 't') +
      `<circle cx="170" cy="135" r="90" class="ln"/>` +
      line([170, 135], [92, 180], 'th') +
      line([170, 135], [248, 180], 'th') +
      line([170, 45], [92, 180]) +
      line([170, 45], [248, 180]) +
      dot([170, 135]) +
      tx(160, 36, 'C', 'n') +
      tx(70, 196, 'A', 'n') +
      tx(252, 198, 'B', 'n') +
      tx(176, 130, 'O', 'n') +
      tx(150, 168, '80°', 'a') +
      tx(150, 90, '40°', 'o') +
      tx(330, 70, 'Central angle = its arc', 'a') +
      tx(330, 100, 'Inscribed angle = ½ its arc', 'o') +
      tx(330, 130, 'So inscribed = ½ central', 'b') +
      tx(330, 164, 'Angle in a semicircle = 90°', '') +
      tx(330, 190, 'Opposite angles of an inscribed', '') +
      tx(330, 210, 'quadrilateral add to 180°', ''),
  },
  coordinates: {
    alt: 'Midpoint, slope and perpendicular slopes on the coordinate plane. The midpoint averages the coordinates. Perpendicular lines have negative reciprocal slopes, so two legs of a right triangle have slopes whose product is negative one.',
    body: () =>
      tx(20, 28, 'Midpoint, slope, right angles', 't') +
      line([40, 200], [300, 200], 'ar') +
      line([60, 215], [60, 45], 'ar') +
      line([90, 180], [270, 80], 'th') +
      dot([90, 180]) +
      dot([270, 80]) +
      dot([180, 130]) +
      tx(96, 196, 'A', 'n') +
      tx(274, 74, 'B', 'n') +
      tx(186, 124, 'M', 'n') +
      tx(330, 62, 'Midpoint: M = ((x₁ + x₂)/2, (y₁ + y₂)/2)', 'a') +
      tx(330, 92, 'Other endpoint: 2M − A', '') +
      tx(330, 126, 'Slope = rise ÷ run', 'b') +
      tx(330, 154, 'Perpendicular: slopes multiply to −1', 'o') +
      tx(330, 182, 'Right triangle: two sides perpendicular', '') +
      tx(330, 222, 'Distance = √(Δx² + Δy²)', 's'),
  },
  solids: {
    alt: 'A cone with radius 3, height 4 and slant height 5. Its surface area is pi r squared plus pi r l, which is 24 pi. Slicing a solid gives circles, rectangles, triangles or trapezoids depending on the direction of the cut.',
    body: () =>
      tx(20, 28, 'Surface area and cross-sections', 't') +
      path_(
        [
          [170, 40],
          [100, 190],
          [240, 190],
        ],
        'ln',
      ) +
      `<ellipse cx="170" cy="190" rx="70" ry="14" class="ln"/>` +
      line([170, 40], [170, 190], 'dsh') +
      line([170, 190], [240, 190], 'dsh') +
      tx(176, 120, 'h = 4', 's') +
      tx(196, 184, 'r = 3', 's') +
      tx(222, 110, 'l = 5', 's') +
      tx(330, 62, 'Cone: SA = πr² + πrl', 'a') +
      tx(330, 88, '= 9π + 15π = 24π', '') +
      tx(330, 120, 'Cut parallel to the base: circle', 'b') +
      tx(330, 146, 'Cut through the apex: triangle', 'b') +
      tx(330, 172, 'Prism or cylinder, straight cut: rectangle', 'o') +
      tx(330, 198, 'Pyramid, off-centre cut: trapezoid', 'o'),
  },

  trapezoid: {
    alt: 'A trapezoid with bases 6 and 12 and a midsegment of 9 halfway down. The midsegment is half the sum of the bases, the area is half the height times the sum of the bases, and a regular polygon has area half the apothem times the perimeter.',
    body: () =>
      tx(20, 28, 'Trapezoids and areas', 't') +
      path_(
        [
          [70, 190],
          [250, 190],
          [220, 70],
          [100, 70],
        ],
        'ln',
      ) +
      line([85, 130], [235, 130], 'dsh') +
      tx(150, 62, '6', 's') +
      tx(150, 212, '12', 's') +
      tx(158, 124, '9', 'o') +
      tx(330, 62, 'Midsegment = (b₁ + b₂) ÷ 2', 'a') +
      tx(330, 92, 'It sits halfway up and is parallel', '') +
      tx(330, 124, 'Area = ½ × h × (b₁ + b₂)', 'b') +
      tx(330, 156, 'Triangle: ½ × base × height', 'b') +
      tx(330, 188, 'Regular polygon: ½ × apothem × perimeter', 'o') +
      tx(330, 222, 'Isosceles trapezoid: opposite angles add to 180°', 's'),
  },
  similar: {
    alt: 'Two similar rectangles. Matching sides are in the same ratio, so 3 over 4 equals 18 over 24. Lengths scale by k, areas by k squared.',
    body: () =>
      tx(20, 28, 'Similar figures: matching sides in proportion', 't') +
      path_(
        [
          [40, 170],
          [130, 170],
          [130, 110],
          [40, 110],
        ],
        'th',
      ) +
      path_(
        [
          [170, 190],
          [330, 190],
          [330, 80],
          [170, 80],
        ],
        'ln',
      ) +
      tx(66, 200, '3', 's') +
      tx(135, 144, '2', 's') +
      tx(240, 212, '6', 's') +
      tx(336, 140, '4', 's') +
      tx(380, 70, '3/2 = 6/4', 'a') +
      tx(380, 100, 'Same ratio for every pair', '') +
      tx(380, 134, 'Lengths × k', 'b') +
      tx(380, 160, 'Areas × k²', 'o') +
      tx(380, 196, 'Cross multiply to solve.', 's') +
      tx(20, 238, 'Keep the same order on both sides: length over width, small over large.', 's'),
  },
  circleeq: {
    alt: 'A circle on a grid with center (1, minus 4) and radius 3. The equation is (x minus h) squared plus (y minus k) squared equals r squared, with center (h, k); take the opposite sign of the numbers in the equation. The distance formula is the square root of delta x squared plus delta y squared.',
    body: () =>
      tx(20, 28, 'Equation of a circle', 't') +
      line([30, 150], [300, 150], 'ar') +
      line([120, 215], [120, 50], 'ar') +
      `<circle cx="165" cy="175" r="52" class="th"/>` +
      dot([165, 175]) +
      line([165, 175], [217, 175], 'dsh') +
      tx(172, 200, '(h, k)', 'n') +
      tx(188, 168, 'r', 'o') +
      tx(330, 62, '(x − h)² + (y − k)² = r²', 'a') +
      tx(330, 92, '(x − 1)² + (y + 4)² = 9', '') +
      tx(330, 118, 'centre (1, −4): flip the signs', 'b') +
      tx(330, 144, 'radius = √9 = 3', 'b') +
      tx(330, 180, 'Distance = √(Δx² + Δy²)', 'o') +
      tx(330, 206, 'Inside: d < r. On: d = r. Outside: d > r.', 's'),
  },
  chords: {
    alt: 'A circle with a chord AB and a diameter CD that is its perpendicular bisector. The diameter bisects the chord and its arc, so arc AC equals arc CB, and arc CD is a semicircle of 180 degrees.',
    body: () =>
      tx(20, 28, 'Chords, diameters and arcs', 't') +
      `<circle cx="160" cy="135" r="88" class="ln"/>` +
      line([160, 47], [160, 223], 'th') +
      line([100, 70], [220, 70]) +
      dot([160, 135]) +
      tx(152, 40, 'C', 'n') +
      tx(152, 240, 'D', 'n') +
      tx(84, 70, 'A', 'n') +
      tx(224, 70, 'B', 'n') +
      tx(330, 62, 'A diameter ⊥ a chord bisects it', 'a') +
      tx(330, 92, '…and bisects its arc: arc AC = arc CB', 'a') +
      tx(330, 124, 'Arc CD is a semicircle: 180°', 'b') +
      tx(330, 156, 'Half-chord² + distance² = radius²', 'o') +
      tx(330, 188, 'Equal chords have equal arcs', 's'),
  },
  revolve: {
    alt: 'A rectangle touching a vertical line makes a cylinder when rotated, and a right triangle with a leg on the line makes a cone. A semicircle makes a sphere. A perpendicular bisector is built with arcs from both endpoints, opened wider than half the segment.',
    body: () =>
      tx(20, 28, 'Rotating a flat shape', 't') +
      line([70, 50], [70, 210], 'dsh') +
      path_(
        [
          [70, 90],
          [130, 90],
          [130, 170],
          [70, 170],
        ],
        'th',
      ) +
      tx(150, 136, '→ cylinder', 'a') +
      path_(
        [
          [260, 90],
          [320, 170],
          [260, 170],
        ],
        'th',
      ) +
      line([260, 50], [260, 210], 'dsh') +
      tx(330, 136, '→ cone', 'a') +
      tx(20, 232, 'Away from the line: a hollow tube. Semicircle: a sphere.', 's') +
      tx(400, 70, 'Construction: perpendicular bisector', 'b') +
      tx(400, 98, 'open the compass past half the segment', '') +
      tx(400, 124, 'arc from each end; the arcs cross twice', '') +
      tx(400, 150, 'the line through both crossings is it', '') +
      tx(400, 188, 'Counterexample: one case that breaks a claim.', 'o'),
  },
  final: {
    alt: 'The Geometry EOC facts on one page: trig ratios, ratios on a segment, dilations, parallel lines, parallelograms, converse and contrapositive, congruence, circle angles, midpoint and slope, and surface area.',
    body: () =>
      tx(20, 26, 'The facts on one page', 't') +
      rows(
        [
          ['Trig', 'SOH CAH TOA; sin A = cos(90° − A)', 'a'],
          ['Point on a segment', 'm : n puts P m/(m + n) of the way', 'b'],
          ['Dilation', 'length × k, area × k², volume × k³', 'o'],
          ['Parallel lines', 'alternate, corresponding = ; consecutive = 180°', 'a'],
          ['Parallelogram', 'opposite equal; diagonals bisect', 'b'],
          ['Logic', 'contrapositive ≡ statement; converse ≡ inverse', 'o'],
          ['Congruence', 'rigid motions; match letters in order', 'a'],
          ['Circles', 'central = arc; inscribed = ½ arc', 'b'],
          ['Coordinates', 'midpoint averages; perpendicular: product −1', 'o'],
          ['Trapezoids', 'midsegment = ½(b₁ + b₂); area = ½h(b₁ + b₂)', 'a'],
          ['Similar figures', 'matching sides in proportion; areas × k²', 'b'],
          ['Circle equation', '(x − h)² + (y − k)² = r²', 'o'],
          ['Chords and arcs', 'diameter ⊥ chord bisects it and its arc', 'a'],
          ['Solids and rotations', 'rectangle → cylinder, triangle → cone', 'b'],
        ],
        40,
      ),
    h: 410,
  },
};

fs.mkdirSync(OUT, { recursive: true });
for (const [id, f] of Object.entries(FIGS))
  fs.writeFileSync(path.join(OUT, `${id}.svg`), svg(f.alt, f.body(), f.h));
console.log('wrote', Object.keys(FIGS).length, 'figures to', OUT);
module.exports = { FIGS };
