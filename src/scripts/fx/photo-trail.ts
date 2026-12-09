/** Capabilities → Photo Trail: the page's own photos trail the cursor across the hero. */
import { env, heroFrame, addLayer } from './util';
import { PHOTOS, type Photo } from '../../data/photos';

export default function photoTrail() {
  const frame = heroFrame();
  if (!frame || env.reduced) return;
  // Only the project's own photos (src/data/photos.ts → /public/images), never new URLs:
  // the images on this page first, then the six pod photos and the capability heroes.
  // Decorative copies: alt="", inside an aria-hidden layer.
  const onPage = Array.from(document.querySelectorAll<HTMLImageElement>('main img'))
    .map((i) => i.currentSrc || i.src).filter((s) => s && !s.endsWith('.svg'));
  const sample = onPage.find((s) => s.includes('/images/'));
  const base = sample ? sample.slice(0, sample.indexOf('/images/')) : '';  // keeps the deploy base path (QC_BASE)
  const own = Object.entries(PHOTOS as Record<string, Photo>)
    .filter(([k]) => k.startsWith('pod-') || k === 'capabilities' || k.startsWith('cap-'))
    .map(([, ph]) => `${base}/images/${ph.file}-768.webp`);
  const srcs = Array.from(new Set([...onPage, ...own]));
  if (srcs.length < 2) return;

  const layer = addLayer(frame, 'fx-trail');
  const MAX = env.lowPower ? 4 : 6;
  const GAP = 130;          // px of cursor travel between photos
  let lastX = -999, lastY = -999;

  // Smoothness: every photo is a ready-made <img>, decoded ahead of time and kept in the
  // layer (hidden). A spawn only flips classes and moves it with `translate` (compositor
  // only: no layout, no decode, no new elements while the cursor moves).
  const pool = srcs.slice(0, 10).map((src) => {
    const img = document.createElement('img');
    img.src = src; img.alt = ''; img.decoding = 'async'; img.draggable = false;
    img.className = 'fx-trail__img';
    layer.appendChild(img);
    img.decode?.().catch(() => {});
    return { img, busy: false, t1: 0, t2: 0 };
  });
  let idx = 0, live = 0;
  const place = (img: HTMLImageElement, x: number, y: number) => {
    img.style.translate = `calc(${x.toFixed(1)}px - 50%) calc(${y.toFixed(1)}px - 50%)`;
  };

  // the newest photo glides after the cursor until the next one appears
  let lead: HTMLImageElement | null = null, gx = 0, gy = 0, tx = 0, ty = 0, graf = 0;
  const glide = () => {
    graf = 0; if (!lead) return;
    gx += (tx - gx) * 0.2; gy += (ty - gy) * 0.2;
    place(lead, gx, gy);
    if (Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5) graf = requestAnimationFrame(glide);
  };
  const spawn = (x: number, y: number) => {
    if (live >= MAX) return;
    let slot = null;
    for (let k = 0; k < pool.length; k++) { const c = pool[(idx + k) % pool.length]; if (!c.busy) { slot = c; idx = (idx + k + 1) % pool.length; break; } }
    if (!slot) return;
    const s = slot, img = s.img;
    s.busy = true; live++;
    img.classList.remove('is-out', 'is-in');
    img.style.setProperty('--r', `${(Math.random() * 10 - 5).toFixed(1)}deg`);
    place(img, x, y);
    img.classList.add('is-live');
    requestAnimationFrame(() => img.classList.add('is-in'));
    lead = img; gx = tx = x; gy = ty = y;
    s.t1 = window.setTimeout(() => { img.classList.add('is-out'); if (lead === img) lead = null; }, 700);
    s.t2 = window.setTimeout(() => { img.classList.remove('is-live', 'is-in', 'is-out'); s.busy = false; live--; }, 1300);
  };

  // frame position cached (no forced layout on every pointer move)
  let fr = frame.getBoundingClientRect();
  const remeasure = () => { fr = frame.getBoundingClientRect(); };
  addEventListener('scroll', remeasure, { passive: true });
  addEventListener('resize', remeasure);
  const pos = (e: PointerEvent) => [e.clientX - fr.left, e.clientY - fr.top] as const;
  if (env.finePointer) {
    frame.addEventListener('pointerenter', remeasure);
    frame.addEventListener('pointermove', (e) => {
      const [x, y] = pos(e);
      tx = x; ty = y; if (lead && !graf) graf = requestAnimationFrame(glide);
      if (Math.hypot(x - lastX, y - lastY) < GAP) return;
      lastX = x; lastY = y;
      spawn(x, y);
    }, { passive: true });
    frame.addEventListener('pointerleave', () => { lastX = lastY = -999; });
  } else {
    // Touch: one preview per tap.
    frame.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { remeasure(); const [x, y] = pos(e); spawn(x, y); } }, { passive: true });
  }
}
