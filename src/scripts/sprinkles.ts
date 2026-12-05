/**
 * Sprinkles (home only) — one fixed, click-through canvas that draws:
 *   1. a fine field of gold sprinkles over the whole page: drifting, twinkling, with depth
 *      parallax on scroll and an occasional four-point glint;
 *   2. the pod dashboard as sprinkles: the card's own text, lines, dots and bar are traced into
 *      thousands of gold particles. On load the dust gathers out of the page field into the card,
 *      then the real card fades in. As the hero scrolls away the card is wiped out left to right
 *      (CSS mask driven by --dis); each traced pixel flares, bursts out and rains down into a fine
 *      gold field that stays behind the rest of the page. Scrolling back reassembles the card.
 * Original effect. Off under reduced motion (no canvas, card untouched). Pauses in hidden tabs.
 */
type Dust = { x: number; y: number; z: number; s: number; vx: number; vy: number; ph: number; tw: number; glint: boolean };
type Bit = { hx: number; hy: number; r: number; g: number; b: number; a: number; t: number; fx: number; fy: number; fv: number; ph: number; s: number };

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const GOLD = [227, 189, 110];

function start() {
  const hero = document.querySelector<HTMLElement>('.hero--earth');
  if (!hero || reduce.matches) return;
  const dash = hero.querySelector<HTMLElement>('.dash');

  const cv = document.createElement('canvas');
  cv.className = 'sprinkles';
  cv.setAttribute('aria-hidden', 'true');
  Object.assign(cv.style, {
    position: 'fixed', inset: '0', width: '100vw', height: '100vh', pointerEvents: 'none',
    zIndex: '45',   // no mix-blend-mode: blending a fixed full-page layer made every frame below it costlier
  });
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d')!;
  let W = 0, H = 0, dpr = 1;
  let dust: Dust[] = [];
  let bits: Bit[] = [];

  /* ---------- 1. page-wide sprinkle field ---------- */
  const makeDust = () => {
    const n = Math.round(Math.min(220, (W * H) / 7500));
    dust = Array.from({ length: n }, () => {
      const z = 0.25 + Math.random() * 0.75;
      return {
        x: Math.random() * W, y: Math.random() * H, z,
        s: (0.5 + Math.random() * 1.3) * z,
        vx: (Math.random() - 0.5) * 0.06, vy: (0.05 + Math.random() * 0.16) * z,
        ph: Math.random() * 6.28, tw: 0.6 + Math.random() * 1.8,
        glint: Math.random() < 0.035,
      };
    });
  };

  /* ---------- 2. trace the dashboard into particles ---------- */
  const sample = () => {
    if (!dash) return;
    const R = dash.getBoundingClientRect();
    const w = Math.ceil(R.width), h = Math.ceil(R.height);
    if (w < 10 || h < 10) return;
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const o = off.getContext('2d', { willReadFrequently: true })!;
    const colour = (c: string, fallback: string) => (!c || c === 'transparent' || c.endsWith(', 0)') ? fallback : c);

    // card outline
    o.strokeStyle = `rgb(${GOLD} / .7)`; o.lineWidth = 1.4;
    o.beginPath(); o.roundRect(1, 1, w - 2, h - 2, 20); o.stroke();

    // boxes: hairlines, dots, the credit bar
    dash.querySelectorAll<HTMLElement>('*').forEach((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = r.left - R.left, y = r.top - R.top;
      const round = parseFloat(cs.borderTopLeftRadius) >= Math.min(r.width, r.height) / 2 - 1;
      const bg = cs.backgroundImage !== 'none' && cs.backgroundImage.includes('gradient') ? `rgb(${GOLD})` : colour(cs.backgroundColor, '');
      if (bg && el.tagName !== 'svg') {
        o.fillStyle = bg;
        o.beginPath(); o.roundRect(x, y, r.width, r.height, round ? Math.min(r.width, r.height) / 2 : 2); o.fill();
      }
      const bw = parseFloat(cs.borderTopWidth);
      if (round && bw > 0 && parseFloat(cs.borderLeftWidth) > 0) {
        o.strokeStyle = colour(cs.borderTopColor, `rgb(${GOLD} / .5)`); o.lineWidth = Math.max(1.2, bw);
        o.beginPath(); o.arc(x + r.width / 2, y + r.height / 2, r.width / 2 - 0.5, 0, 6.29); o.stroke();
        return;
      }
      o.fillStyle = `rgb(${GOLD} / .35)`;
      if (bw > 0 && cs.borderTopStyle !== 'none') o.fillRect(x, y, r.width, 1);
      if (parseFloat(cs.borderBottomWidth) > 0 && cs.borderBottomStyle !== 'none') o.fillRect(x, y + r.height - 1, r.width, 1);
    });

    // text, in its own font and colour
    const walker = document.createTreeWalker(dash, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    o.textBaseline = 'alphabetic';
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const txt = n.textContent?.trim();
      const el = n.parentElement;
      if (!txt || !el) continue;
      const cs = getComputedStyle(el);
      range.selectNodeContents(n);
      const r = range.getBoundingClientRect();
      if (!r.width) continue;
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      o.fillStyle = colour(cs.color, `rgb(${GOLD})`);
      const t = cs.textTransform === 'uppercase' ? txt.toUpperCase() : txt;
      o.fillText(t, r.left - R.left, r.top - R.top + r.height * 0.78);
    }

    // pixels → particles
    const img = o.getImageData(0, 0, w, h).data;
    const step = W < 700 ? 3 : 2;
    const out: Bit[] = [];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const i = (y * w + x) * 4;
        const a = img[i + 3] / 255;
        if (a < 0.25) continue;
        const xn = x / w;
        out.push({
          hx: x, hy: y, r: img[i], g: img[i + 1], b: img[i + 2], a: Math.min(1, a * 1.1),
          t: Math.min(0.97, Math.max(0, (xn + 0.15) / 1.4 + (Math.random() - 0.5) * 0.12)),
          fx: Math.random(), fy: Math.random(), fv: 6 + Math.random() * 22,   // its spot in the falling field
          ph: Math.random() * 6.28, s: (step === 3 ? 1.7 : 1.35) * (Math.random() < 0.06 ? 2.2 : 1),
        });
      }
    }
    // keep the field light enough to draw every frame
    const cap = W < 700 ? 3500 : 7000;
    while (out.length > cap) out.splice((Math.random() * out.length) | 0, 1);
    bits = out;
  };

  /* ---------- scroll → dissolve progress ---------- */
  let target = 0, dis = 0;
  let introStart = -1, introDone = false, introFade = 1;
  const measure = () => {
    const r = hero.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height * 0.5)));
    target = p;
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeDust();
    sample();
    measure();
  };

  const glint = (x: number, y: number, len: number, a: number) => {
    ctx.strokeStyle = `rgba(255,236,190,${a})`; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke();
  };

  let raf = 0, last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(50, now - last) / 16.7; last = now;
    const time = now / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const sy = scrollY;

    // page-wide field
    for (const d of dust) {
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.y > H + 10) { d.y = -10; d.x = Math.random() * W; }
      if (d.x < -10) d.x = W + 10; else if (d.x > W + 10) d.x = -10;
      const py = ((d.y - sy * d.z * 0.25) % (H + 20) + H + 20) % (H + 20) - 10;
      const tw = 0.5 + 0.5 * Math.sin(time * d.tw + d.ph);
      const a = (0.12 + 0.5 * d.z) * (0.35 + 0.65 * tw);
      ctx.fillStyle = `rgba(${GOLD[0]},${GOLD[1]},${GOLD[2]},${a})`;
      ctx.beginPath(); ctx.arc(d.x, py, d.s, 0, 6.29); ctx.fill();
      if (d.glint && tw > 0.82) glint(d.x, py, 3 + 5 * (tw - 0.82) / 0.18 * d.z, a * 0.9);
    }

    // dashboard ⇄ sprinkles
    dis += (target - dis) * Math.min(1, 0.1 * dt);
    if (Math.abs(target - dis) < 0.0005) dis = target;
    hero.style.setProperty('--dis', dis.toFixed(4));
    hero.classList.toggle('is-dissolving', dis > 0.001);

    // intro: the dust gathers into the card, then the real card takes over
    let k = 1;
    if (!introDone) {
      if (introStart < 0 || dis > 0.02) { if (dis > 0.02) finishIntro(); }
      else {
        k = Math.min(1, (now - introStart) / 2200);
        if (k >= 1) finishIntro();
      }
    } else if (introFade > 0) introFade = Math.max(0, introFade - 0.035 * dt);

    const showIntro = !introDone || introFade > 0;
    if (dash && bits.length && (showIntro || dis > 0.001)) {
      const R = dash.getBoundingClientRect();
      const cx = R.left + R.width / 2, cy = R.top + R.height / 2;
      for (const b of bits) {
        const hx = R.left + b.hx, hy = R.top + b.hy;
        const fx = b.fx * W + Math.sin(time * 0.35 + b.ph) * 8;
        const fy = ((b.fy * H + time * b.fv) % (H + 20) + H + 20) % (H + 20) - 10;
        const tw = 0.7 + 0.3 * Math.sin(time * 3 + b.ph);
        let x: number, y: number, a: number, s: number, flare = 0;

        if (!introDone) {
          // gather: field → card, staggered so the card fills in left to right
          const ki = Math.min(1, Math.max(0, (k * 1.5 - b.t * 0.5)));
          const e = ki < 0.5 ? 4 * ki * ki * ki : 1 - Math.pow(-2 * ki + 2, 3) / 2;
          x = fx + (hx - fx) * e;
          y = fy + (hy - fy) * e;
          a = b.a * (0.35 + 0.65 * e) * tw;
          s = b.s * (0.8 + 0.2 * e);
          flare = ki > 0.85 ? (1 - ki) / 0.15 : 0;
        } else if (dis > b.t) {
          // burst and rain down: card → field
          const q = Math.min(1, (dis - b.t) / 0.55);
          const e = 1 - Math.pow(1 - q, 3);
          const arc = Math.sin(Math.PI * Math.min(1, q * 1.15));
          x = hx + (fx - hx) * e + (hx - cx) * 0.7 * arc;
          y = hy + (fy - hy) * e + (hy - cy) * 0.5 * arc - 40 * arc * (1 - q);
          flare = q < 0.16 ? 1 - q / 0.16 : 0;
          a = b.a * (0.38 + 0.62 * (1 - e)) * tw;
          s = b.s * (1 + flare * 0.8) * (1 - e * 0.3);
        } else if (introFade > 0) {
          x = hx; y = hy; a = b.a * introFade * tw; s = b.s;
        } else continue;

        if (a < 0.02 || y < -20 || y > H + 20 || x < -20 || x > W + 20) continue;
        const r = b.r + (255 - b.r) * flare * 0.6, g = b.g + (240 - b.g) * flare * 0.5, bl = b.b + (200 - b.b) * flare * 0.3;
        if (s > 2.4) {                                      // embers: a soft glow round the bigger grains
          ctx.fillStyle = `rgba(${r | 0},${g | 0},${bl | 0},${a * 0.1})`;
          ctx.beginPath(); ctx.arc(x, y, s * 1.5, 0, 6.29); ctx.fill();
          ctx.fillStyle = `rgba(255,240,205,${a})`;
        } else ctx.fillStyle = `rgba(${r | 0},${g | 0},${bl | 0},${a})`;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    raf = requestAnimationFrame(frame);
  };

  function finishIntro() {
    introDone = true;
    hero!.classList.remove('is-assembling');
  }

  const run = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };

  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(resize, 150); });
  addEventListener('scroll', measure, { passive: true });
  document.addEventListener('visibilitychange', run);
  // intro only when the page opens at the top; otherwise the card is simply there
  if (dash && scrollY < 40) hero.classList.add('is-assembling'); else { introDone = true; introFade = 0; }
  resize();
  run();
  // trace again once the real fonts are in, then start the gather
  const begin = () => { if (introStart < 0) { sample(); introStart = performance.now(); } };
  document.fonts?.ready.then(begin);
  setTimeout(begin, 1500);
}

start();
