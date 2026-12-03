/**
 * Mega menu (disclosure pattern) + mobile drawer (modal dialog pattern).
 * - Triggers are <button aria-expanded aria-controls>; one panel open at a time.
 * - Escape closes and returns focus to the trigger; click outside or focus leaving closes.
 * - Left/Right arrows move between top-level triggers (RTL-aware); Down opens and focuses the first link.
 * - Drawer traps focus, locks scroll, closes on Escape/scrim, restores focus.
 */

const header = document.querySelector<HTMLElement>('[data-header]');

if (header) {
  const items = Array.from(header.querySelectorAll<HTMLElement>('[data-mega-item]'));
  const triggers = items.map((i) => i.querySelector<HTMLButtonElement>('[data-mega-trigger]')!);
  const panels = items.map((i) => i.querySelector<HTMLElement>('[data-mega-panel]')!);
  const rtl = document.documentElement.dir === 'rtl';
  const scrim = header.querySelector<HTMLElement>('[data-mega-scrim]');
  let openIndex = -1;
  let hoverTimer: number | undefined;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const close = (returnFocus = false) => {
    if (openIndex < 0) return;
    const i = openIndex;
    triggers[i].setAttribute('aria-expanded', 'false');
    panels[i].hidden = true;
    openIndex = -1;
    header.classList.remove('is-mega-open');
    if (scrim) scrim.hidden = true;
    if (returnFocus) triggers[i].focus();
  };
  const open = (i: number) => {
    if (openIndex === i) return;
    close();
    triggers[i].setAttribute('aria-expanded', 'true');
    panels[i].hidden = false;
    openIndex = i;
    header.classList.add('is-mega-open');
    if (scrim) scrim.hidden = false;
  };

  triggers.forEach((btn, i) => {
    btn.addEventListener('click', () => (openIndex === i ? close() : open(i)));
    btn.addEventListener('keydown', (e) => {
      const next = (d: number) => triggers[(i + d + triggers.length) % triggers.length].focus();
      if (e.key === 'ArrowRight') { e.preventDefault(); next(rtl ? -1 : 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); next(rtl ? 1 : -1); }
      else if (e.key === 'ArrowDown') {
        e.preventDefault(); open(i);
        panels[i].querySelector<HTMLElement>('a, button')?.focus();
      }
    });
    if (canHover) {
      items[i].addEventListener('mouseenter', () => { window.clearTimeout(hoverTimer); hoverTimer = window.setTimeout(() => open(i), 89); });
      items[i].addEventListener('mouseleave', () => { window.clearTimeout(hoverTimer); hoverTimer = window.setTimeout(() => { if (openIndex === i) close(); }, 233); });
    }
  });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openIndex >= 0) { e.preventDefault(); close(true); } });
  document.addEventListener('click', (e) => { if (openIndex >= 0 && !items[openIndex].contains(e.target as Node)) close(); });
  items.forEach((item, i) => item.addEventListener('focusout', (e) => {
    const to = e.relatedTarget as Node | null;
    if (openIndex === i && to && !item.contains(to)) close();
  }));

  // ---- Drawer ----
  const drawer = header.querySelector<HTMLElement>('[data-drawer]');
  const openBtn = header.querySelector<HTMLButtonElement>('[data-drawer-open]');
  if (drawer && openBtn) {
    const panel = drawer.querySelector<HTMLElement>('[role="dialog"]')!;
    const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary, input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); shut(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const shut = () => {
      drawer.hidden = true; openBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      openBtn.focus();
    };
    openBtn.addEventListener('click', () => {
      drawer.hidden = false; openBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.style.overflow = 'hidden';
      document.addEventListener('keydown', onKey);
      (focusables()[0] ?? panel).focus();
    });
    drawer.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', shut));
    window.matchMedia('(min-width: 1180px)').addEventListener('change', (m) => { if (m.matches && !drawer.hidden) shut(); });
  }
}
