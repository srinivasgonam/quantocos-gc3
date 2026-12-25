/**
 * Site-wide motion layer (2026-12-05). Adds to the existing animations, never
 * replaces them: reveal.ts, story.ts, gates.ts, pod-carousel.ts, MagicBento,
 * EarthHero and .btn-glow keep their own behaviour and hooks.
 *
 *  1. Scroll progress hairline (gold, top of the viewport)
 *  2. Section titles rise in word by word (masked)
 *  3. Frames open out and their gold top line draws in when they enter
 *  4. Cards / rows / steps / plans stagger in
 *  5. Pointer spotlight on frames (category pages) and cards (all pages)
 *  6. Magnetic primary buttons
 *  7. Numbers count up when they enter
 *  8. Photos wipe in (CSS on the figure only; image files, src and alt untouched)
 *  9. Decorative marks drift slowly with scroll (parallax)
 *
 * Everything is skipped under prefers-reduced-motion, and content is fully
 * visible without JS (all hidden states are gated by html.motion).
 */
const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!reduce && 'IntersectionObserver' in window) {
  root.classList.add('motion');

  const once = (els: Element[], cls: string, opts: IntersectionObserverInit = {}) => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06, ...opts });
    els.forEach((el) => io.observe(el));
  };

  /* 1. Scroll progress ---------------------------------------------------- */
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  const marks = Array.from(document.querySelectorAll<HTMLElement>('.sec .sec-mark, .sec .hero-mark'));
  // Perf: page height cached (re-measured on resize / content changes), not read per frame.
  // Fast-load pass 2026-12-25: first read comes from the ResizeObserver (after layout), not a forced layout here.
  let scrollMax = 'ResizeObserver' in window ? 0 : root.scrollHeight - window.innerHeight;
  const remeasure = () => { scrollMax = root.scrollHeight - window.innerHeight; };
  if ('ResizeObserver' in window) new ResizeObserver(() => { remeasure(); onScroll(); }).observe(document.body);
  window.addEventListener('resize', remeasure, { passive: true });
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      // Perf (2026-12-08): all layout reads first, then all writes — the old read/write
      // interleave forced a fresh layout per mark on every scroll frame. Same motion.
      const max = scrollMax;
      const vh = window.innerHeight;
      const rects = marks.map((m) => m.getBoundingClientRect());
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      /* 9. Parallax on decorative marks (aria-hidden artwork only). */
      marks.forEach((m, i) => {
        const r = rects[i];
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1 around centre
        m.style.translate = `0 ${(p * -34).toFixed(1)}px`;
      });
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* 2. Word-by-word titles ------------------------------------------------ */
  // Skips the home hero title, which has its own staged entrance.
  const titles = Array.from(document.querySelectorAll<HTMLElement>('.sec .title, .sec .v-hero h1'))
    .filter((h) => !h.closest('.hero--earth') && !h.querySelector('[data-hv-reveal]') && (!h.closest('astro-island') || !!h.closest('astro-slot'))); // React islands (21st.dev) animate their own titles
  titles.forEach((h) => {
    let i = 0;
    const walk = (node: Node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent ?? '';
          if (!text.trim()) return;
          const frag = document.createDocumentFragment();
          text.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.className = 'w__i';
            inner.style.setProperty('--wi', String(i++));
            inner.textContent = part;
            w.appendChild(inner);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && !(child as Element).matches('br, svg, img')) {
          walk(child);
        }
      });
    };
    walk(h);
    h.classList.add('wsplit');
  });
  once(titles, 'wsplit-in', { rootMargin: '0px 0px -6% 0px' });

  /* 3. Frames open out ---------------------------------------------------- */
  // Not the first section of a page (it is on screen at load) and not the home hero.
  const frames = Array.from(document.querySelectorAll<HTMLElement>('main .sec .frame'));
  const first = document.querySelector('main .sec .frame');
  frames.forEach((f) => { if (f === first) f.classList.add('framed-in'); else f.classList.add('frame-anim'); });
  once(frames.filter((f) => f !== first), 'framed-in', { threshold: 0, rootMargin: '0px 0px -4% 0px' });

  /* 4. Staggered children ------------------------------------------------- */
  const groups = Array.from(document.querySelectorAll<HTMLElement>(
    '.sec .body:is(.v-cards, .v-rows, .v-steps, .v-price), .sec .v-cta ul, .sec .stats',
  ));
  groups.forEach((g) => {
    g.classList.add('stagger');
    Array.from(g.children).forEach((c, idx) => (c as HTMLElement).style.setProperty('--si', String(Math.min(idx, 11))));
  });
  once(groups, 'stagger-in');

  /* 8. Photo wipes ------------------------------------------------------- */
  const photos = Array.from(document.querySelectorAll<HTMLElement>('.sec :is(.hero-photo, .photo-panel, .hero-panel, .scene-photo)'));
  photos.forEach((p) => p.classList.add('wipe'));
  // A fully clipped element never reports as intersecting, so watch the
  // photo's container (same box, not clipped) and reveal the photo from it.
  const wipeIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      wipeIO.unobserve(e.target);
      photos.filter((p) => p.parentElement === e.target).forEach((p) => p.classList.add('wipe-in'));
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  new Set(photos.map((p) => p.parentElement!)).forEach((parent) => wipeIO.observe(parent));

  /* 7. Count-up numbers --------------------------------------------------- */
  const nums = Array.from(document.querySelectorAll<HTMLElement>('.sec .stats b, .sec .stat b'))
    .filter((b) => b.children.length === 0 && !b.closest('.hero--earth'));
  const NUM = /^([^\d]*?)(\d{1,3}(?:,\d{3})*|\d+)(\.\d+)?([^\d]*)$/;
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const el = e.target as HTMLElement;
      const original = el.textContent ?? '';
      const m = original.trim().match(NUM);
      if (!m) return;
      const target = Number(m[2].replace(/,/g, ''));
      if (!Number.isFinite(target) || target < 2) return;
      const grouped = m[2].includes(',');
      const dur = 1300;
      const t0 = performance.now();
      el.style.minWidth = `${el.offsetWidth}px`;
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        const v = Math.round(target * eased);
        el.textContent = k < 1 ? `${m[1]}${grouped ? v.toLocaleString('en-US') : v}${m[3] ?? ''}${m[4]}` : original;
        if (k < 1) requestAnimationFrame(step); else el.style.minWidth = '';
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  nums.forEach((n) => countIO.observe(n));

  /* c. Highlighter: wrap each takeaway's contents in one inline span. */
  document.querySelectorAll<HTMLElement>('.sec .take').forEach((t) => {
    if (t.querySelector('.mark')) return;
    const m = document.createElement('span');
    m.className = 'mark';
    while (t.firstChild) m.appendChild(t.firstChild);
    t.appendChild(m);
  });

  /* b. Pause the hero aurora while its frame is off screen. */
  const heroFrames = Array.from(document.querySelectorAll<HTMLElement>('.phero .frame'));
  const auroraIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting));
  });
  heroFrames.forEach((f) => auroraIO.observe(f));

  /* f. Decoding eyebrows (capabilities, model): letters resolve left to right. */
  const cat = root.getAttribute('data-category');
  if ((cat === 'capabilities' || cat === 'model') && !root.lang.startsWith('ar')) {
    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/+';
    const eyebrows = Array.from(document.querySelectorAll<HTMLElement>('.sec .eyebrow')).filter((e) => e.children.length === 0);
    const decodeIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        decodeIO.unobserve(e.target);
        const el = e.target as HTMLElement;
        const final = el.textContent ?? '';
        el.style.minWidth = `${el.offsetWidth}px`;
        el.setAttribute('aria-label', final);
        const t0 = performance.now();
        const dur = 700;
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / dur);
          const fixed = Math.floor(final.length * k);
          el.textContent = final.slice(0, fixed) + final.slice(fixed).replace(/[^\s·]/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
          if (k < 1) requestAnimationFrame(tick);
          else { el.textContent = final; el.style.minWidth = ''; el.removeAttribute('aria-label'); }
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.9 });
    eyebrows.forEach((e) => decodeIO.observe(e));
  }

  if (finePointer) {
    /* 5. Spotlights -------------------------------------------------------- */
    const spot = (el: HTMLElement, x: string, y: string) => (ev: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty(x, `${ev.clientX - r.left}px`);
      el.style.setProperty(y, `${ev.clientY - r.top}px`);
    };
    if (root.hasAttribute('data-category')) {
      frames.forEach((f) => {
        f.addEventListener('pointermove', spot(f, '--mx', '--my'), { passive: true });
        f.addEventListener('pointerleave', () => { f.style.removeProperty('--mx'); f.style.removeProperty('--my'); });
      });
    }
    document.querySelectorAll<HTMLElement>('.sec .v-cards > .card, .sec .v-cards > li > .card, .sec .v-steps > .step').forEach((c) => {
      c.addEventListener('pointermove', spot(c, '--cx', '--cy'), { passive: true });
      c.addEventListener('pointerleave', () => { c.style.removeProperty('--cx'); c.style.removeProperty('--cy'); });
    });

    /* g. 3D tilt on pod cards (capabilities). */
    if (cat === 'capabilities') {
      document.querySelectorAll<HTMLElement>('.sec .v-cards > li > .card').forEach((c) => {
        c.addEventListener('pointermove', (ev) => {
          const r = c.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          c.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
          c.style.setProperty('--rx', `${(y * -6).toFixed(2)}deg`);
        }, { passive: true });
        c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
      });
    }

    /* 6. Magnetic buttons (uses the `translate` property, so the existing
          transform-based hover lift of .btn-glow is untouched). */
    document.querySelectorAll<HTMLElement>('.sec .btn, .header-cta').forEach((b) => {
      b.classList.add('magnetic');
      b.addEventListener('pointermove', (ev) => {
        const r = b.getBoundingClientRect();
        const dx = (ev.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (ev.clientY - (r.top + r.height / 2)) / r.height;
        b.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
      }, { passive: true });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }
}

export {};
