/**
 * Model → Pour Scroll: a liquid surface rises through the first content section as it
 * scrolls through the viewport. Canvas layer behind the content; animates only while visible.
 */
import { env, addLayer, onVisible, accentRGB } from './util';

export default function pourScroll() {
  const frame = Array.from(document.querySelectorAll<HTMLElement>('main .sec:not(.phero):not(.is-light) .frame'))
    .find((f) => f.offsetHeight > 380);
  if (!frame) return;
  const cv = addLayer(frame, 'fx-pour', 'canvas') as HTMLCanvasElement;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const [r, g, b] = accentRGB();
  let w = 0, h = 0, level = 0, target = 0, t = 0, raf = 0, on = false, lastTs = 0, tilt = 0, lastY = scrollY;

  const size = () => {
    w = frame.clientWidth; h = frame.clientHeight;
    cv.width = Math.round(w * env.dpr); cv.height = Math.round(h * env.dpr);
    ctx.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
  };
  const progress = () => {
    const rc = frame.getBoundingClientRect(), vh = innerHeight;
    // 0 when the section top reaches the bottom of the screen → 1 when its bottom does
    target = Math.min(1, Math.max(0, (vh - rc.top) / (rc.height + vh * 0.15)));
  };
  // surface height at x: two travelling waves plus a tilt that sloshes with scroll speed
  const surf = (x: number, yBase: number, amp: number, len: number, phase: number) =>
    yBase + Math.sin(x / len + phase) * amp + Math.sin(x / (len * 0.43) - phase * 1.3) * amp * 0.35 + (x / w - 0.5) * tilt;
  const wave = (yBase: number, amp: number, len: number, phase: number, fill: string) => {
    ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w + 12; x += 12) ctx.lineTo(x, surf(x, yBase, amp, len, phase));
    ctx.lineTo(w, h); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const y = h * (1 - level * 0.92);
    const grad = ctx.createLinearGradient(0, y, 0, h);
    grad.addColorStop(0, `rgba(${r},${g},${b},0.22)`); grad.addColorStop(0.4, `rgba(${r},${g},${b},0.1)`); grad.addColorStop(1, `rgba(${r},${g},${b},0.06)`);
    wave(y + 8, 10, 140, t * 0.8, `rgba(${r},${g},${b},0.08)`);
    wave(y, 8, 95, t, grad as unknown as string);
    // thin surface line
    ctx.beginPath();
    for (let x = 0; x <= w + 12; x += 12) { const yy = surf(x, y, 8, 95, t); x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
    ctx.strokeStyle = `rgba(${r},${g},${b},0.6)`; ctx.lineWidth = 1.5; ctx.stroke();
  };
  const loop = (ts: number) => {
    raf = 0;
    const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000); lastTs = ts;
    level += (target - level) * Math.min(1, dt * 5);
    // slosh: scroll speed tips the surface, then it rocks back to level
    const v = (scrollY - lastY) / Math.max(dt, 0.001); lastY = scrollY;
    tilt += (Math.max(-60, Math.min(60, v * 0.04)) - tilt) * Math.min(1, dt * 3);
    t += dt * 1.4;
    draw();
    if (on) raf = requestAnimationFrame(loop);
  };

  size(); progress();
  if (env.reduced) { level = 0.35; draw(); return; } // static liquid line
  new ResizeObserver(() => { size(); draw(); }).observe(frame);
  addEventListener('scroll', progress, { passive: true });
  onVisible(frame, (v) => { on = v; lastTs = 0; if (v && !raf) raf = requestAnimationFrame(loop); });
}
