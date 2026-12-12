// Shared helpers for the Geometry EOC Part 2 generator (the second Mr. Sedano's Class video).
// The problem builders, the seeded generator and the figure helpers are the first Geometry EOC
// guide's; only the chapter filler is new, with its own seed and its own set of asked questions,
// so the two guides never produce the same problem.
const G = require('../geometry-eoc/lib.cjs');
const L = require('../parallel-lines/lib.cjs');

const seen = new Set();

/** Draws from each tier's function until it has 50 different questions (16 warm-up, 18 core, 16 challenge). */
function chapter(name, plan) {
  const R = L.make(L.rng(`geometry-eoc-2:${name}`));
  const out = [];
  for (const [count, fn] of plan) {
    let added = 0;
    let tries = 0;
    while (added < count) {
      tries += 1;
      if (tries > 6000)
        throw new Error(`${name}: could not fill a group of ${count} (got ${added})`);
      const p = fn(R, added);
      if (!p || seen.has(p.q)) continue;
      seen.add(p.q);
      out.push(p);
      added += 1;
    }
  }
  if (out.length !== 50) throw new Error(`${name} has ${out.length}`);
  return out;
}

/** A tier made of several families: [[how many, family], …]; the family is picked by position. */
const tier = (parts) => [G.total(parts), G.split(parts)];

module.exports = { ...G, chapter, tier };
