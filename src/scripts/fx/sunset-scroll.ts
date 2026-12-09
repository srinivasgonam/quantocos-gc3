/**
 * Industries → Sunset Scroll: the hero's sky moves from daylight haze through sunset into
 * night as the visitor scrolls past it. Only opacity / transform change (no layout work).
 * Text sits on its own scrim side, so contrast holds at every stage.
 */
import { env, heroFrame, addLayer, onVisible } from './util';

export default function sunsetScroll() {
  const frame = heroFrame();
  if (!frame) return;
  const sky = addLayer(frame, 'fx-sky');
  sky.innerHTML = '<i class="fx-sky__day"></i><i class="fx-sky__dusk"></i><i class="fx-sky__night"></i><i class="fx-sky__stars"></i><i class="fx-sky__sun"></i><i class="fx-sky__haze"></i>';
  if (env.reduced) { sky.style.setProperty('--p', '0.45'); return; } // static sunset

  let on = true, raf = 0, cur = Math.min(1, scrollY / 560);
  const update = () => {
    raf = 0;
    // 0 at page top → 1 after ~560px of scrolling: the whole day → night plays out
    // while the sky (the hero's copy area) is still on screen. Eased toward the target so
    // wheel steps glide instead of jumping.
    const target = Math.min(1, Math.max(0, scrollY / 560));
    cur += (target - cur) * 0.18;
    if (Math.abs(target - cur) < 0.001) cur = target;
    sky.style.setProperty('--p', cur.toFixed(4));
    if (cur !== target) req();
  };
  const req = () => { if (on && !raf) raf = requestAnimationFrame(update); };
  onVisible(frame, (v) => { on = v; if (v) req(); });
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  sky.style.setProperty('--p', cur.toFixed(4));
}
