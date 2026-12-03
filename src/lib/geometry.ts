/**
 * Geometry helpers for the Fibonacci / golden-ratio visual language.
 * All diagrams are generated from these functions so proportions stay exact.
 */

export const PHI = 1.6180339887;
export const FIB = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610];

export interface Sq { x: number; y: number; s: number }

/**
 * Golden (Fibonacci) spiral: n squares placed counter-clockwise (right, top, left, bottom)
 * with a quarter arc in each. Returns squares + an SVG path, fitted into a box of `size`
 * (width) anchored at (ox, oy). Rule derived so each arc ends where the next begins.
 */
export function fibSpiral(n = 9, size = 610, ox = 0, oy = 0) {
  const sq: Sq[] = [{ x: 0, y: 0, s: 1 }];
  let minX = 0, minY = 0, maxX = 1, maxY = 1;
  const sides = ['right', 'top', 'left', 'bottom'] as const;
  const placed: (typeof sides[number] | 'first')[] = ['first'];
  for (let i = 1; i < n; i++) {
    const s = FIB[i];
    const side = sides[(i - 1) % 4];
    let q: Sq;
    if (side === 'right') { q = { x: maxX, y: minY, s }; maxX += s; }
    else if (side === 'top') { q = { x: minX, y: minY - s, s }; minY -= s; }
    else if (side === 'left') { q = { x: minX - s, y: minY, s }; minX -= s; }
    else { q = { x: minX, y: maxY, s }; maxY += s; }
    sq.push(q); placed.push(side);
  }
  const w = maxX - minX;
  const k = size / w;
  const T = (x: number, y: number) => [ox + (x - minX) * k, oy + (y - minY) * k].map((v) => +v.toFixed(2));

  let d = '';
  sq.forEach((q, i) => {
    const side = placed[i];
    const { x, y, s } = q;
    // enter → exit corners per placement rule (centre is implied by the arc radius)
    let a: [number, number], b: [number, number];
    if (side === 'right') { a = [x, y + s]; b = [x + s, y]; }
    else if (side === 'top') { a = [x + s, y + s]; b = [x, y]; }
    else if (side === 'left') { a = [x + s, y]; b = [x, y + s]; }
    else { a = [x, y]; b = [x + s, y + s]; } // 'bottom' and 'first'
    const [ax, ay] = T(...a); const [bx, by] = T(...b);
    const r = +(s * k).toFixed(2);
    d += (i === 0 ? `M${ax} ${ay}` : '') + ` A${r} ${r} 0 0 0 ${bx} ${by}`;
  });

  const squares = sq.map((q) => { const [x, y] = T(q.x, q.y); return { x, y, s: +(q.s * k).toFixed(2) }; });
  return { d, squares, width: size, height: +((maxY - minY) * k).toFixed(2), eye: T(...centreOf(sq[0])) };
}

function centreOf(q: Sq): [number, number] { return [q.x + q.s / 2, q.y + q.s / 2]; }

/** Point on a circle. Angle in degrees, 0 = 12 o'clock, clockwise. */
export function polar(cx: number, cy: number, r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
}

/** SVG arc path between two angles (degrees, clockwise from 12 o'clock). */
export function arcPath(cx: number, cy: number, r: number, from: number, to: number) {
  const s = polar(cx, cy, r, from); const e = polar(cx, cy, r, to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  return `M${s.x} ${s.y} A${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}

/** Evenly spaced points on a circle, starting at `start` degrees. */
export function ring(cx: number, cy: number, r: number, count: number, start = 0) {
  return Array.from({ length: count }, (_, i) => polar(cx, cy, r, start + (360 / count) * i));
}
