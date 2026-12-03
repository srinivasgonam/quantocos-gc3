/**
 * Progressive reveal + scene state. Content is fully visible without JS (the
 * `.js` class gates the hidden state) and under prefers-reduced-motion.
 * [data-reveal] → .is-in once; [data-scene] → .is-in when ≥ 38.2 % visible.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveal = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));

if (reduce || !('IntersectionObserver' in window)) {
  reveal.forEach((el) => el.classList.add('is-in'));
  scenes.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveal.forEach((el) => io.observe(el));

  const so = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); so.unobserve(e.target); } });
  }, { threshold: 0.382 });
  scenes.forEach((el) => so.observe(el));
}

export {};
