/**
 * Circular pod carousel — vanilla port of React Bits "Circular Carousel" (cylinder).
 * Ring geometry, bent-card tiles, spring snap, momentum drag, drift autoplay,
 * rise intro, parallax and depth fade are ported from the original component.
 * Renders pod cards instead of photos. No dependencies.
 *
 * Root: [data-pod-carousel]; JSON items in <script data-pc-data>.
 * Emits `pcchange` { index }; listens for `pcfocus` { index } (from the tab pills).
 */
import { onFirstInteraction } from './fast-home'; // 2026-12-25: pre-build waits for the first interaction

interface PCItem { index: number; name: string; full: string; summary: string; price: string; credits: string; href: string; track: string; photo?: { src: string; srcset: string; alt: string } | null }

const PRESET = { tilt: -5, perspective: 2500, spread: 1, curve: 1, inward: false } as const;
const TILES = 4; // perf 2026-12-08: was 6 (user chose 4 slices per card)
const OVERLAP = 2.5;
const DRAG_THRESHOLD = 5;
const SPRING = 118;
const SETTLE_SPEED = 9;
const INTRO_LEN = 1500;
const MOMENTUM = 0.6;
const PARALLAX = 0.3;
const STRETCH = 0.5;
const DEPTH_FADE = 0.6;
const POP_Z = 34;      // px the front card steps toward the viewer
const POP_Y = 10;      // px it rises
const POP_SHARP = 24;  // higher = only the card very near the front pops
const TO_RAD = Math.PI / 180;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);
const rotX = (p: number[], deg: number): number[] => {
  const r = deg * TO_RAD, c = Math.cos(r), s = Math.sin(r);
  return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
};
const rotY = (p: number[], deg: number): number[] => {
  const r = deg * TO_RAD, c = Math.cos(r), s = Math.sin(r);
  return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
};

function init(root: HTMLElement) {
  const dataEl = root.querySelector<HTMLScriptElement>('[data-pc-data]');
  let items: PCItem[] = [];
  try { items = JSON.parse(dataEl?.textContent || '[]'); } catch { return; }
  const pods = items.length;
  if (pods < 3) return;
  // A dense ring (≈12 cards) gives the wide panoramic cylinder; small screens keep one set.
  const reps = (root.clientWidth || 820) >= 640 ? Math.max(1, Math.round(12 / pods)) : 1;
  const ringItems: PCItem[] = Array.from({ length: pods * reps }, (_, k) => items[k % pods]);
  const count = ringItems.length;
  const podOf = (cardIndex: number) => ((cardIndex % pods) + pods) % pods;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const baseW = Number(root.dataset.cardWidth) || 230;
  const hostW = root.clientWidth || 820;
  const cardW = Math.min(baseW, Math.max(160, hostW * 0.46));
  const aspect = Number(root.dataset.aspect) || 0.8;
  const gap = Number(root.dataset.gap) || 24;
  const speed = Number(root.dataset.speed) || 9;
  const cardH = cardW / aspect;
  const step = 360 / count;

  const pitch = (cardW + gap) * PRESET.spread;
  const chord = pitch / (2 * Math.sin(Math.PI / Math.max(count, 3)));
  const arc = (Math.max(count, 3) * pitch) / (2 * Math.PI);
  const radius = Math.max(chord + (arc - chord) * PRESET.curve, cardW * 0.6);

  const tiles = Array.from({ length: TILES }, (_, index) => {
    const length = cardW / TILES;
    const bend = radius / PRESET.curve;
    const start = index * length - (index > 0 ? OVERLAP / 2 : 0);
    const end = (index + 1) * length + (index < TILES - 1 ? OVERLAP / 2 : 0);
    const center = (start + end) / 2 - cardW / 2;
    const alpha = bend ? center / bend : 0;
    const shift = bend ? bend * Math.sin(alpha) : center;
    const sink = bend ? bend * (1 - Math.cos(alpha)) : 0;
    const depth = -sink;
    const turn = (alpha * 180) / Math.PI;
    return { index, start, end, size: end - start, move: `translate3d(${shift}px,0px,${depth}px) rotateY(${turn}deg)` };
  });

  // ---- Build the ring ----
  const view = root.querySelector<HTMLElement>('.pc-view')!;
  const stage = root.querySelector<HTMLElement>('.pc-stage')!;
  const camera = document.createElement('div'); camera.className = 'pc-camera';
  const ring = document.createElement('div'); ring.className = 'pc-ring';
  const glyphSources = Array.from(root.querySelectorAll<HTMLElement>('[data-pc-glyph] svg'));
  const cardEls: HTMLElement[] = [];
  const shadeEls: HTMLElement[][] = [];   // each card's shade layers, so depth fade touches only these
  const depthCache: string[] = [];

  const buildFace = (item: PCItem, i: number) => {
    const face = document.createElement('div');
    face.className = 'pc-face';
    face.style.width = cardW + 'px';
    face.style.height = cardH + 'px';
    const num = document.createElement('span'); num.className = 'pc-num'; num.textContent = String(podOf(i) + 1).padStart(2, '0');
    const glyph = document.createElement('span'); glyph.className = 'pc-glyph';
    const src = glyphSources[podOf(i)];
    if (src) glyph.append(src.cloneNode(true));
    const name = document.createElement('span'); name.className = 'pc-name'; name.textContent = item.name;
    const credits = document.createElement('span'); credits.className = 'pc-credits'; credits.textContent = item.credits;
    const price = document.createElement('span'); price.className = 'pc-price'; price.textContent = item.price;
    // Front-card reveal: the pod's one-line summary (existing catalogue copy).
    const summary = document.createElement('span'); summary.className = 'pc-summary'; summary.textContent = item.summary;
    const head = document.createElement('span'); head.className = 'pc-head'; head.append(num, glyph);
    const body = document.createElement('span'); body.className = 'pc-body'; body.append(name, summary);
    const foot = document.createElement('span'); foot.className = 'pc-foot'; foot.append(price, credits);
    if (item.photo) {
      // Full-bleed photo card (self-hosted Unsplash, see src/data/photos.ts) under a dark scrim so text stays readable.
      face.classList.add('has-photo');
      const img = document.createElement('img');
      // PageSpeed pass 2026-12-18: lazy so the photos load as the carousel nears the viewport, not during page load.
      img.loading = 'lazy';
      img.className = 'pc-photo'; img.src = item.photo.src; img.srcset = item.photo.srcset;
      img.sizes = '(max-width: 640px) 200px, 300px'; img.alt = item.photo.alt;
      img.width = 800; img.height = 1000; img.decoding = 'async'; img.draggable = false;
      const scrim = document.createElement('span'); scrim.className = 'pc-scrim';
      face.append(img, scrim);
    }
    face.append(head, body, foot);
    return face;
  };

  ringItems.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'pc-card';
    card.dataset.index = String(i);
    card.dataset.href = item.href;
    const face = buildFace(item, i);
    tiles.forEach((t) => {
      const tile = document.createElement('div');
      tile.className = 'pc-tile';
      tile.style.left = -t.size / 2 + 'px';
      tile.style.top = -cardH / 2 + 'px';
      tile.style.width = t.size + 'px';
      tile.style.height = cardH + 'px';
      tile.style.transform = t.move;
      const frame = document.createElement('div');
      frame.className = 'pc-frame';
      frame.style.height = cardH + 'px';
      const r = 'var(--pc-radius)';
      const first = t.index === 0, last = t.index === TILES - 1;
      frame.style.borderRadius = `${first ? r : 0} ${last ? r : 0} ${last ? r : 0} ${first ? r : 0}`;
      const slice = document.createElement('div');
      slice.className = 'pc-slice';
      slice.style.left = -t.start + 'px';
      slice.style.top = '0';
      slice.style.width = cardW + 'px';
      slice.style.height = cardH + 'px';
      slice.appendChild(face.cloneNode(true));
      const shade = document.createElement('div'); shade.className = 'pc-shade';
      frame.append(slice, shade);
      const back = document.createElement('div');
      back.className = 'pc-back';
      back.style.height = cardH + 'px';
      // Seen from behind the slice order is mirrored: the first tile's outer edge is on its right.
      back.style.borderRadius = `${last ? r : 0} ${first ? r : 0} ${first ? r : 0} ${last ? r : 0}`;
      if (first) back.style.borderRightWidth = '1px';
      if (last) back.style.borderLeftWidth = '1px';
      const backShade = document.createElement('div'); backShade.className = 'pc-shade';
      back.append(backShade);
      tile.append(frame, back);
      card.append(tile);
    });
    ring.append(card);
    cardEls.push(card);
    shadeEls.push(Array.from(card.querySelectorAll<HTMLElement>('.pc-shade')));
  });
  camera.append(ring);
  stage.append(camera);

  // ---- State ----
  const state = {
    angle: 0, velocity: 0, target: null as number | null, dir: -1,
    press: null as null | { id: number; x: number; y: number; angle: number; moved: boolean; origin: number; samples: { time: number; angle: number }[] },
    drag: false, hover: false, pointer: { inside: false, x: 0, y: 0 },
    yaw: 0, pitch: 0, introStart: 0, introDone: reduced,
    holdUntil: 0, fit: 1, shift: 0, drop: 0, last: 0, suppressClick: false,
  };
  let lastEmitted = -1;
  let visible = true;
  let raf = 0;

  const captionIdx = root.querySelector<HTMLElement>('[data-pc-caption-index]');
  const captionName = root.querySelector<HTMLElement>('[data-pc-caption-name]');
  const captionActive = root.querySelector<HTMLElement>('[data-pc-caption-active]');
  const captionPrice = root.querySelector<HTMLElement>('[data-pc-caption-price]');
  const caption = root.querySelector<HTMLElement>('.pc-caption');
  const openLink = root.querySelector<HTMLAnchorElement>('[data-pc-open]');
  const openName = root.querySelector<HTMLElement>('[data-pc-open-name]');
  const restart = (el: Element | null, cls: string) => {
    if (!el || reduced) return;
    // Perf (2026-12-08): replay the one-shot animation on the next frame instead of forcing a
    // synchronous whole-page reflow (offsetWidth), which cost ~170 ms per swap on the home page.
    el.classList.remove(cls);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add(cls)));
  };
  const live = root.querySelector<HTMLElement>('[data-pc-live]');

  const emit = (index: number) => {
    const pod = podOf(index);
    const item = items[pod];
    if (!item) return;
    if (captionIdx) captionIdx.textContent = String(pod + 1).padStart(2, '0');
    if (captionName) captionName.textContent = item.name;
    if (captionActive) captionActive.textContent = String(pod + 1).padStart(2, '0');
    if (captionPrice) captionPrice.textContent = [item.credits, item.price].filter(Boolean).join(' · ');
    if (openLink) openLink.href = item.href;
    if (openName) openName.textContent = item.full;
    root.style.setProperty('--pc-progress', String((pod + 1) / pods));
    restart(caption, 'is-swap');
    restart(root, 'is-pulse');
    if (live) live.textContent = `${item.name}, ${pod + 1} of ${pods}`;
    cardEls.forEach((c, k) => c.classList.toggle('is-front', k === index));
    root.dispatchEvent(new CustomEvent('pcchange', { detail: { index: pod }, bubbles: true }));
  };

  const nearest = (a: number) => Math.round(a / step) * step;

  const measure = () => {
    const rect = (view.getBoundingClientRect().width ? view : root).getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const width = rect.width * 0.94;
    const height = rect.height * 0.9;
    const P = PRESET.perspective;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const corners = [[-cardW / 2, -cardH / 2], [cardW / 2, -cardH / 2], [-cardW / 2, cardH / 2], [cardW / 2, cardH / 2]];
    for (let a = -180; a <= 180; a += 180 / 24) {
      for (const [cx, cy] of corners) {
        let p = rotX(rotY([cx, cy, radius], a), PRESET.tilt);
        p = [p[0], p[1], p[2] - radius];
        if (p[2] >= P * 0.95) continue;
        const k = P / (P - p[2]);
        minX = Math.min(minX, p[0] * k); maxX = Math.max(maxX, p[0] * k);
        minY = Math.min(minY, p[1] * k); maxY = Math.max(maxY, p[1] * k);
      }
    }
    const spanX = Math.max(maxX - minX, 1);
    const spanY = Math.max(maxY - minY, 1);
    state.fit = Math.min(1, width / spanX, height / spanY);
    state.shift = -((minY + maxY) / 2) * state.fit;
    state.drop = (rect.height / state.fit) * 0.55 + cardH;
    stage.style.perspective = P + 'px';
    stage.style.transform = `translate3d(0,${state.shift}px,0) scale(${state.fit})`;
    // Spotlight sits just under the front card's bottom edge.
    const viewTop = view.offsetTop || 0;
    const viewH = view.clientHeight || rect.height;
    root.style.setProperty('--pc-spot-y', `${viewTop + viewH / 2 + state.shift + (cardH / 2 - POP_Y) * state.fit + 6}px`);
    root.style.setProperty('--pc-spot-w', `${cardW * state.fit}px`);
    // Halo behind the front card (centre of the raised card).
    root.style.setProperty('--pc-halo-y', `${viewTop + viewH / 2 + state.shift - POP_Y * state.fit}px`);
    root.style.setProperty('--pc-halo-h', `${cardH * state.fit}px`);
  };

  const advance = (dt: number, now: number): boolean => {
    let busy = false;
    if (!state.introDone) {
      if (!state.introStart) state.introStart = now;
      if (now - state.introStart >= INTRO_LEN) state.introDone = true; else busy = true;
    }
    const paused = state.drag || state.hover || now < state.holdUntil;
    const cruise = !reduced && state.introDone && !paused ? speed * state.dir : 0;

    if (state.drag) {
      busy = true;
    } else if (state.target !== null) {
      let rem = dt;
      const damp = 2 * Math.sqrt(SPRING);
      while (rem > 0) {
        const h = Math.min(rem, 1 / 240);
        const acc = SPRING * (state.target - state.angle) - damp * state.velocity;
        state.velocity += acc * h;
        state.angle += state.velocity * h;
        rem -= h;
      }
      if (Math.abs(state.target - state.angle) < 0.004 && Math.abs(state.velocity) < 0.03) {
        state.angle = state.target; state.velocity = 0; state.target = null;
      }
      busy = true;
    } else {
      const tau = 0.18 + MOMENTUM * 1.5;
      state.velocity += (cruise - state.velocity) * (1 - Math.exp(-dt / tau));
      state.angle += state.velocity * dt;
      if (cruise === 0 && Math.abs(state.velocity) < SETTLE_SPEED) state.target = nearest(state.angle);
      busy = busy || cruise !== 0 || Math.abs(state.velocity) > 0.01 || state.target !== null;
    }

    const ease = 1 - Math.exp(-dt / 0.35);
    const aimYaw = state.pointer.inside && !reduced ? state.pointer.x * PARALLAX * 9 : 0;
    const aimPitch = state.pointer.inside && !reduced ? -state.pointer.y * PARALLAX * 6 : 0;
    state.yaw += (aimYaw - state.yaw) * ease;
    state.pitch += (aimPitch - state.pitch) * ease;
    if (Math.abs(aimYaw - state.yaw) > 0.01 || Math.abs(aimPitch - state.pitch) > 0.01) busy = true;
    return busy;
  };

  const render = (now: number) => {
    const introElapsed = !state.introDone ? now - state.introStart : 0;
    const swell = 1 + (reduced ? 0 : STRETCH) * 0.12 * Math.min(1, Math.abs(state.velocity) / 420);
    const R = radius * swell;
    camera.style.transform = `translate3d(0,0,${-R}px) rotateX(${PRESET.tilt + state.pitch}deg) rotateY(${state.yaw}deg)`;
    ring.style.transform = `rotateY(${state.angle}deg)`;

    for (let i = 0; i < count; i++) {
      const base = i * step;
      let lift = 0;
      if (!state.introDone && !reduced) {
        const reach = Math.abs(wrap(base + state.angle));
        const delay = (reach / 180) * 480;
        const p = easeOutQuint(clamp((introElapsed - delay) / 900, 0, 1));
        lift = (1 - p) * state.drop;
      }
      const card = cardEls[i];
      const world = wrap(base + state.angle);
      const facing = Math.cos(world * TO_RAD);
      // Highlight: the card nearest the front steps forward and rises, easing in as it arrives.
      const pop = reduced ? 0 : Math.pow(Math.max(0, facing), POP_SHARP);
      card.style.transform = `rotateY(${base}deg) translateZ(${R + pop * POP_Z}px) translateY(${lift - pop * POP_Y}px)`;
      // Depth fade: write opacity straight onto the shade layers, and only when it changes.
      // (Setting a CSS variable on the card restyled its whole subtree every frame.)
      const fade = (DEPTH_FADE * Math.pow((1 - facing) / 2, 1.25)).toFixed(2);
      if (depthCache[i] !== fade) {
        depthCache[i] = fade;
        for (const s of shadeEls[i]) s.style.opacity = fade;
      }
    }

    const active = ((Math.round(-state.angle / step) % count) + count) % count || 0;
    if (active !== lastEmitted && state.target === null) {
      lastEmitted = active;
      emit(active);
    }
  };

  const frame = (now: number) => {
    raf = 0;
    const dt = state.last ? Math.min((now - state.last) / 1000, 0.05) : 1 / 60;
    state.last = now;
    const busy = advance(dt, now);
    render(now);
    if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
    else state.last = 0;
  };
  const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };

  // Turn to a pod (whichever of its copies is nearest).
  const focusPod = (pod: number) => {
    let best = pod, bestDist = Infinity;
    for (let m = 0; m < reps; m++) {
      const c = pod + pods * m;
      const d = Math.abs(wrap(state.angle + c * step));
      if (d < bestDist) { bestDist = d; best = c; }
    }
    focusIndex(best);
  };
  const focusIndex = (i: number) => {
    const target = -i * step;
    state.target = target + 360 * Math.round((state.angle - target) / 360);
    state.holdUntil = performance.now() + 2800;
    wake();
  };
  const stepBy = (delta: number) => {
    const base = state.target ?? Math.round(state.angle / step) * step;
    state.target = base - delta * step;
    state.holdUntil = performance.now() + 2800;
    wake();
  };

  // ---- Pointer / drag ----
  const updatePointer = (e: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    state.pointer.x = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    state.pointer.y = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
  };

  root.addEventListener('pointerdown', (e) => {
    state.suppressClick = false;
    if (e.button !== 0) return;
    state.press = { id: e.pointerId, x: e.clientX, y: e.clientY, angle: state.angle, moved: false, origin: 0, samples: [{ time: performance.now(), angle: state.angle }] };
  });

  root.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { state.pointer.inside = true; updatePointer(e); wake(); }
    const press = state.press;
    if (!press || press.id !== e.pointerId) return;
    const delta = e.clientX - press.x;
    if (!press.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      press.moved = true;
      press.origin = delta;
      state.drag = true;
      state.target = null;
      state.velocity = 0;
      state.suppressClick = true;
      try { root.setPointerCapture(e.pointerId); } catch {}
    }
    const perPixel = 180 / (Math.PI * radius * state.fit);
    state.angle = press.angle + (delta - press.origin) * perPixel;
    const now = performance.now();
    press.samples.push({ time: now, angle: state.angle });
    while (press.samples.length > 2 && now - press.samples[0].time > 110) press.samples.shift();
    wake();
  });

  const release = (e: PointerEvent) => {
    const press = state.press;
    if (!press || press.id !== e.pointerId) return;
    state.press = null;
    if (!press.moved) return;
    state.drag = false;
    const first = press.samples[0];
    const last = press.samples[press.samples.length - 1];
    const span = (last.time - first.time) / 1000;
    const velocity = span > 0.008 ? clamp((last.angle - first.angle) / span, -1400, 1400) : 0;
    state.velocity = velocity;
    if (Math.abs(velocity) > 60) state.dir = Math.sign(velocity);
    const tau = 0.18 + MOMENTUM * 1.5;
    state.target = Math.round((state.angle + velocity * tau * 0.55) / step) * step;
    setTimeout(() => { state.suppressClick = false; }, 350);
    wake();
  };
  root.addEventListener('pointerup', release);
  root.addEventListener('pointercancel', release);

  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { state.hover = true; wake(); } });
  root.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') { state.hover = false; state.pointer.inside = false; wake(); }
  });

  root.addEventListener('click', (e) => {
    if (state.suppressClick) { state.suppressClick = false; return; }
    const target = (e.target as HTMLElement).closest<HTMLElement>('.pc-card');
    if (!target) return;
    const index = Number(target.dataset.index);
    if (index === lastEmitted) { location.href = items[podOf(index)].href; }
    else focusIndex(index);
  });

  root.querySelector('[data-pc-prev]')?.addEventListener('click', () => stepBy(-1));
  root.querySelector('[data-pc-next]')?.addEventListener('click', () => stepBy(1));

  root.addEventListener('keydown', (e) => {
    if (e.target !== root) return;  // let the prev/next buttons handle their own keys
    const rtl = document.documentElement.dir === 'rtl';
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === next) { e.preventDefault(); stepBy(1); }
    else if (e.key === prev) { e.preventDefault(); stepBy(-1); }
    else if (e.key === 'Home') { e.preventDefault(); focusPod(0); }
    else if (e.key === 'End') { e.preventDefault(); focusPod(pods - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (lastEmitted >= 0) location.href = items[podOf(lastEmitted)].href; }
  });

  root.addEventListener('pcfocus', (e) => {
    const i = (e as CustomEvent).detail?.index;
    if (typeof i === 'number') focusPod(i);
  });

  // Horizontal trackpad/wheel spins the ring, as in the original.
  root.addEventListener('wheel', (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (!delta) return;
    e.preventDefault();
    const perPixel = 180 / (Math.PI * radius * state.fit);
    state.target = null;
    state.angle -= delta * perPixel;
    state.velocity = -delta * perPixel * 30;
    state.holdUntil = performance.now() + 1600;
    clearTimeout((state as unknown as { wheelTimer?: number }).wheelTimer);
    (state as unknown as { wheelTimer?: number }).wheelTimer = window.setTimeout(() => { state.target = nearest(state.angle + state.velocity * 0.12); wake(); }, 140);
    wake();
  }, { passive: false });

  // Pause drift while the whole pod section (panel included) is hovered/focused.
  const pauseEl = root.closest<HTMLElement>('.ctabs') || root;
  pauseEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { state.hover = true; wake(); } });
  pauseEl.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { state.hover = false; wake(); } });
  pauseEl.addEventListener('focusin', () => { state.hover = true; wake(); });
  pauseEl.addEventListener('focusout', () => { state.hover = false; wake(); });

  const ro = new ResizeObserver(() => { measure(); wake(); });
  ro.observe(root);
  let seen = false;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    // The ring may be pre-built off-screen; play the rise intro the first time it's actually seen.
    if (visible && !seen) { seen = true; if (!reduced) { state.introDone = false; state.introStart = 0; } }
    if (visible) wake(); else { cancelAnimationFrame(raf); raf = 0; state.last = 0; }
  }, { threshold: 0.1 });
  io.observe(root);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  // ---- Boot ----
  root.classList.add('is-live');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-roledescription', 'carousel');
  root.setAttribute('aria-label', 'Capability pods');
  root.setAttribute('tabindex', '0');
  measure();
  render(performance.now());
  requestAnimationFrame(() => { root.dataset.ready = ''; });
  wake();
}

// Build each carousel only as it nears the viewport, so its ~70 card slices don't slow the
// page load. The static fallback list shows until then (and without JS).
// Perf (2026-12-08): building the ring (~2,000 nodes) cost ~1 s of main thread, and doing it on
// approach meant it landed mid-scroll. Now it is pre-built while the page is idle AND the user
// isn't scrolling (shortly after load); approaching it still builds it as a fallback.
document.querySelectorAll<HTMLElement>('[data-pod-carousel]').forEach((root) => {
  if (!('IntersectionObserver' in window)) { init(root); return; }
  let built = false;
  const build = () => { if (built) return; built = true; io.disconnect(); init(root); };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) build(); }, { rootMargin: '1200px 0px' });
  io.observe(root);

  let lastScroll = 0;
  addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });
  const idle = (cb: () => void) =>
    'requestIdleCallback' in window ? (window as any).requestIdleCallback(cb, { timeout: 2000 }) : setTimeout(cb, 200);
  const tryPrebuild = () => {
    if (built) return;
    if (performance.now() - lastScroll < 500) { setTimeout(tryPrebuild, 300); return; }
    idle(build);
  };
  const afterLoad = () => onFirstInteraction(() => setTimeout(tryPrebuild, 300)); // after the hero's load animation
  if (document.readyState === 'complete') afterLoad(); else addEventListener('load', afterLoad, { once: true });
});

export {};
