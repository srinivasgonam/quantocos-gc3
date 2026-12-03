/** Upgrades the five-gate list into an accessible tabs widget (see GateStepper.astro). */
document.querySelectorAll<HTMLElement>('[data-gates]').forEach((root) => {
  const list = root.querySelector<HTMLElement>('[data-gates-list]')!;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-gates-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-gates-panel]'));
  const fill = root.querySelector<SVGPathElement>('[data-gates-fill]');
  const controls = root.querySelector<HTMLElement>('[data-gates-controls]');
  const count = root.querySelector<HTMLElement>('[data-gates-count]');
  const rtl = document.documentElement.dir === 'rtl';
  const n = tabs.length;
  const label = root.closest('section')?.querySelector('h2')?.textContent?.trim() || 'Gates';

  root.classList.add('is-enhanced');
  // tabpanels may not live inside a tablist: move them into their own container
  const panelBox = document.createElement('div');
  panelBox.className = 'gates__panels';
  panels.forEach((p) => panelBox.appendChild(p));
  list.after(panelBox);
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', label);
  // list items become presentational so the tablist owns tabs directly
  list.querySelectorAll('li').forEach((li) => li.setAttribute('role', 'presentation'));
  tabs.forEach((tab, i) => {
    tab.disabled = false;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
  });
  if (controls) controls.hidden = false;

  let current = 0;
  const select = (i: number, focus = false) => {
    current = (i + n) % n;
    tabs.forEach((t, k) => {
      const on = k === current;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('is-done', k < current);
      panels[k].hidden = !on;
    });
    if (fill) fill.style.strokeDashoffset = String(100 - (current / (n - 1)) * 100);
    if (count) count.textContent = `${current + 1} / ${n}`;
    if (focus) tabs[current].focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const fwd = rtl ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === fwd || e.key === 'ArrowDown') { e.preventDefault(); select(current + 1, true); }
      else if (e.key === back || e.key === 'ArrowUp') { e.preventDefault(); select(current - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(n - 1, true); }
    });
  });
  root.querySelector('[data-gates-prev]')?.addEventListener('click', () => select(current - 1));
  root.querySelector('[data-gates-next]')?.addEventListener('click', () => select(current + 1));
  select(0);
});

export {};
