/**
 * Company → Silk Page: the hero surface behaves like a sheet of silk. The cursor (or a
 * finger drag) pulls soft folds into it; a spring grid lets them settle. Drawn as light
 * sheen on a canvas behind the content, and the loop sleeps once the cloth is still.
 */
import { env, heroFrame, addLayer, onVisible, accentRGB } from './util';

export default function silk() {
  const frame = heroFrame();
  if (!frame || env.reduced) return; // reduced motion: the hero stays as it is
  const cv = addLayer(frame, 'fx-silk', 'canvas') as HTMLCanvasElement;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const [ar, ag, ab] = accentRGB();
  const COLS = env.lowPower ? 22 : 34, ROWS = env.lowPower ? 12 : 18;
  const z = new Float32Array(COLS * ROWS), v = new Float32Array(COLS * ROWS);
  let w = 0, h = 0, raf = 0, on = false, mx = -1e4, my = -1e4, pmx = mx, pmy = my, lastTs = 0, idle = 0, t = 0;

  const size = () => {
    w = frame.clientWidth; h = frame.clientHeight;
    cv.width = Math.round(w * env.dpr); cv.height = Math.round(h * env.dpr);
    ctx.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
  };
  const step = (dt: number) => {
    const cw = w / (COLS - 1), rh = h / (ROWS - 1);
    const speed = Math.min(40, Math.hypot(mx - pmx, my - pmy));
    pmx = mx; pmy = my;
    let energy = 0;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const k = j * COLS + i;
      // cursor pull: a soft dip around the pointer, stronger when it moves
      const dx = i * cw - mx, dy = j * rh - my, d2 = dx * dx + dy * dy;
      const force = speed > 0.5 ? Math.exp(-d2 / 9000) * speed * 0.9 : 0;
      // springs to neighbours + back to rest, plus a very slow ambient breath
      const n = (i > 0 ? z[k - 1] : z[k]) + (i < COLS - 1 ? z[k + 1] : z[k]) + (j > 0 ? z[k - COLS] : z[k]) + (j < ROWS - 1 ? z[k + COLS] : z[k]);
      const amb = Math.sin(i * 0.35 + t * 0.6) * Math.cos(j * 0.4 - t * 0.4) * 1.2;
      v[k] += ((n / 4 - z[k]) * 18 - (z[k] - amb) * 3 - force * 6) * dt;
      v[k] *= 0.94;
      energy += Math.abs(v[k]);
    }
    for (let k = 0; k < z.length; k++) z[k] += v[k] * dt * 6;
    return energy / z.length;
  };
  // Shade one pixel per grid point on a tiny canvas, then let the browser scale it up
  // with smoothing, so folds read as soft continuous silk rather than tiles.
  const small = document.createElement('canvas');
  small.width = COLS; small.height = ROWS;
  const sctx = small.getContext('2d')!;
  const img = sctx.createImageData(COLS, ROWS);
  const draw = () => {
    const d = img.data;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const k = j * COLS + i, o = k * 4;
      // slope toward a light from the upper left → sheen (lit) or shade (fold)
      const sx = (i < COLS - 1 ? z[k + 1] : z[k]) - (i > 0 ? z[k - 1] : z[k]);
      const sy = (j < ROWS - 1 ? z[k + COLS] : z[k]) - (j > 0 ? z[k - COLS] : z[k]);
      const lum = Math.max(-1, Math.min(1, (-sx - sy) * 0.09));
      if (lum >= 0) { d[o] = ar; d[o + 1] = ag; d[o + 2] = ab; d[o + 3] = Math.round(lum * 120); }
      else { d[o] = 0; d[o + 1] = 0; d[o + 2] = 0; d[o + 3] = Math.round(-lum * 150); }
    }
    sctx.putImageData(img, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(small, 0, 0, w, h);
  };
  const loop = (ts: number) => {
    raf = 0;
    const dt = Math.min(0.033, (ts - (lastTs || ts)) / 1000); lastTs = ts; t += dt;
    const e = step(dt);
    draw();
    idle = e < 0.02 ? idle + 1 : 0;
    if (on && idle < 90) raf = requestAnimationFrame(loop); // sleep when the silk is still
  };
  const wake = () => { if (on && !raf) { idle = 0; lastTs = 0; raf = requestAnimationFrame(loop); } };

  size();
  new ResizeObserver(size).observe(frame);
  onVisible(frame, (vis) => { on = vis; if (vis) wake(); });
  const pos = (e: PointerEvent) => { const r = frame.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; wake(); };
  if (env.finePointer) {
    frame.addEventListener('pointermove', pos, { passive: true });
    frame.addEventListener('pointerleave', () => { mx = my = pmx = pmy = -1e4; });
  } else {
    // touch: a restrained drag (pointermove only fires while the finger is down)
    frame.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') pos(e); }, { passive: true });
    frame.addEventListener('pointerup', () => { mx = my = pmx = pmy = -1e4; });
  }
}
