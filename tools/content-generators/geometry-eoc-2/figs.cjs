// Draws the Geometry EOC Part 2 diagrams (our own): apps/web/public/guides/geometry-eoc-2/<chapter>.svg
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(__dirname, '../../../apps/web/public/guides/geometry-eoc-2');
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
const svg = (alt, body, h = 250) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${h}" width="640" height="${h}" role="img" aria-label="${esc(alt)}">
<title>${esc(alt)}</title>
${STYLE}
${body}
</svg>`;
const path_ = (pts, cls = 'ln', close = true) =>
  `<path d="M${pts.map((p) => p.join(' ')).join(' L')}${close ? ' Z' : ''}" class="${cls}"/>`;
const line = (a, b, cls = 'ln') =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${cls}"/>`;
const circle = (c, r, cls = 'ln') => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="${cls}"/>`;
const dot = (p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="dot"/>`;
/** Right-hand column of rules. */
const notes = (list, x = 320, y0 = 62, gap = 32) =>
  list.map(([s, cls], i) => tx(x, y0 + i * gap, s, cls)).join('');

const FIGS = {
  trapezoids: {
    alt: 'A trapezoid with bases 8 and 16 and a midsegment of 12 halfway up. The midsegment is half the sum of the bases and the area is half the height times the sum of the bases.',
    body: () =>
      tx(20, 28, 'Trapezoids', 't') +
      path_([
        [60, 195],
        [250, 195],
        [215, 75],
        [95, 75],
      ]) +
      line([77, 135], [232, 135], 'dsh') +
      tx(148, 68, '8', 's') +
      tx(148, 216, '16', 's') +
      tx(140, 129, '12', 'o') +
      notes([
        ['Midsegment = (b₁ + b₂) ÷ 2', 'a'],
        ['It is parallel to the bases and halfway up', ''],
        ['Area = ½ × h × (b₁ + b₂)', 'b'],
        ['Two bases add to twice the midsegment', ''],
        ['Isosceles: the legs are equal and', ''],
        ['opposite angles add to 180°', 's'],
      ]),
  },
  polygons: {
    alt: 'A regular hexagon with its apothem drawn to the middle of one side. The area of a regular polygon is half the apothem times the perimeter, and the area of a triangle is half the base times the height.',
    body: () => {
      const c = [150, 132];
      const r = 70;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const t = ((i * 60 + 30) * Math.PI) / 180;
        return [Math.round(c[0] + r * Math.cos(t)), Math.round(c[1] + r * Math.sin(t))];
      });
      return (
        tx(20, 28, 'Areas', 't') +
        path_(pts) +
        line(c, [c[0], c[1] + Math.round(r * Math.cos(Math.PI / 6))], 'dsh') +
        dot(c) +
        tx(158, 165, 'a', 'o') +
        tx(150, 222, 'side s', 's') +
        notes([
          ['Regular polygon: area = ½ × a × P', 'a'],
          ['P is the perimeter, a the apothem', 's'],
          ['Triangle: area = ½ × base × height', 'b'],
          ['Right triangle: the legs are base and height', ''],
          ['Composite shape: add the simple pieces', ''],
          ['Cut-out: subtract the piece removed', 's'],
        ])
      );
    },
  },
  similar: {
    alt: 'Two similar rectangles, 3 by 4 and 9 by 12. Matching sides are in the same ratio, lengths scale by k and areas by k squared.',
    body: () =>
      tx(20, 28, 'Similar figures', 't') +
      path_([
        [55, 160],
        [115, 160],
        [115, 205],
        [55, 205],
      ]) +
      path_([
        [150, 85],
        [330, 85],
        [330, 220],
        [150, 220],
      ]) +
      tx(78, 222, '4', 's') +
      tx(38, 188, '3', 's') +
      tx(232, 240, '12', 's') +
      tx(132, 158, '9', 's') +
      notes(
        [
          ['3/4 = 9/12, so the shapes are similar', 'a'],
          ['Keep the same order on both sides', 's'],
          ['Cross multiply: a/b = c/d means ad = bc', ''],
          ['Lengths and perimeters × k', 'b'],
          ['Areas × k²', 'b'],
        ],
        360,
        70,
        34,
      ),
  },
  scale: {
    alt: 'A square dilated by a scale factor of 2. Lengths are multiplied by k, areas and surface areas by k squared and volumes by k cubed.',
    body: () =>
      tx(20, 28, 'Scale factor k', 't') +
      path_([
        [55, 150],
        [115, 150],
        [115, 210],
        [55, 210],
      ]) +
      path_([
        [150, 90],
        [270, 90],
        [270, 210],
        [150, 210],
      ]) +
      tx(80, 230, 's', 's') +
      tx(205, 230, '2s', 's') +
      notes([
        ['Lengths and perimeters × k', 'a'],
        ['Areas and surface areas × k²', 'b'],
        ['Volumes × k³', 'o'],
        ['From two areas: k = √(ratio)', ''],
        ['From two volumes: k = cube root of the ratio', ''],
        ['0 < k < 1 shrinks the figure', 's'],
      ]),
  },
  circleeq: {
    alt: 'A circle on a grid with centre (2, minus 1) and radius 5. Its equation is (x minus 2) squared plus (y plus 1) squared equals 25: take the opposite sign of the numbers in the equation.',
    body: () =>
      tx(20, 28, 'Equation of a circle', 't') +
      line([40, 140], [260, 140], 'ar') +
      line([150, 50], [150, 230], 'ar') +
      circle([175, 155], 62, 'th') +
      dot([175, 155]) +
      tx(182, 150, 'C(2, −1)', 'n') +
      line([175, 155], [237, 155], 'dsh') +
      tx(200, 175, 'r = 5', 'o') +
      notes([
        ['(x − h)² + (y − k)² = r²', 'a'],
        ['Centre (h, k): flip the signs you read', ''],
        ['The right side is r², so r = √r²', 'b'],
        ['Centre = midpoint of a diameter', ''],
        ['x² + y² + Dx + Ey = F: complete the square', ''],
        ['Half of D and half of E give the centre', 's'],
      ]),
  },
  distance: {
    alt: 'Two points on a grid joined by a segment, with the horizontal and vertical steps drawn as the legs of a right triangle. The distance is the square root of the sum of the squares of the steps.',
    body: () =>
      tx(20, 28, 'Distance and midpoint', 't') +
      line([40, 200], [280, 200], 'ar') +
      line([70, 60], [70, 230], 'ar') +
      path_(
        [
          [100, 180],
          [240, 180],
          [240, 90],
        ],
        'dsh',
        false,
      ) +
      line([100, 180], [240, 90], 'th') +
      dot([100, 180]) +
      dot([240, 90]) +
      tx(168, 200, 'Δx', 'o') +
      tx(248, 140, 'Δy', 'o') +
      tx(140, 122, 'd', 'b') +
      notes(
        [
          ['d = √(Δx² + Δy²)', 'a'],
          ['Midpoint: average the coordinates', 'b'],
          ['Other endpoint: take the same step again', ''],
          ['Compare d² with r² to place a point', ''],
          ['Perpendicular slopes multiply to −1', 's'],
        ],
        330,
        70,
        34,
      ),
  },
  chords: {
    alt: 'A circle with a chord AB and a diameter through the centre perpendicular to it. The diameter bisects the chord and its arc, and half the chord, the distance to the centre and the radius make a right triangle.',
    body: () =>
      tx(20, 28, 'Chords and arcs', 't') +
      circle([160, 140], 80, 'ln') +
      line([96, 188], [224, 188], 'th') +
      line([160, 60], [160, 220], 'dsh') +
      dot([160, 140]) +
      dot([160, 188]) +
      tx(86, 206, 'A', 'n') +
      tx(228, 206, 'B', 'n') +
      tx(166, 136, 'O', 'n') +
      tx(120, 170, 'half', 's') +
      tx(166, 168, 'd', 'o') +
      line([160, 140], [96, 188], 'ar') +
      tx(100, 140, 'r', 'b') +
      notes(
        [
          ['A diameter ⊥ a chord bisects it', 'a'],
          ['and bisects its arc as well', ''],
          ['half² + d² = r²', 'b'],
          ['Congruent chords cut congruent arcs', ''],
          ['The arcs of a circle add to 360°', 's'],
        ],
        330,
        70,
        34,
      ),
  },
  arcs: {
    alt: 'A circle with a central angle and an inscribed angle that intercept the same arc. The central angle equals the arc and the inscribed angle is half of it.',
    body: () => {
      const c = [170, 145];
      const r = 80;
      const A = [c[0] - 69, c[1] + 40];
      const B = [c[0] + 69, c[1] + 40];
      const C = [c[0], c[1] - r];
      return (
        tx(20, 28, 'Central and inscribed angles', 't') +
        circle(c, r, 'ln') +
        line(c, A) +
        line(c, B) +
        line(C, A, 'th') +
        line(C, B, 'th') +
        dot(c) +
        tx(A[0] - 18, A[1] + 18, 'A', 'n') +
        tx(B[0] + 6, B[1] + 18, 'B', 'n') +
        tx(C[0] - 4, C[1] - 10, 'C', 'n') +
        tx(c[0] - 14, c[1] + 26, '2x', 'o') +
        tx(c[0] - 6, c[1] - 42, 'x', 'b') +
        notes([
          ['Central angle = its arc', 'a'],
          ['Inscribed angle = half its arc', 'b'],
          ['Same arc ⇒ equal inscribed angles', ''],
          ['An angle on a diameter is 90°', ''],
          ['Opposite angles of a cyclic', ''],
          ['quadrilateral add to 180°', 's'],
        ])
      );
    },
  },
  revolve: {
    alt: 'A rectangle spun about a vertical line makes a cylinder, a right triangle with a leg on the line makes a cone and a semicircle makes a sphere. A shape held away from the line leaves a hollow middle.',
    body: () =>
      tx(20, 28, 'Solids of revolution', 't') +
      line([70, 55], [70, 235], 'dsh') +
      path_([
        [70, 90],
        [130, 90],
        [130, 200],
        [70, 200],
      ]) +
      tx(78, 225, 'rectangle → cylinder', 's') +
      path_([
        [250, 90],
        [250, 200],
        [310, 200],
      ]) +
      line([250, 55], [250, 235], 'dsh') +
      tx(246, 225, 'right triangle → cone', 's') +
      notes(
        [
          ['Rectangle on the line → cylinder', 'a'],
          ['Right triangle, leg on the line → cone', 'a'],
          ['Semicircle on the line → sphere', 'a'],
          ['Quarter circle → hemisphere', ''],
          ['Not touching the line → hollow tube:', 'o'],
          ['π(R² − r²)h', 'o'],
        ],
        330,
        70,
        30,
      ),
  },
  construct: {
    alt: 'A perpendicular bisector built with arcs from both ends of a segment, opened wider than half of it. One counterexample is enough to make a claim false.',
    body: () =>
      tx(20, 28, 'Constructions and counterexamples', 't') +
      line([70, 160], [250, 160], 'ln') +
      dot([70, 160]) +
      dot([250, 160]) +
      `<path d="M110 95 A 100 100 0 0 1 110 225" class="ar"/>` +
      `<path d="M210 95 A 100 100 0 0 0 210 225" class="ar"/>` +
      line([160, 85], [160, 235], 'dsh') +
      tx(62, 182, 'A', 'n') +
      tx(248, 182, 'B', 'n') +
      tx(90, 250, 'open the compass past half of AB', 's') +
      notes(
        [
          ['Perpendicular bisector: arcs from both ends', 'a'],
          ['Bisecting halves an angle; twice gives quarters', ''],
          ['Angle sum of s sides = (s − 2) × 180°', 'b'],
          ['Each angle of a regular polygon: ÷ s', ''],
          ['Exterior angles add to 360°', ''],
          ['One counterexample makes a claim false', 'o'],
        ],
        330,
        62,
        30,
      ),
    h: 270,
  },
  final: {
    alt: 'The Geometry EOC Part 2 facts on one page: trapezoids, areas, similar figures, scale factor, the equation of a circle, distance, chords, inscribed angles, solids of revolution and polygon angle sums.',
    body: () =>
      tx(20, 28, 'Everything on one page', 't') +
      [
        ['Trapezoid', 'midsegment ½(b₁ + b₂); area ½h(b₁ + b₂)'],
        ['Regular polygon', 'area = ½ × apothem × perimeter'],
        ['Similar figures', 'sides proportional; areas × k²'],
        ['Scale factor k', 'lengths × k, areas × k², volumes × k³'],
        ['Circle', '(x − h)² + (y − k)² = r², centre (h, k)'],
        ['Distance', '√(Δx² + Δy²); midpoint averages'],
        ['Diameter ⊥ chord', 'bisects the chord and its arc'],
        ['Inscribed angle', 'half its arc; 90° on a diameter'],
        ['Spinning a shape', 'rectangle → cylinder, triangle → cone'],
        ['Polygon angles', '(s − 2) × 180°; exterior 360°'],
      ]
        .map(
          ([n, r], i) =>
            `<rect x="20" y="${48 + i * 28}" width="600" height="24" rx="6" class="box"/>` +
            tx(32, 65 + i * 28, n) +
            tx(240, 65 + i * 28, r, 'a'),
        )
        .join(''),
    h: 340,
  },
};

fs.mkdirSync(OUT, { recursive: true });
for (const [id, f] of Object.entries(FIGS)) {
  fs.writeFileSync(path.join(OUT, `${id}.svg`), svg(f.alt, f.body(), f.h ?? 250));
}
console.log('drew', Object.keys(FIGS).length, 'figures in', OUT);
