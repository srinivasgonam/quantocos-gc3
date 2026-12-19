/**
 * Ascend globe host (PageSpeed pass 2026-12-18; revert: sh _backups/REVERT-PAGESPEED.sh).
 *
 * - Waits for the page load + an idle moment, so the globe never competes with first paint or the
 *   hero stagger.
 * - No real GPU (window.__qcGpu === 'none', set in Base.astro): nothing starts and the CSS backdrop
 *   on .planet-canvas stays (software WebGL would cost 100+ ms a frame).
 * - Otherwise it hands the canvas to a Web Worker (OffscreenCanvas): shader compiles, texture
 *   uploads and every frame happen off the main thread. Browsers that can't do that (no
 *   OffscreenCanvas WebGL, or Safari, whose GLTF texture path needs <img>) run the same engine on
 *   the page, which is how it ran before.
 * The page only sends the worker small messages: scroll position, page height, size, visibility.
 */
const GPU = window.__qcGpu || 'high';
const IGPU = !!window.__qcIgpu; // integrated graphics (shares system RAM): lighter start, see engine.js
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let canvas = document.querySelector('.planet-canvas');

if (canvas && GPU !== 'none') {
  const start = () => {
    if ('requestIdleCallback' in window) requestIdleCallback(boot, { timeout: 1200 });
    else setTimeout(boot, 200);
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

const readState = () => ({
  scrollY: window.scrollY,
  maxScroll: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
  width: window.innerWidth,
  hidden: document.hidden,
});

function canUseWorker() {
  if (typeof OffscreenCanvas === 'undefined' || !('transferControlToOffscreen' in HTMLCanvasElement.prototype)) return false;
  if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) return false;
  return true;
}

let send = () => {};          // pushes a state patch to wherever the engine runs
let onResize = () => {};

function wireListeners() {
  // Scroll: coalesce to one message per frame (Lenis fires a scroll event every frame).
  let pending = false;
  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; send({ scrollY: window.scrollY }); });
  }, { passive: true });
  const measure = () => send({ maxScroll: Math.max(1, document.documentElement.scrollHeight - window.innerHeight) });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  document.addEventListener('visibilitychange', () => send({ hidden: document.hidden }));
  window.addEventListener('resize', () => { measure(); onResize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1); });
}

async function runOnPage() {
  const { runGlobe } = await import('./engine.js');
  const state = readState();
  const globe = runGlobe({
    canvas, width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1,
    gpu: GPU, igpu: IGPU, reduced, state,
    raf: (fn) => requestAnimationFrame(fn),
    idle: (fn) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 100)),
  });
  send = (patch) => Object.assign(state, patch);
  onResize = (w, h, d) => globe.resize(w, h, d);
}

// After a worker failure the old canvas belongs to the worker; swap in a fresh one for the page.
function freshCanvas() {
  const c = canvas.cloneNode(false);
  canvas.replaceWith(c);
  canvas = c;
}

function boot() {
  wireListeners();
  if (!canUseWorker()) { runOnPage().catch((e) => console.warn('[ascend] globe skipped', e)); return; }

  let worker;
  let fellBack = false;
  const fallBack = (why) => {
    if (fellBack) return;
    fellBack = true;
    console.warn('[ascend] worker unavailable, rendering on the page:', why);
    try { worker && worker.terminate(); } catch {}
    send = () => {}; onResize = () => {};
    freshCanvas();
    runOnPage().catch((e) => console.warn('[ascend] globe skipped', e));
  };

  try {
    worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    const offscreen = canvas.transferControlToOffscreen();
    worker.onerror = (e) => fallBack(e.message || 'worker error');
    worker.onmessage = (e) => {
      const d = e.data || {};
      if (d.type === 'error') fallBack(d.message);
      else if (d.type === 'log') console[d.level === 'error' ? 'error' : 'warn']('[ascend worker]', d.text);
    };
    worker.postMessage({
      type: 'init', canvas: offscreen,
      width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1,
      gpu: GPU, igpu: IGPU, reduced, state: readState(),
    }, [offscreen]);
    send = (patch) => worker.postMessage({ type: 'state', state: patch });
    onResize = (width, height, dpr) => worker.postMessage({ type: 'resize', width, height, dpr });
  } catch (e) {
    fallBack(e && e.message);
  }
}
