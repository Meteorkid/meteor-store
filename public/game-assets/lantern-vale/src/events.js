// Living-vale events: star-chain combos, a wandering sheep flock that
// scatters from the cart, and Cole's river ferry. Pure helpers first so the
// combo math is testable without a browser.

// Collecting again within the window grows the chain; the multiplier caps
// at x5 and each link pays bonus score on top of the pickup itself.
export function comboNext(chain, secondsSinceLast) {
  if (secondsSinceLast > 7) return { chain: 1, mult: 1, bonus: 0 };
  const next = Math.min(9, chain + 1);
  const mult = Math.min(5, 1 + Math.floor(next / 2));
  return { chain: next, mult, bonus: (mult - 1) * 40 };
}
export function comboAlive(secondsSinceLast) { return secondsSinceLast <= 7; }

// Sheep graze around a slowly drifting flock centre on the meadow roads;
// each sheep has its own offset and graze phase. Deterministic in t.
export function flockCentre(t) {
  return { x: 1750 + Math.sin(t * 0.021) * 520, y: 1320 + Math.cos(t * 0.017) * 300 };
}
export function makeFlock(n = 9) {
  const sheep = [];
  for (let i = 0; i < n; i++)
    sheep.push({ ox: Math.sin(i * 2.4) * 130, oy: Math.cos(i * 1.7) * 80, ph: i * 1.31, fleeX: 0, fleeY: 0 });
  return sheep;
}
export function sheepPos(s, t) {
  const c = flockCentre(t);
  return { x: c.x + s.ox + Math.sin(t * 0.35 + s.ph) * 26 + s.fleeX,
           y: c.y + s.oy + Math.cos(t * 0.29 + s.ph) * 18 + s.fleeY };
}
// A fast cart (or a sprinting hero) startles nearby sheep sideways.
export function startle(sheep, px, py, speed, t) {
  let scattered = 0;
  for (const s of sheep) {
    const p = sheepPos(s, t), dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy);
    if (d < 150 && speed > 200) {
      s.fleeX += (dx / (d || 1)) * 90; s.fleeY += (dy / (d || 1)) * 70; scattered++;
    } else { s.fleeX *= 0.985; s.fleeY *= 0.985; }
  }
  return scattered;
}

// Cole's ferry poles back and forth across the river bend by the market;
// boarding (E at either dock) rides you to the far bank.
export const FERRY = { ax: 1960, ay: 1330, bx: 2140, by: 1560 };
export function ferryPos(t) {
  const k = 0.5 + 0.5 * Math.sin(t * 0.14);
  return { x: FERRY.ax + (FERRY.bx - FERRY.ax) * k, y: FERRY.ay + (FERRY.by - FERRY.ay) * k, k };
}
export function ferryDock(px, py) {
  if (Math.hypot(px - FERRY.ax, py - FERRY.ay) < 120) return { x: FERRY.bx, y: FERRY.by + 40, side: 'south bank' };
  if (Math.hypot(px - FERRY.bx, py - FERRY.by) < 120) return { x: FERRY.ax, y: FERRY.ay - 40, side: 'north bank' };
  return null;
}
