/**
 * Home story photo: keeps its height equal to the comparison table beside it (desktop) and
 * fades/settles it in when it scrolls into view. Off under reduced motion (it just shows).
 */
const fig = document.querySelector<HTMLElement>('[data-story-photo]');
const table = document.querySelector<HTMLElement>('#story table');
if (fig) {
  if (table) {
    const sync = () => {
      if (matchMedia('(min-width: 1000px)').matches) fig.style.setProperty('--table-h', `${Math.round(table.getBoundingClientRect().height)}px`);
      else fig.style.removeProperty('--table-h');
    };
    new ResizeObserver(sync).observe(table);
    addEventListener('resize', sync, { passive: true });
    sync();
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const r = fig.getBoundingClientRect();
    if (r.top > innerHeight) {
      fig.classList.add('sp-wait');
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { fig.classList.remove('sp-wait'); io.disconnect(); }
      }, { threshold: 0.2 });
      io.observe(fig);
    }
  }
}
export {};
