/**
 * Home fast-load pass (2026-12-25; revert: sh _backups/REVERT-FAST.sh). See src/styles/fast-home.css.
 * onFirstInteraction(cb): runs cb once, at the visitor's first pointer / touch / key / wheel / scroll.
 * Off-screen sections then go fully live one per idle slot, top to bottom, ahead of the scroll.
 */
type Fn = () => void;
const EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'];
const waiting: Fn[] = [];
let started = false;
function go() {
  if (started) return;
  started = true;
  EVENTS.forEach((e) => removeEventListener(e, go));
  waiting.splice(0).forEach((f) => f());
}
EVENTS.forEach((e) => addEventListener(e, go, { passive: true }));
if (scrollY > 0) queueMicrotask(go); // reloaded part-way down the page

export function onFirstInteraction(cb: Fn) { if (started) cb(); else waiting.push(cb); }

const idle = (cb: Fn) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 400 }) : setTimeout(cb, 60));

if (document.body.dataset.page === 'home') {
  onFirstInteraction(() => {
    const rest = Array.from(document.querySelectorAll<HTMLElement>('main > .sec, .footer'));
    const next = () => { const s = rest.shift(); if (!s) return; s.classList.add('cv-live'); idle(next); };
    idle(next);
  });
}
