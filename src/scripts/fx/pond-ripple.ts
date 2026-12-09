/**
 * Pricing → Pond Ripple: soft rings spread from the cursor like drops on calm water,
 * then fade. One fixed canvas that never takes clicks; it only draws while rings are alive.
 * Touch: a ripple per tap. Reduced motion: off.
 */
import { env, accentRGB } from './util';

type Ring = { x: number; y: number; t: number; max: number };

export default function pondRipple() {
  if (env.reduced) return;
  const cv = document.createElement('canvas');
  cv.className = 'fx-pond';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const [r, g, b] = accentRGB();
  const MAX = env.lowPower ? 5 : 9, LIFE = 1.5, GAP = 70;
  const rings: Ring[] = [];
  let w = 0, h = 0, raf = 0, last = 0, lx = -999, ly = -999;

  const size = () => {
    w = innerWidth; h = innerHeight;
    cv.width = Math.round(w * env.dpr); cv.height = Math.round(h * env.dpr);
    ctx.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
  };
  const add = (x: number, y: number, size = 100) => {
    if (rings.length >= MAX) rings.shift();
    rings.push({ x, y, t: 0, max: size });
    if (!raf) { last = 0; raf = requestAnimationFrame(loop); }
  };
  const loop = (ts: number) => {
    raf = 0;
    const dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts;
    ctx.clearRect(0, 0, w, h);
    for (let i = rings.length - 1; i >= 0; i--) {
      const q = rings[i];
      q.t += dt;
      const k = q.t / LIFE;
      if (k >= 1) { rings.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - k, 3);
      // soft lit disc under the rings, like light caught on the water surface
      const rad = Math.max(1, q.max * ease);
      const glow = ctx.createRadialGradient(q.x, q.y, rad * 0.55, q.x, q.y, rad);
      glow.addColorStop(0, `rgba(${r},${g},${b},0)`);
      glow.addColorStop(0.85, `rgba(${r},${g},${b},${(0.06 * (1 - k)).toFixed(3)})`);
      glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, Math.PI * 2); ctx.fill();
      // three concentric rings per drop, like real water
      for (const [scale, alpha] of [[1, 0.5], [0.66, 0.3], [0.36, 0.16]] as const) {
        ctx.beginPath();
        ctx.arc(q.x, q.y, Math.max(1, q.max * ease * scale), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r},${g},${b},${(alpha * (1 - k)).toFixed(3)})`;
        ctx.lineWidth = 1.4 * (1 - k) + 0.4;
        ctx.stroke();
      }
    }
    if (rings.length) raf = requestAnimationFrame(loop);
  };

  size();
  addEventListener('resize', size);
  if (env.finePointer) {
    addEventListener('pointermove', (e) => {
      const x = e.clientX, y = e.clientY, dist = Math.hypot(x - lx, y - ly);
      if (lx < -900) { lx = x; ly = y; return; }
      if (dist < GAP) return;
      // fast moves: drop rings evenly along the path, so the trail matches the cursor exactly
      const steps = Math.min(3, Math.floor(dist / GAP));
      const size = Math.min(150, 80 + dist * 0.35);
      for (let i = 1; i <= steps; i++) add(lx + ((x - lx) * i) / steps, ly + ((y - ly) * i) / steps, size);
      lx = x; ly = y;
    }, { passive: true });
    addEventListener('pointerdown', (e) => { add(e.clientX, e.clientY, 190); add(e.clientX, e.clientY, 120); }, { passive: true });  // click: a bigger splash
  } else {
    addEventListener('pointerdown', (e) => add(e.clientX, e.clientY, 160), { passive: true });
  }
}
