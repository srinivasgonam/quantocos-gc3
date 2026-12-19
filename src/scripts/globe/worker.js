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

// Smoothness pass 2026-12-19 (revert: sh _backups/REVERT-SMOOTH.sh): the planet GLBs carry three
// 6000x6000 textures (+ a 4000x4000 night map). Uploaded at full size with mipmaps that is ~660 MB
// of GPU memory, which on integrated graphics (shared system RAM) stalls the GPU for seconds.
// The globe never covers more than ~1500 screen px, so the GPU already samples a ~2-3k mip level;
// uploading at most TEX_MAX px gives the same picture for ~a third of the memory. The asset files
// themselves are untouched (same URLs, same bytes downloaded); only the decoded GPU copy is smaller.
// three r143 (WebGL1) then resizes any non-power-of-two texture down to the next power of two on a
// 2D canvas (6000 -> 4096 before this pass), so the caps are powers of two: 4096 = exactly the
// picture the globe had before, decoded straight to size with no canvas resample; integrated
// graphics (shared system RAM) get 2048, a quarter of the GPU memory.
// Set TEX_MAX = Infinity to restore the old path.
let TEX_MAX = 4096;
const nativeCIB = self.createImageBitmap.bind(self);
async function sniffSize(blob) {
  const b = new DataView(await blob.slice(0, 40).arrayBuffer());
  const tag = (o) => String.fromCharCode(b.getUint8(o), b.getUint8(o + 1), b.getUint8(o + 2), b.getUint8(o + 3));
  if (b.byteLength >= 24 && b.getUint32(0) === 0x89504e47) return [b.getUint32(16), b.getUint32(20)]; // PNG
  if (b.byteLength >= 30 && tag(0) === 'RIFF' && tag(8) === 'WEBP') {
    const t = tag(12);
    if (t === 'VP8 ') return [b.getUint16(26, true) & 0x3fff, b.getUint16(28, true) & 0x3fff];
    if (t === 'VP8L') { const v = b.getUint32(21, true); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    if (t === 'VP8X') return [1 + (b.getUint8(24) | b.getUint8(25) << 8 | b.getUint8(26) << 16), 1 + (b.getUint8(27) | b.getUint8(28) << 8 | b.getUint8(29) << 16)];
  }
  return null;
}
self.createImageBitmap = async function (src, ...rest) {
  const opts = rest.length === 1 ? rest[0] : undefined;
  if (!(src instanceof Blob) || rest.length > 1 || (opts && (opts.resizeWidth || opts.resizeHeight))) return nativeCIB(src, ...rest);
  let size = null; try { size = await sniffSize(src); } catch {}
  if (!size || Math.max(size[0], size[1]) <= TEX_MAX) return nativeCIB(src, ...rest);
  const k = TEX_MAX / Math.max(size[0], size[1]);
  return nativeCIB(src, { ...(opts || {}), resizeWidth: Math.round(size[0] * k), resizeHeight: Math.round(size[1] * k), resizeQuality: 'high' });
};

let globe = null;
const state = { scrollY: 0, maxScroll: 1, width: 1280, hidden: false };

const raf = typeof self.requestAnimationFrame === 'function'
  ? (fn) => self.requestAnimationFrame(fn)
  : (fn) => setTimeout(() => fn(performance.now()), 16);

self.onmessage = (e) => {
  const m = e.data;
  if (m.type === 'init') {
    Object.assign(state, m.state);
    if (m.igpu) TEX_MAX = 2048;
    try {
      globe = runGlobe({
        canvas: m.canvas, width: m.width, height: m.height, dpr: m.dpr, gpu: m.gpu, igpu: m.igpu, reduced: m.reduced,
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
