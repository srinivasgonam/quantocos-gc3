/**
 * Home story: drives the sticky stage between "fragmented" (scene 1) and "connected" (scene 2).
 * The active step is the last one whose top has crossed 60% of the viewport, so large scroll
 * jumps (keyboard, wheel bursts, anchor links) always land in the right state.
 * Normal scrolling — no scroll-jacking. Without JS the stage shows the resolved state.
 */
const stage = document.querySelector<SVGSVGElement>('[data-stage]');
const steps = Array.from(document.querySelectorAll<HTMLElement>('[data-story-step]'));
if (steps.length) {   // steps still highlight on scroll even when the stage diagram isn't rendered
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = innerHeight * 0.6;
    let active = steps[0];
    for (const s of steps) if (s.getBoundingClientRect().top < line) active = s;
    const state = active.dataset.storyStep || '1';
    if (stage && stage.dataset.state !== state) stage.dataset.state = state;
    steps.forEach((s) => s.classList.toggle('is-active', s === active));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
}
export {};
