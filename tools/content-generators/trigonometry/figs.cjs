// Our own diagrams for the Trigonometry study guide (not frames from the video).
const fs = require('fs');
const path = require('path');

const out = path.resolve(__dirname, '../../../apps/web/public/guides/trigonometry');
fs.mkdirSync(out, { recursive: true });

const STYLE = `<style>
.l{stroke:#334155;stroke-width:2;fill:none;stroke-linejoin:round}
.d{stroke:#64748b;stroke-width:1.5;fill:none;stroke-dasharray:6 5}
.a{stroke:#0d9488;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
.h{stroke:#ea580c;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
.b{stroke:#2563eb;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
.fa{fill:#0d9488;fill-opacity:.15}
.fh{fill:#ea580c;fill-opacity:.14}
.fb{fill:#2563eb;fill-opacity:.12}
.dot{fill:#ea580c;stroke:none}
text{font:17px system-ui,-apple-system,'Segoe UI',sans-serif;fill:#334155}
.t{font-weight:700;font-size:16px}
.s{font-size:14px;fill:#64748b}
.m{font-size:22px}
.at{fill:#0f766e;font-weight:700}
.ht{fill:#c2410c;font-weight:700}
.bt{fill:#1d4ed8;font-weight:700}
@media (prefers-color-scheme:dark){
.l{stroke:#cbd5e1}.d{stroke:#94a3b8}text{fill:#e2e8f0}.s{fill:#94a3b8}
.a{stroke:#2dd4bf}.h{stroke:#fb923c}.b{stroke:#60a5fa}.dot{fill:#fb923c}
.at{fill:#2dd4bf}.ht{fill:#fb923c}.bt{fill:#60a5fa}}
</style>`;

function svg(name, title, body) {
  fs.writeFileSync(
    path.join(out, `${name}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" width="640" height="250" role="img" aria-label="${title}">
<title>${title}</title>
${STYLE}
${body}
</svg>
`,
  );
}
const C = 'text-anchor="middle"';
const E = 'text-anchor="end"';
/** The right-angle square at a corner: hx and vy say which way the two legs run. */
const sq = (x, y, hx, vy, s = 13) =>
  `<path class="l" d="M${x + hx * s} ${y} L${x + hx * s} ${y + vy * s} L${x} ${y + vy * s}"/>`;

// 1. Similar triangles: a 3-4-5 and its double.
svg(
  'similar',
  'Two similar triangles. The small one has sides 3, 4 and 5; the large one has sides 6, 8 and 10 with the same three angles. Every side of the large triangle is 2 times the matching side of the small one, so the scale factor is 2.',
  `<text class="t" x="20" y="28">Same angles, so one is a scaled copy of the other</text>
<path class="fa" d="M60 200 L60 140 L140 200 Z"/>
<path class="a" d="M60 200 L60 140 L140 200 Z"/>
${sq(60, 200, 1, -1, 11)}
<text class="s" x="50" y="175" ${E}>3</text>
<text class="s" x="100" y="222" ${C}>4</text>
<text class="s" x="108" y="162">5</text>
<text class="at" x="100" y="120" ${C}>3-4-5</text>
<path class="fh" d="M300 215 L300 95 L460 215 Z"/>
<path class="h" d="M300 215 L300 95 L460 215 Z"/>
${sq(300, 215, 1, -1, 13)}
<text class="s" x="290" y="160" ${E}>6</text>
<text class="s" x="380" y="238" ${C}>8</text>
<text class="s" x="392" y="150">10</text>
<text class="ht" x="380" y="75" ${C}>6-8-10</text>
<path class="d" d="M160 170 L280 170"/>
<text class="bt" x="220" y="158" ${C}>× 2</text>
<text class="s" x="500" y="120">6 ÷ 3 = 2</text>
<text class="s" x="500" y="146">8 ÷ 4 = 2</text>
<text class="s" x="500" y="172">10 ÷ 5 = 2</text>
<text class="bt" x="500" y="202">scale factor 2</text>`,
);

// 2. SOHCAHTOA: naming the sides from the angle.
svg(
  'sohcahtoa',
  'A right triangle labelled from angle theta: the side across from theta is the opposite, the side next to theta that is not the hypotenuse is the adjacent, and the side across from the right angle is the hypotenuse. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent.',
  `<text class="t" x="20" y="28">Name the sides from the angle you are using</text>
<path class="fa" d="M60 210 L300 210 L300 80 Z"/>
<path class="l" d="M60 210 L300 210 L300 80 Z"/>
${sq(300, 210, -1, -1, 14)}
<path class="h" d="M300 210 L300 80"/>
<path class="a" d="M60 210 L300 210"/>
<path class="b" d="M60 210 L300 80"/>
<path class="d" d="M110 210 A50 50 0 0 0 98 182"/>
<text class="m" x="86" y="200">θ</text>
<text class="ht" x="312" y="150">opposite</text>
<text class="at" x="180" y="234" ${C}>adjacent</text>
<text class="bt" x="92" y="122">hypotenuse</text>
<text class="t" x="430" y="96">sin θ = opp / hyp</text>
<text class="t" x="430" y="132">cos θ = adj / hyp</text>
<text class="t" x="430" y="168">tan θ = opp / adj</text>
<text class="s" x="430" y="204">The hypotenuse is always</text>
<text class="s" x="430" y="224">across from the right angle.</text>`,
);

// 3. The two laws on one triangle.
svg(
  'laws',
  'A triangle with vertices A, B and C and the sides a, b and c opposite them. The sine law says a over sine A equals b over sine B equals c over sine C. The cosine law says a squared equals b squared plus c squared minus 2bc times cosine A.',
  `<text class="t" x="20" y="28">No right angle? Use a law instead</text>
<path class="fb" d="M60 210 L250 210 L160 90 Z"/>
<path class="l" d="M60 210 L250 210 L160 90 Z"/>
<text class="m" x="46" y="222">A</text>
<text class="m" x="258" y="222">C</text>
<text class="m" x="152" y="80">B</text>
<text class="at" x="155" y="234" ${C}>b</text>
<text class="ht" x="98" y="146">c</text>
<text class="bt" x="212" y="146">a</text>
<text class="s" x="60" y="248">Side a sits across from angle A.</text>
<text class="t" x="330" y="86">Sine law</text>
<text class="m" x="330" y="120">a / sin A = b / sin B = c / sin C</text>
<text class="s" x="330" y="144">a side with the angle across from it</text>
<text class="t" x="330" y="186">Cosine law</text>
<text class="m" x="330" y="220">a² = b² + c² − 2bc·cos A</text>
<text class="s" x="330" y="244">two sides and the angle between them</text>`,
);

// 4. The two special triangles.
svg(
  'special',
  'The two special triangles. The 45-45-90 triangle has legs 1 and 1 and hypotenuse root 2. The 30-60-90 triangle has the short leg 1 across from 30 degrees, the long leg root 3 across from 60 degrees, and the hypotenuse 2.',
  `<text class="t" x="20" y="28">Exact ratios with no calculator</text>
<path class="fa" d="M60 200 L190 200 L190 70 Z"/>
<path class="a" d="M60 200 L190 200 L190 70 Z"/>
${sq(190, 200, -1, -1, 13)}
<text class="s" x="124" y="224" ${C}>1</text>
<text class="s" x="202" y="140">1</text>
<text class="at" x="110" y="128">√2</text>
<text class="s" x="80" y="190">45°</text>
<text class="s" x="176" y="92" ${E}>45°</text>
<text class="at" x="124" y="56" ${C}>45-45-90</text>
<path class="fh" d="M360 200 L560 200 L560 85 Z"/>
<path class="h" d="M360 200 L560 200 L560 85 Z"/>
${sq(560, 200, -1, -1, 13)}
<text class="s" x="460" y="224" ${C}>√3</text>
<text class="s" x="572" y="146">1</text>
<text class="ht" x="440" y="134">2</text>
<text class="s" x="374" y="190">30°</text>
<text class="s" x="548" y="108" ${E}>60°</text>
<text class="ht" x="460" y="56" ${C}>30-60-90</text>
<text class="s" x="460" y="244" ${C}>The short leg is half the hypotenuse.</text>`,
);

// 5. The unit circle and CAST.
svg(
  'unitcircle',
  'The unit circle: a circle of radius 1 centred at the origin. A point on the circle at angle theta has coordinates cosine theta across and sine theta up. The CAST rule labels the quadrants: in quadrant 1 all ratios are positive, in quadrant 2 only sine, in quadrant 3 only tangent, in quadrant 4 only cosine.',
  `<text class="t" x="20" y="24">The point at angle θ is (cos θ, sin θ)</text>
<circle class="l" cx="170" cy="140" r="86" fill="none"/>
<path class="d" d="M66 140 L274 140 M170 36 L170 244"/>
<path class="b" d="M170 140 L213 65"/>
<circle class="dot" cx="213" cy="65" r="5"/>
<path class="d" d="M213 65 L213 140"/>
<path class="d" d="M190 140 A20 20 0 0 0 181 123"/>
<text class="s" x="192" y="128">θ</text>
<text class="bt" x="232" y="44">(cos θ, sin θ)</text>
<text class="at" x="222" y="112" ${C}>A</text>
<text class="at" x="120" y="112" ${C}>S</text>
<text class="at" x="120" y="186" ${C}>T</text>
<text class="at" x="222" y="186" ${C}>C</text>
<text class="s" x="170" y="244" ${C}>radius 1</text>
<text class="t" x="330" y="70">CAST, from quadrant 4 counterclockwise</text>
<text x="330" y="106">A — quadrant 1: all three positive</text>
<text x="330" y="136">S — quadrant 2: only sine positive</text>
<text x="330" y="166">T — quadrant 3: only tangent positive</text>
<text x="330" y="196">C — quadrant 4: only cosine positive</text>
<text class="s" x="330" y="228">The quadrant gives the sign; the reference</text>
<text class="s" x="330" y="246">angle gives the size.</text>`,
);

// 6. Reference angles.
svg(
  'beyond90',
  'Reference angles. An angle of 150 degrees in quadrant 2 has the reference angle 30 degrees, measured to the x-axis. Its sine matches sine 30 and is positive, while its cosine and tangent are the negatives of those for 30 degrees.',
  `<text class="t" x="20" y="24">The reference angle is the acute angle to the x-axis</text>
<path class="d" d="M50 150 L290 150 M170 50 L170 244"/>
<path class="b" d="M170 150 L83 100"/>
<path class="h" d="M240 150 A70 70 0 0 0 109.3 115.1"/>
<path class="a" d="M140 150 A30 30 0 0 1 144 135"/>
<text class="ht" x="150" y="96">150°</text>
<text class="at" x="104" y="142">30°</text>
<text class="s" x="252" y="168">x-axis</text>
<text class="t" x="330" y="64">Reference angle by quadrant</text>
<text x="330" y="98">Q2: 180° − θ</text>
<text x="330" y="126">Q3: θ − 180°</text>
<text x="330" y="154">Q4: 360° − θ</text>
<text class="s" x="330" y="190">sin 150° = sin 30° = 1/2 (Q2: sine positive)</text>
<text class="s" x="330" y="214">cos 150° = −cos 30° = −√3/2</text>
<text class="s" x="330" y="238">tan 150° = −tan 30° = −√3/3</text>`,
);

// 7. The shape of a sine graph.
svg(
  'graphs',
  'A sine curve for y equals a sine of k x plus c. The midline is the line y equals c, the amplitude a is the distance from the midline up to a peak, and the period is the horizontal distance from one peak to the next, which is 360 degrees divided by k.',
  `<text class="t" x="20" y="24">y = a·sin(k(x − d)) + c</text>
<path class="d" d="M40 140 L600 140"/>
<path class="b" d="M60 140 C91 78 154 78 185 140 C216 202 279 202 310 140 C341 78 404 78 435 140 C466 202 529 202 560 140"/>
<path class="d" d="M122 78 L122 140 M310 140 L310 206"/>
<path class="h" d="M122 82 L122 136"/>
<text class="ht" x="132" y="112">amplitude a</text>
<text class="s" x="604" y="132" ${E}>midline y = c</text>
<path class="a" d="M122 60 L372 60"/>
<path class="a" d="M122 54 L122 66 M372 54 L372 66"/>
<text class="at" x="247" y="46" ${C}>period = 360° ÷ k</text>
<text class="s" x="40" y="236">Maximum c + a, minimum c − a. A negative a flips the wave over.</text>
<text class="s" x="40" y="214">sin starts on the midline going up; cos starts at a maximum.</text>`,
);

// 8. What a radian is.
svg(
  'radians',
  'Radians on a circle. One radian is the angle whose arc is as long as the radius. A half turn is pi radians, which is 180 degrees, so 30 degrees is pi over 6, 45 degrees is pi over 4, 60 degrees is pi over 3 and 90 degrees is pi over 2.',
  `<text class="t" x="20" y="24">One radian: the arc is as long as the radius</text>
<circle class="l" cx="150" cy="140" r="80" fill="none"/>
<path class="b" d="M150 140 L230 140"/>
<path class="b" d="M150 140 L193 73"/>
<path class="h" d="M230 140 A80 80 0 0 0 193 73"/>
<text class="bt" x="186" y="158" ${C}>r</text>
<text class="bt" x="156" y="104">r</text>
<text class="ht" x="226" y="58">arc = r</text>
<text class="at" x="196" y="134">1 rad</text>
<text class="s" x="150" y="238" ${C}>about 57.3°</text>
<text class="t" x="310" y="64">π radians = 180°</text>
<text x="310" y="98">degrees → radians: × π/180</text>
<text x="310" y="126">radians → degrees: × 180/π</text>
<text class="s" x="310" y="162">30° = π/6</text><text class="s" x="404" y="162">45° = π/4</text><text class="s" x="498" y="162">60° = π/3</text>
<text class="s" x="310" y="186">90° = π/2</text><text class="s" x="404" y="186">180° = π</text><text class="s" x="498" y="186">360° = 2π</text>
<text class="s" x="310" y="222">Arc length s = rθ and sector area ½r²θ,</text>
<text class="s" x="310" y="242">both with θ in radians.</text>`,
);

// 9. Where the Pythagorean identity comes from.
svg(
  'identities',
  'The Pythagorean identity on the unit circle. A point at angle theta has coordinates cosine theta and sine theta, and the radius is 1, so by Pythagoras sine squared theta plus cosine squared theta equals 1. Dividing through by cosine squared gives 1 plus tangent squared equals secant squared.',
  `<text class="t" x="20" y="24">The identity is Pythagoras on the unit circle</text>
<path class="d" d="M60 200 L280 200 M170 90 L170 244"/>
<path class="l" d="M260 200 A90 90 0 0 0 170 110" fill="none"/>
<path class="fb" d="M170 200 L234 136 L234 200 Z"/>
<path class="b" d="M170 200 L234 136"/>
<path class="h" d="M234 200 L234 136"/>
<path class="a" d="M170 200 L234 200"/>
${sq(234, 200, -1, -1, 12)}
<text class="bt" x="188" y="160">1</text>
<text class="ht" x="246" y="174">sin θ</text>
<text class="at" x="202" y="222" ${C}>cos θ</text>
<path class="d" d="M192 200 A22 22 0 0 0 186 185"/>
<text class="s" x="196" y="190">θ</text>
<text class="m" x="330" y="86">sin²θ + cos²θ = 1</text>
<text class="s" x="330" y="112">the legs and the radius, squared</text>
<text class="m" x="330" y="152">1 + tan²θ = sec²θ</text>
<text class="s" x="330" y="178">divide the first one by cos²θ</text>
<text class="s" x="330" y="214">tan θ = sin θ / cos θ</text><text class="s" x="490" y="214">cot θ = 1 / tan θ</text>
<text class="s" x="330" y="238">csc θ = 1 / sin θ</text><text class="s" x="490" y="238">sec θ = 1 / cos θ</text>`,
);

// 10. Two solutions, one ratio.
svg(
  'equations',
  'Solving sine theta equals one half between 0 and 360 degrees. The reference angle is 30 degrees, and sine is positive in quadrants 1 and 2, so the solutions are 30 degrees and 150 degrees.',
  `<text class="t" x="20" y="24">sin θ = 1/2 for 0° ≤ θ &lt; 360°</text>
<circle class="l" cx="170" cy="140" r="80" fill="none"/>
<path class="d" d="M74 140 L266 140 M170 44 L170 222"/>
<path class="h" d="M80 100 L260 100"/>
<path class="b" d="M170 140 L239 100 M170 140 L101 100"/>
<circle class="dot" cx="239" cy="100" r="5"/>
<circle class="dot" cx="101" cy="100" r="5"/>
<text class="bt" x="248" y="92">30°</text>
<text class="bt" x="92" y="92" ${E}>150°</text>
<text class="ht" x="170" y="86" ${C}>height 1/2</text>
<text class="s" x="170" y="234" ${C}>sine is the height</text>
<text class="t" x="330" y="70">Four steps</text>
<text x="330" y="104">1. Get the ratio by itself.</text>
<text x="330" y="132">2. Reference angle: sin⁻¹(1/2) = 30°.</text>
<text x="330" y="160">3. CAST: sine is positive in Q1 and Q2.</text>
<text x="330" y="188">4. θ = 30° and θ = 180° − 30° = 150°.</text>
<text class="s" x="330" y="224">A full turn usually holds two solutions —</text>
<text class="s" x="330" y="244">losing one is the usual lost mark.</text>`,
);

console.log('written trigonometry diagrams');
