/**
 * Gate staircase behaviour (see GateStaircase.astro).
 *  - Reveals the bars once, when the chart scrolls into view (IntersectionObserver).
 *  - Opens a gate's description on tap/click and toggles aria-expanded; Escape closes.
 *  - Reduced motion (and no IntersectionObserver) shows the final state immediately.
 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-stairs]'));

const setOpen = (li: HTMLElement, btn: HTMLButtonElement, open: boolean) => {
  li.classList.toggle('is-open', open);
  btn.setAttribute('aria-expanded', String(open));
};

const closeAll = (except?: HTMLElement) => {
  roots.forEach((root) => {
    root.querySelectorAll<HTMLElement>('[data-stair-item]').forEach((li) => {
      if (li === except) return;
      li.classList.remove('is-open');
      li.querySelector<HTMLButtonElement>('[data-stair-btn]')?.setAttribute('aria-expanded', 'false');
    });
  });
};

roots.forEach((root) => {
  root.querySelectorAll<HTMLElement>('[data-stair-item]').forEach((li) => {
    const btn = li.querySelector<HTMLButtonElement>('[data-stair-btn]');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const willOpen = !li.classList.contains('is-open');
      closeAll(li);
      setOpen(li, btn, willOpen);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { setOpen(li, btn, false); btn.blur(); }
    });

    li.addEventListener('focusout', (e) => {
      if (!li.contains(e.relatedTarget as Node | null)) setOpen(li, btn, false);
    });
  });

  if (reduce || !('IntersectionObserver' in window)) {
    root.classList.add('is-in');
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          root.classList.add('is-in');
          io.unobserve(root);
        }
      });
    }, { threshold: 0.28 });
    io.observe(root);
  }
});

document.addEventListener('click', (e) => {
  if (!(e.target as Element | null)?.closest('[data-stairs]')) closeAll();
});

export {};
