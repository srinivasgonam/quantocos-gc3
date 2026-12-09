/**
 * Company → Glass Shatter: clicking an internal link cracks the screen at the exact click
 * point. The glass breaks into an inner ring of triangles and an outer ring of pieces that
 * fall away while the next page loads.
 *
 * Precision: the shards are clipped copies of the visible screen, and copies are costly to
 * lay out (~35 ms each). So they're PRE-BUILT, hidden, as soon as a visitor hovers or focuses
 * a link (which happens before the click). At click time only the crack geometry is set and
 * the pane is revealed, so the break starts on the next frame. Navigation is timed from the
 * break (~260 ms later), so the fall is always seen and navigation is barely delayed.
 *
 * - Only plain left-clicks / Enter on same-site links: new-tab, modifier keys, downloads
 *   and same-page #anchors navigate normally.
 * - Reduced motion: no effect. Low-power devices: a short fade instead.
 * - Back/forward cache: the overlay is cleared when the page is shown again.
 */
import { env } from './util';

const SPOKES = 9, NAV_DELAY = 260, SHARDS = SPOKES * 2;

function linkOK(a: HTMLAnchorElement | null): a is HTMLAnchorElement {
  if (!a || !a.href) return false;
  if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  if (url.pathname === location.pathname && url.search === location.search) return false; // same page / #anchor
  if (/\.(pdf|zip|png|jpe?g|webp|svg)$/i.test(url.pathname)) return false;
  return true;
}
const clickOK = (e: MouseEvent) => !(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

type Prepared = { stage: HTMLElement; shards: HTMLElement[]; wraps: HTMLElement[]; hdrs: HTMLElement[]; sy: number };

export default function glassShatter() {
  if (env.reduced) return;
  let busy = false, prep: Prepared | null = null, dropTimer = 0;

  /** Build the hidden pane: SHARDS copies of the screen (sections well off screen pruned). */
  const prepare = (): Prepared => {
    const H = innerHeight;
    const snap = document.body.cloneNode(true) as HTMLElement;
    const prune = (real: Element[], copy: Element[]) => real.forEach((el, i) => {
      const c = copy[i]; if (!c) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -H * 0.6 || r.top > H * 1.6) {          // keep a margin so small scrolls still match
        const sp = document.createElement('div');
        sp.style.height = `${(el as HTMLElement).offsetHeight}px`;
        c.replaceWith(sp);
      }
    });
    const realMain = document.querySelector('main'), copyMain = snap.querySelector('main');
    if (realMain && copyMain) prune(Array.from(realMain.children), Array.from(copyMain.children));
    prune(Array.from(document.body.children).filter((k) => k.matches('footer, .footer')), Array.from(snap.children).filter((k) => k.matches('footer, .footer')));
    snap.querySelectorAll('script, .fx-shatter, iframe, .skip-link, canvas, video, .fx-layer, .fx-pond, .fx-torch, .fx-torch-btn').forEach((n) => n.remove());
    snap.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    // the real header is sticky at the top of the screen: its copies are pinned at click time
    const hdr = snap.querySelector<HTMLElement>('.site-header');
    if (hdr) Object.assign(hdr.style, { position: 'absolute', left: '0', right: '0' });
    const wrap = document.createElement('div');
    wrap.className = 'fx-shatter__snap';
    wrap.appendChild(snap);

    const stage = document.createElement('div');
    stage.className = 'fx-shatter is-prep';
    stage.setAttribute('aria-hidden', 'true');
    const shards: HTMLElement[] = [], wraps: HTMLElement[] = [], hdrs: HTMLElement[] = [];
    for (let i = 0; i < SHARDS; i++) {
      const sh = document.createElement('div');
      sh.className = 'fx-shatter__shard' + (i % 2 === 0 ? ' is-inner' : '');
      const w = (i === 0 ? wrap : wrap.cloneNode(true)) as HTMLElement;
      sh.appendChild(w);
      stage.appendChild(sh);
      shards.push(sh); wraps.push(w);
      const hh = w.querySelector<HTMLElement>('.site-header'); if (hh) hdrs.push(hh);
    }
    document.body.appendChild(stage);
    return { stage, shards, wraps, hdrs, sy: scrollY };
  };
  const ensure = () => {
    clearTimeout(dropTimer);
    if (prep && Math.abs(scrollY - prep.sy) > innerHeight * 0.5) { prep.stage.remove(); prep = null; }
    if (!prep) prep = prepare();
  };
  const dropSoon = () => {   // free the copies if the visitor moves away without clicking
    clearTimeout(dropTimer);
    dropTimer = window.setTimeout(() => { if (prep && !busy) { prep.stage.remove(); prep = null; } }, 2500);
  };

  // warm up on intent: hover or keyboard focus on a link that would shatter
  const intent = (e: Event) => {
    if (busy || env.lowPower) return;
    const a = (e.target as Element | null)?.closest?.('a') as HTMLAnchorElement | null;
    if (linkOK(a)) ensure();
  };
  document.addEventListener('pointerover', intent, { passive: true });
  document.addEventListener('focusin', intent);
  document.addEventListener('pointerout', (e) => { const a = (e.target as Element | null)?.closest?.('a'); if (a) dropSoon(); }, { passive: true });

  const clear = () => {
    document.querySelectorAll('.fx-shatter').forEach((n) => n.remove());
    document.documentElement.classList.remove('fx-fading');
    prep = null; busy = false;
  };
  addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) clear(); });

  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a') as HTMLAnchorElement | null;
    if (busy || !clickOK(e) || !linkOK(a)) return;
    e.preventDefault();
    busy = true;
    const href = a.href;
    const go = () => location.assign(href);
    if (env.lowPower) { document.documentElement.classList.add('fx-fading'); setTimeout(go, 200); return; }

    ensure();   // normally already built on hover; built now for touch / scripted clicks
    const { stage, shards, wraps, hdrs } = prep!;
    clearTimeout(dropTimer);

    // impact point: the exact click, or the link's centre for keyboard activation
    const r = a.getBoundingClientRect();
    const cx = e.clientX || r.left + r.width / 2, cy = e.clientY || r.top + r.height / 2;
    const W = innerWidth, H = innerHeight, R = Math.hypot(W, H);
    // plain (non-inherited) properties on a few elements only, so nothing inside the copies restyles
    wraps.forEach((w) => { w.style.transform = `translate(${-scrollX}px, ${-scrollY}px)`; });
    hdrs.forEach((h) => { h.style.top = `${scrollY}px`; });
    const fall: [HTMLElement, string, number][] = [];

    // radial cracks from the impact point plus one ring of cracks around it
    const base = Math.random() * Math.PI * 2;
    const angles = Array.from({ length: SPOKES }, (_, i) => base + (i + (Math.random() - 0.5) * 0.55) * (Math.PI * 2 / SPOKES)).sort((p, q) => p - q);
    const ringR = angles.map(() => Math.min(W, H) * (0.16 + Math.random() * 0.1));
    const at = (ang: number, rad: number) => [cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad];
    const place = (sh: HTMLElement, poly: number[][], ang: number, inner: boolean) => {
      sh.style.clipPath = `polygon(${poly.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
      const push = inner ? 40 + Math.random() * 60 : 90 + Math.random() * 140;
      const dx = Math.cos(ang) * push, dy = Math.sin(ang) * push + (inner ? 320 : 240) + Math.random() * 220;
      const rot = (Math.random() - 0.5) * (inner ? 50 : 30);
      fall.push([sh, `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(.94)`, Math.round((inner ? 0 : 50) + Math.random() * 80)]);
      const [mx, my] = poly.reduce(([sx, sy], [x, y]) => [sx + x / poly.length, sy + y / poly.length], [0, 0]);
      sh.style.transformOrigin = `${mx.toFixed(0)}px ${my.toFixed(0)}px`;
    };
    angles.forEach((a0, i) => {
      const j = (i + 1) % SPOKES;
      const a1 = angles[j] + (j === 0 ? Math.PI * 2 : 0);
      const mid = (a0 + a1) / 2;
      const p0 = at(a0, ringR[i]), p1 = at(a1, ringR[j]);
      place(shards[i * 2], [[cx, cy], p0, p1], mid, true);
      place(shards[i * 2 + 1], [p0, at(a0, R), at(a1, R), p1], mid, false);
    });

    const svgNS = 'http://www.w3.org/2000/svg';
    const cracks = document.createElementNS(svgNS, 'svg');
    cracks.setAttribute('class', 'fx-shatter__cracks');
    cracks.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const ring = angles.map((ang, i) => at(ang, ringR[i]).map((n) => n.toFixed(1)).join(',')).join(' ');
    cracks.innerHTML = angles.map((ang) => { const [x, y] = at(ang, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')
      + `<polygon points="${ring}"/><circle cx="${cx}" cy="${cy}" r="14"/>`;
    stage.appendChild(cracks);

    // frame 1: the cracked pane appears; ~90 ms later it breaks; navigation follows the break
    stage.classList.remove('is-prep');
    requestAnimationFrame(() => {
      setTimeout(() => {
        stage.classList.add('is-breaking');
        fall.forEach(([sh, tf, delay]) => { sh.style.transitionDelay = `${delay}ms, ${delay + 120}ms, 0ms`; sh.style.transform = tf; sh.style.opacity = '0'; });
        // dev only (stripped from production): ?fxhold keeps the shatter on screen for review
        if (import.meta.env.DEV && location.search.includes('fxhold')) { stage.classList.add('is-held'); return; }
        setTimeout(go, NAV_DELAY);
        setTimeout(clear, 2500); // safety: if navigation was cancelled, give the page back
      }, 90);
    });
  }, true);
}
