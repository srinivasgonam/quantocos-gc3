/**
 * Resources → Book Flip: the page's sections become the pages of a book. While you scroll,
 * the book stays in place and each page turns over sideways (right to left, hinged on the
 * spine at its left edge, like a paper book) to reveal the next page underneath.
 *
 * - A page taller than the screen first scrolls through normally, then turns.
 * - Scroll up and the page turns back. It's normal page scrolling (nothing captures the wheel),
 *   so keyboard, scrollbar, touchpad and browser back/forward all work.
 * - In-page #links (e.g. "Jump to the glossary") jump to the right page.
 * - Pages not on screen are inert (not focusable) until they come up.
 * - Phones, narrow windows, low-power devices and reduced motion keep plain vertical scroll.
 * RTL: the spine is on the right and pages turn left to right.
 */
import { env } from './util';

export default function bookFlip() {
  if (env.reduced || env.lowPower || innerWidth < 900) return;
  const pages = Array.from(document.querySelectorAll<HTMLElement>('main > .sec:not(.phero)'));
  if (pages.length < 2) return;
  const rtl = document.documentElement.dir === 'rtl';
  const header = document.querySelector<HTMLElement>('.site-header');

  // ---- build the book: wrapper (gives the scroll length) > sticky stage > pages
  const book = document.createElement('div');
  book.className = 'fx-book';
  const stage = document.createElement('div');
  stage.className = 'fx-book__stage';
  book.appendChild(stage);
  pages[0].before(book);
  pages.forEach((p, i) => { p.classList.add('fx-book__page'); p.style.zIndex = String(pages.length - i); stage.appendChild(p); });
  document.documentElement.classList.add('fx-book-on');

  type Seg = { start: number; read: number; flip: number; h: number };
  let segs: Seg[] = [], viewH = 0, bookTop = 0, headerH = 0;

  const layout = () => {
    headerH = header ? header.getBoundingClientRect().height : 0;
    viewH = innerHeight - headerH;
    stage.style.top = `${headerH}px`;
    stage.style.height = `${viewH}px`;
    const flip = Math.round(viewH * 0.9);
    let acc = 0;
    segs = pages.map((p, i) => {
      const h = p.offsetHeight;
      const read = Math.max(0, h - viewH);
      const s = { start: acc, read, flip: i < pages.length - 1 ? flip : 0, h };
      acc += read + s.flip;
      return s;
    });
    book.style.height = `${acc + viewH}px`;
    bookTop = book.getBoundingClientRect().top + scrollY - headerH;
  };

  let lastCur = -1;
  const render = () => {
    const y = Math.max(0, scrollY - bookTop);
    // which page is current, and how far through its read / turn
    let cur = segs.length - 1;
    for (let i = 0; i < segs.length; i++) { if (y < segs[i].start + segs[i].read + segs[i].flip) { cur = i; break; } }
    const s = segs[cur];
    const local = Math.min(y - s.start, s.read + s.flip);
    const readOff = Math.min(local, s.read);
    const f = s.flip ? Math.max(0, (local - s.read) / s.flip) : 0;   // 0 → 1 page turn

    pages.forEach((p, i) => {
      const show = i === cur || (i === cur + 1 && f > 0) || (i === cur + 1 && s.read === local && s.flip > 0);
      p.classList.toggle('is-hidden', !show);
      p.inert = !(i === cur || (i === cur + 1 && f > 0.5));
      if (i === cur) {
        const angle = (rtl ? 180 : -180) * f;
        p.style.transformOrigin = `${rtl ? '100%' : '0%'} ${Math.round(readOff + viewH / 2)}px`;
        p.style.transform = `translateY(${-readOff}px)` + (f > 0 ? ` perspective(3200px) rotateY(${angle.toFixed(2)}deg)` : '');
        p.style.setProperty('--shade', (f < 0.5 ? f * 0.7 : 0.9).toFixed(3));   // past 90° we see the back of the paper
        p.style.setProperty('--under', '0');
        p.classList.toggle('is-turning', f > 0);
      } else if (i === cur + 1) {
        p.style.transformOrigin = '';
        p.style.transform = 'translateY(0)';
        p.style.setProperty('--shade', '0');
        p.style.setProperty('--under', (0.6 * (1 - f)).toFixed(3));   // shadow cast by the turning page
        p.classList.remove('is-turning');
      } else if (p.style.transform) {
        p.style.transform = ''; p.classList.remove('is-turning');
      }
    });
    if (cur !== lastCur) { lastCur = cur; stage.dataset.page = String(cur + 1); }
  };

  let raf = 0;
  const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };
  const relayout = () => { layout(); render(); };
  relayout();
  addEventListener('scroll', req, { passive: true });
  let rt = 0;
  const debounced = () => { clearTimeout(rt); rt = window.setTimeout(relayout, 120); };
  addEventListener('resize', debounced);
  const ro = new ResizeObserver(debounced);           // accordions, late images, fonts
  pages.forEach((p) => ro.observe(p));

  // ---- in-page #links land on the right page
  const scrollToTarget = (el: Element) => {
    const page = pages.find((p) => p === el || p.contains(el));
    if (!page) return false;
    const i = pages.indexOf(page);
    const prevTransform = page.style.transform;
    page.style.transform = 'none';
    const within = (el as HTMLElement).getBoundingClientRect().top - page.getBoundingClientRect().top;
    page.style.transform = prevTransform;
    const off = Math.min(segs[i].read, Math.max(0, within - 24));
    scrollTo({ top: bookTop + segs[i].start + off + 1, behavior: 'smooth' });
    return true;
  };
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.pathname !== location.pathname) return;
    const id = decodeURIComponent(a.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el && scrollToTarget(el)) { e.preventDefault(); history.pushState(null, '', `#${id}`); }
  });
  if (location.hash) { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) setTimeout(() => scrollToTarget(el), 300); }
}
