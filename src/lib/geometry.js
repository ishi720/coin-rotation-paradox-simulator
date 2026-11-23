// Geometry of a coin rolling around a ring of identical fixed coins.
// All coins have radius R_COIN. Coordinates are math-style (y up).

export const R_COIN = 1;
export const TAU = Math.PI * 2;
export const MAX_COINS = 12;

/** Number of dents: places where the rolling coin touches two inner coins at once. */
export const dentsOf = (n) => (n === 1 ? 0 : n);

/** Rotations of the rolling coin for one lap: 2 + dents / 3. */
export const rotationsOf = (n) => 2 + dentsOf(n) / 3;

/** Rotations as a fraction over 3: returns { num, den } reduced, or an integer when exact. */
export function rotationsFraction(n) {
  const num = 6 + dentsOf(n);
  return num % 3 === 0 ? { whole: num / 3 } : { num, den: 3 };
}

/**
 * Build the layout for n inner coins.
 * The rolling coin's center follows arcs of radius 2r around each inner coin;
 * arcs meet at the dents.
 */
export function buildLayout(n) {
  const r = R_COIN;
  const centers = [];
  const arcs = [];
  let dents = [];

  if (n === 1) {
    centers.push([0, 0]);
    arcs.push({ c: [0, 0], a0: Math.PI / 2, span: TAU });
  } else {
    const ringR = r / Math.sin(Math.PI / n); // neighbours touch: distance 2r
    for (let i = 0; i < n; i++) {
      const t = Math.PI / 2 + (TAU * i) / n;
      centers.push([ringR * Math.cos(t), ringR * Math.sin(t)]);
    }
    // a dent sits 2r from both neighbouring centers, on the outside
    const dentDist = ringR * Math.cos(Math.PI / n) + Math.sqrt(3) * r;
    for (let i = 0; i < n; i++) {
      const t = Math.PI / 2 + (TAU * (i + 0.5)) / n;
      dents.push([dentDist * Math.cos(t), dentDist * Math.sin(t)]);
    }
    for (let i = 0; i < n; i++) {
      const c = centers[i];
      const prev = dents[(i - 1 + n) % n];
      const next = dents[i];
      const a0 = Math.atan2(prev[1] - c[1], prev[0] - c[0]);
      const a1 = Math.atan2(next[1] - c[1], next[0] - c[0]);
      const span = (((a1 - a0) % TAU) + TAU) % TAU;
      arcs.push({ c, a0, span });
    }
  }

  const lens = arcs.map((a) => a.span * 2 * r);
  const length = lens.reduce((s, x) => s + x, 0);
  // start at the outermost point of the top coin
  const start = n === 1 ? 0 : lens[0] / 2;

  let extent = 0;
  for (const c of centers) extent = Math.max(extent, Math.hypot(c[0], c[1]));
  extent += 3.3 * r;

  return { n, centers, arcs, lens, length, start, extent, dents };
}

/** Position of the rolling coin's center after travelling s along the path. */
export function positionAt(layout, s) {
  const { arcs, lens, length } = layout;
  s = ((s % length) + length) % length;
  for (let i = 0; i < arcs.length; i++) {
    if (s <= lens[i] || i === arcs.length - 1) {
      const a = arcs[i];
      const ang = a.a0 + s / (2 * R_COIN);
      return [a.c[0] + 2 * R_COIN * Math.cos(ang), a.c[1] + 2 * R_COIN * Math.sin(ang)];
    }
    s -= lens[i];
  }
}

/** Rolling without slipping on a same-size coin: rotation angle = distance / r. */
export const rotationAngle = (distance) => distance / R_COIN;
