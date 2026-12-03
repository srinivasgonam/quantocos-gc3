/**
 * Credit calculator behaviour. Rates, pools and labels come from data attributes
 * rendered from src/data/commercial.ts — nothing commercial is hard-coded here.
 */
interface Pool { key: string; label: string; credits: number; price: number }

document.querySelectorAll<HTMLElement>('[data-calc]').forEach((root) => {
  const rate = Number(root.dataset.rate) || 0;
  const locale = root.dataset.locale || 'en-US';
  const currency = root.dataset.currency || 'USD';
  const S = JSON.parse(root.dataset.strings || '{}') as Record<string, string>;
  const pools = (JSON.parse(root.dataset.pools || '[]') as Pool[]).sort((a, b) => a.credits - b.credits);
  const money = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
  const num = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(n);

  // ---- A) pool slider ----
  const range = root.querySelector<HTMLInputElement>('[data-calc-range]');
  const outCredits = root.querySelector<HTMLElement>('[data-calc-credits]');
  const outValue = root.querySelector<HTMLElement>('[data-calc-value]');
  const presets = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-calc-preset]'));
  const setPool = (credits: number) => {
    if (!range) return;
    const min = Number(range.min), max = Number(range.max), step = Number(range.step);
    const c = Math.min(max, Math.max(min, Math.round(credits / step) * step));
    range.value = String(c);
    const p = ((c - min) / (max - min)) * 100;
    range.style.setProperty('--p', p + '%');
    if (outCredits) outCredits.textContent = num(c);
    if (outValue) outValue.textContent = money(c * rate);
    range.setAttribute('aria-valuetext', `${c} ${S.credits}, ${money(c * rate)}`);
    presets.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.calcPreset) === c)));
  };
  range?.addEventListener('input', () => setPool(Number(range.value)));
  // Pilot (60) is not a multiple of the slider step only if step changes; setPool snaps safely.
  presets.forEach((b) => b.addEventListener('click', () => setPool(Number(b.dataset.calcPreset))));

  // ---- B) estimator ----
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-calc-item]'));
  if (!items.length) return;
  const outEstC = root.querySelector<HTMLElement>('[data-est-credits]');
  const outEstU = root.querySelector<HTMLElement>('[data-est-usd]');
  const outFit = root.querySelector<HTMLElement>('[data-est-fit]');
  const meter = root.querySelector<HTMLElement>('[data-est-meter]');
  const lines = root.querySelector<HTMLElement>('[data-est-lines]');
  const max = range ? Number(range.max) : 480;
  let total = 0;

  const recompute = () => {
    total = 0;
    const rows: string[] = [];
    items.forEach((it) => {
      const input = it.querySelector<HTMLInputElement>('[data-qty]')!;
      let q = Math.max(0, Math.min(99, Math.floor(Number(input.value) || 0)));
      if (String(q) !== input.value) input.value = String(q);
      if (q > 0) {
        const c = q * Number(it.dataset.credits);
        total += c;
        rows.push(`<li><span>${q} × ${escapeHtml(it.dataset.name || '')}</span><span>${num(c)}</span></li>`);
      }
    });
    total = Math.round(total * 100) / 100;
    if (outEstC) outEstC.textContent = num(total);
    if (outEstU) outEstU.textContent = money(total * rate);
    if (meter) meter.style.inlineSize = Math.min(100, (total / max) * 100) + '%';
    if (lines) lines.innerHTML = rows.join('');
    if (outFit) {
      if (total === 0) outFit.textContent = S.empty;
      else {
        const fit = pools.find((p) => p.credits >= total);
        outFit.textContent = fit ? `${num(total)} ${S.credits} ${S.fitPool.replace('{pod}', fit.label).replace('{credits}', String(fit.credits))} · ${money(fit.price)}` : S.fitNone;
      }
    }
  };

  items.forEach((it) => {
    const input = it.querySelector<HTMLInputElement>('[data-qty]')!;
    it.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => {
      input.value = String(Math.max(0, Math.min(99, (Number(input.value) || 0) + Number(b.dataset.step))));
      recompute();
    }));
    input.addEventListener('input', recompute);
  });
  root.querySelector('[data-est-reset]')?.addEventListener('click', () => {
    items.forEach((it) => { it.querySelector<HTMLInputElement>('[data-qty]')!.value = '0'; });
    recompute();
  });
  root.querySelector('[data-est-apply]')?.addEventListener('click', () => {
    if (!range) return;
    const step = Number(range.step);
    setPool(Math.ceil(Math.max(total, 1) / step) * step);
    range.focus();
  });
  recompute();
});

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

export {};
