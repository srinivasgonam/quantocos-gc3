/**
 * Resources → Flashlight mode: opt-in. A toggle button turns the page dark except a soft
 * beam that follows the cursor (or finger, or keyboard focus). Esc or the toggle exits.
 * The overlay never takes clicks, so every link and control keeps working.
 */
import { env } from './util';

export default function flashlight() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'fx-torch-btn';
  btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 2h6l-1 6h-4L9 2Zm1 6h4v3l-1 11h-2l-1-11V8Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><span>Flashlight mode</span>';
  const veil = document.createElement('div');
  veil.className = 'fx-torch';
  veil.setAttribute('aria-hidden', 'true');
  document.body.append(veil, btn);

  let on = false, x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
  const paint = () => {
    raf = 0;
    if (env.reduced) { x = tx; y = ty; } else { x += (tx - x) * 0.28; y += (ty - y) * 0.28; }
    veil.style.setProperty('--x', `${x.toFixed(1)}px`); veil.style.setProperty('--y', `${y.toFixed(1)}px`);
    if (on && (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5)) raf = requestAnimationFrame(paint);
  };
  const aim = (nx: number, ny: number) => { tx = nx; ty = ny; if (on && !raf) raf = requestAnimationFrame(paint); };
  const set = (v: boolean) => {
    on = v;
    btn.setAttribute('aria-pressed', String(v));
    btn.querySelector('span')!.textContent = v ? 'Exit flashlight' : 'Flashlight mode';
    document.documentElement.classList.toggle('fx-torch-on', v);
    if (v) { x = tx; y = ty; paint(); }
  };
  btn.addEventListener('click', () => set(!on));
  addEventListener('keydown', (e) => { if (on && e.key === 'Escape') set(false); });
  addEventListener('pointermove', (e) => aim(e.clientX, e.clientY), { passive: true });
  addEventListener('pointerdown', (e) => aim(e.clientX, e.clientY), { passive: true });
  // keyboard users: the beam follows focus
  document.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement; if (!on || el === btn) return;
    const r = el.getBoundingClientRect(); aim(r.left + r.width / 2, r.top + r.height / 2);
  });
}
