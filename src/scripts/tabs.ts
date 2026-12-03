/**
 * Generic progressive tabs. Markup: [data-tabs] > [data-tablist] > [data-tab=i] (hidden until JS),
 * [data-tabpanel=i]. Optional [data-core=i] decorative layers follow the selection.
 * Arrow keys (RTL-aware), Home/End; automatic activation.
 */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
  const list = root.querySelector<HTMLElement>('[data-tablist]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-tabpanel]'));
  const cores = Array.from(root.querySelectorAll<HTMLElement>('[data-core]'));
  if (!list || !tabs.length) return;
  const rtl = document.documentElement.dir === 'rtl';
  root.classList.add('is-enhanced');
  list.setAttribute('role', 'tablist');
  const heading = root.closest('section')?.querySelector('h2')?.textContent?.trim();
  if (heading) list.setAttribute('aria-label', heading);

  tabs.forEach((tab, i) => {
    tab.hidden = false;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].removeAttribute('aria-labelledby');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
  });

  let cur = 0;
  const select = (i: number, focus = false) => {
    cur = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === cur)); t.tabIndex = k === cur ? 0 : -1; panels[k].hidden = k !== cur; });
    cores.forEach((c, k) => c.classList.toggle('is-on', k === cur));
    if (focus) tabs[cur].focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const next = rtl ? 'ArrowLeft' : 'ArrowRight';
      const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === next || e.key === 'ArrowDown') { e.preventDefault(); select(cur + 1, true); }
      else if (e.key === prev || e.key === 'ArrowUp') { e.preventDefault(); select(cur - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });
  select(0);
});

export {};
