/**
 * Solutions → Follow Text: letters of the page headlines lean toward the cursor.
 * Works on top of motion.ts's word split (.w > .w__i): each word's letters get their
 * own spans only after the word-rise entrance has finished, so that animation is untouched.
 */
import { env } from './util';

const RADIUS = 220, MAX_SHIFT = 8, MAX_ROT = 10;

export default function followText() {
  if (env.reduced || !env.finePointer) return; // touch / reduced motion: headlines stay as they are
  const heads = Array.from(document.querySelectorAll<HTMLElement>('main .sec .title, main .sec .phero h1'))
    .filter((h, i, a) => a.indexOf(h) === i && !h.closest('.is-light') && (h.textContent ?? '').trim().length < 90);
  if (!heads.length) return;

  type L = { el: HTMLElement; x: number; y: number; on: boolean; tx: number; ty: number; tr: number; cx: number; cy: number; cr: number };
  const prepared = new Map<HTMLElement, L[]>();

  const prepare = (h: HTMLElement) => {
    if (prepared.has(h)) return prepared.get(h)!;
    if (!h.getAttribute('aria-label')) h.setAttribute('aria-label', (h.textContent ?? '').replace(/\s+/g, ' ').trim());
    const letters: L[] = [];
    const words = h.querySelectorAll<HTMLElement>('.w__i');
    const targets = words.length ? Array.from(words) : [h];
    targets.forEach((w) => {
      if (w.querySelector('*')) return; // has markup inside: leave it alone
      const text = w.textContent ?? '';
      w.textContent = '';
      for (const ch of text) {
        const s = document.createElement('span');
        s.className = 'fx-l'; s.textContent = ch; s.setAttribute('aria-hidden', 'true');
        w.appendChild(s);
        letters.push({ el: s, x: 0, y: 0, on: false, tx: 0, ty: 0, tr: 0, cx: 0, cy: 0, cr: 0 });
      }
    });
    h.classList.add('fx-follow');
    prepared.set(h, letters);
    measure(letters);
    return letters;
  };
  const measure = (ls: L[]) => {
    const sx = scrollX, sy = scrollY;
    ls.forEach((l) => { const r = l.el.getBoundingClientRect(); l.x = r.left + r.width / 2 + sx; l.y = r.top + r.height / 2 + sy; });
  };

  const visible = new Set<HTMLElement>();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const h = e.target as HTMLElement;
    if (e.isIntersecting) {
      visible.add(h);
      // wait for the word-rise entrance (motion.ts adds .wsplit-in) to finish
      const ready = () => { prepare(h); h.classList.add('fx-ready'); };
      if (!h.classList.contains('wsplit') || h.classList.contains('wsplit-in')) setTimeout(ready, 1100);
      else { const mo = new MutationObserver(() => { if (h.classList.contains('wsplit-in')) { mo.disconnect(); setTimeout(ready, 1100); } }); mo.observe(h, { attributes: true, attributeFilter: ['class'] }); }
    } else visible.delete(h);
  }), { rootMargin: '60px' });
  heads.forEach((h) => io.observe(h));

  let mx = -1e4, my = -1e4, raf = 0;
  // Each frame: targets from the exact cursor position, then a spring (lerp) toward them,
  // so letters track the cursor precisely and settle smoothly. Sleeps when everything is at rest.
  const tick = () => {
    raf = 0;
    const px = mx + scrollX, py = my + scrollY;
    let moving = false;
    visible.forEach((h) => {
      const ls = prepared.get(h); if (!ls) return;
      for (const l of ls) {
        const dx = px - l.x, dy = py - l.y, d = Math.hypot(dx, dy);
        if (d < RADIUS) {
          const f = 1 - d / RADIUS, k = (f * f) / (d || 1);
          l.tx = dx * k * MAX_SHIFT; l.ty = dy * k * MAX_SHIFT; l.tr = (dx / RADIUS) * f * MAX_ROT;
        } else { l.tx = l.ty = l.tr = 0; }
        l.cx += (l.tx - l.cx) * 0.22; l.cy += (l.ty - l.cy) * 0.22; l.cr += (l.tr - l.cr) * 0.22;
        const live = Math.abs(l.cx) + Math.abs(l.cy) + Math.abs(l.cr) > 0.02 || l.tx !== 0;
        if (live) { l.el.style.transform = `translate(${l.cx.toFixed(2)}px, ${l.cy.toFixed(2)}px) rotate(${l.cr.toFixed(2)}deg)`; l.on = true; moving = true; }
        else if (l.on) { l.el.style.transform = ''; l.on = false; l.cx = l.cy = l.cr = 0; }
      }
    });
    if (moving) raf = requestAnimationFrame(tick);
  };
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  document.addEventListener('pointerleave', () => { mx = my = -1e4; if (!raf) raf = requestAnimationFrame(tick); });
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(() => prepared.forEach(measure), 150); });
  document.fonts?.ready.then(() => prepared.forEach(measure));
}
