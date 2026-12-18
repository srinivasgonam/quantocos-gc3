/**
 * Ascend globe worker (PageSpeed pass 2026-12-18; revert: sh _backups/REVERT-PAGESPEED.sh).
 * Owns the OffscreenCanvas and runs the globe engine here, off the page's main thread.
 * The page (host.js) sends: init { canvas, width, height, dpr, gpu, reduced, state },
 * state { scrollY?, maxScroll?, width?, hidden? } and resize { width, height, dpr }.
 */
import { runGlobe } from './engine.js';

// Forward the engine's warnings/errors to the page console (worker consoles are easy to miss).
for (const level of ['warn', 'error']) {
  const orig = console[level].bind(console);
  console[level] = (...args) => { orig(...args); try { self.postMessage({ type: 'log', level, text: args.map(String).join(' ') }); } catch {} };
}
self.addEventListener('error', (e) => self.postMessage({ type: 'log', level: 'error', text: String(e.message) }));
self.addEventListener('unhandledrejection', (e) => self.postMessage({ type: 'log', level: 'error', text: String(e.reason && e.reason.message || e.reason) }));

// GLTFLoader's EXT_texture_webp check decodes a 1-px WebP with `new Image()`, which workers lack.
// This stand-in answers that check with createImageBitmap (its only use of Image).
if (typeof self.Image === 'undefined') {
  self.Image = class {
    constructor() { this.width = 0; this.height = 0; this.onload = null; this.onerror = null; }
    set src(url) {
      fetch(url).then((r) => r.blob()).then((b) => createImageBitmap(b))
        .then((bmp) => { this.width = bmp.width; this.height = bmp.height; this.onload && this.onload(); })
        .catch(() => { this.onerror && this.onerror(); });
    }
  };
}

let globe = null;
const state = { scrollY: 0, maxScroll: 1, width: 1280, hidden: false };

const raf = typeof self.requestAnimationFrame === 'function'
  ? (fn) => self.requestAnimationFrame(fn)
  : (fn) => setTimeout(() => fn(performance.now()), 16);

self.onmessage = (e) => {
  const m = e.data;
  if (m.type === 'init') {
    Object.assign(state, m.state);
    try {
      globe = runGlobe({
        canvas: m.canvas, width: m.width, height: m.height, dpr: m.dpr, gpu: m.gpu, reduced: m.reduced,
        state, raf, idle: (fn) => setTimeout(fn, 60),
      });
      self.postMessage({ type: 'ready' });
    } catch (err) {
      self.postMessage({ type: 'error', message: String(err && err.message || err) });
    }
  } else if (m.type === 'state') {
    Object.assign(state, m.state);
  } else if (m.type === 'resize' && globe) {
    state.width = m.width;
    globe.resize(m.width, m.height, m.dpr);
  }
};
