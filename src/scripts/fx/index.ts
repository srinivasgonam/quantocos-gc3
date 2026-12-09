/**
 * Category effects (2026-12-09): one interactive effect per page category.
 * Each effect is its own module and only loads on its own category's pages.
 * Home, book, legal and 404 have no category and get none.
 *
 *   capabilities → Photo Trail    (hero: the page's own photos follow the cursor)
 *   solutions    → Follow Text    (headline letters lean toward the cursor)
 *   industries   → Sunset Scroll  (hero sky goes day → sunset → night with scroll)
 *   model        → Pour Scroll    (liquid rises through the first content section)
 *   pricing      → Pond Ripple    (soft water rings spread from the cursor)
 *   resources    → Book Flip      (sections turn in like book pages as they scroll in)
 *   company      → Glass Shatter  (internal links shatter the view into falling glass)
 *
 * Built but not assigned (kept for swapping back): liquid-glass.ts, flashlight.ts, silk.ts.
 *
 * Every effect respects prefers-reduced-motion, has a static fallback and never
 * changes text, images, layout or the existing motion.ts animations.
 * Revert: remove the fx import in Base.astro + delete src/scripts/fx and src/styles/fx.css.
 */
import { env } from './util';

const loaders: Record<string, () => Promise<{ default: () => void }>> = {
  capabilities: () => import('./photo-trail'),
  solutions: () => import('./follow-text'),
  industries: () => import('./sunset-scroll'),
  model: () => import('./pour-scroll'),
  pricing: () => import('./pond-ripple'),
  resources: () => import('./book-flip'),
  company: () => import('./glass-shatter'),
};

const cat = document.documentElement.getAttribute('data-category') ?? '';
const load = loaders[cat];
if (load && document.body.dataset.page !== 'home') {
  document.documentElement.classList.add('fx', `fx--${cat}`);
  const start = () => load().then((m) => m.default()).catch(() => { /* effect is decorative: fail silently */ });
  // Let the page's own entrance motion get going first.
  if (env.reduced) start();
  else ('requestIdleCallback' in window ? (window as any).requestIdleCallback(start, { timeout: 900 }) : setTimeout(start, 300));
}
