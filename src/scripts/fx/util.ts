/** Shared helpers for the category effects. */
const mq = (q: string) => window.matchMedia(q).matches;

export const env = {
  reduced: mq('(prefers-reduced-motion: reduce)'),
  finePointer: mq('(hover: hover) and (pointer: fine)'),
  /** Rough low-power check: few cores or little memory → lighter or static version. */
  lowPower: (navigator.hardwareConcurrency || 8) <= 4 || ((navigator as any).deviceMemory ?? 8) <= 4,
  dpr: Math.min(window.devicePixelRatio || 1, 1.5),
};

/** The page hero frame (PageHero.astro → .sec.phero .frame). */
export const heroFrame = () => document.querySelector<HTMLElement>('main .sec.phero .frame');

/**
 * Add a decorative layer inside a frame, above the frame's background but below all
 * its content: the frame becomes a stacking context and the layer sits at z-index -1.
 */
export function addLayer(frame: HTMLElement, cls: string, tag: 'div' | 'canvas' = 'div') {
  frame.classList.add('fx-host');
  const el = document.createElement(tag);
  el.className = `fx-layer ${cls}`;
  el.setAttribute('aria-hidden', 'true');
  frame.prepend(el);
  return el as HTMLElement;
}

/** Run cb(visible) as the element enters / leaves the viewport. */
export function onVisible(el: Element, cb: (v: boolean) => void, rootMargin = '80px') {
  const io = new IntersectionObserver((es) => es.forEach((e) => cb(e.isIntersecting)), { rootMargin });
  io.observe(el);
  return io;
}

/** Read an rgb triplet ("201 163 91") from a CSS custom property. */
export function accentRGB(): [number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--t-accent-rgb').trim();
  const p = raw.split(/[\s,]+/).map(Number);
  return p.length >= 3 && p.every((n) => !Number.isNaN(n)) ? [p[0], p[1], p[2]] : [201, 163, 91];
}
