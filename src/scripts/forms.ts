/**
 * Accessible form validation + honest delivery.
 * - Validates on submit, then live on input for touched fields.
 * - Errors are linked via aria-describedby, fields get aria-invalid, focus moves to the summary.
 * - No endpoint → builds a mailto: link and says plainly that nothing has been sent.
 * - Endpoint → POST JSON; 2xx = success message; anything else = error message. No faked success.
 * - ?plan=pilot (or other) is carried into a hidden field, as on the source site.
 */
type Msgs = Record<'required' | 'email' | 'consent' | 'summary' | 'mailReady' | 'openMail' | 'sending' | 'sent' | 'failed', string>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

document.querySelectorAll<HTMLFormElement>('[data-eform]').forEach((form) => {
  const M = JSON.parse(form.dataset.msgs || '{}') as Msgs;
  const status = form.querySelector<HTMLElement>('[data-form-status]')!;
  const summary = form.querySelector<HTMLElement>('[data-form-summary]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const plan = new URLSearchParams(location.search).get('plan');
  const planField = form.querySelector<HTMLInputElement>('[data-plan-field]');
  if (plan && planField) planField.value = plan.replace(/[^a-z0-9-]/gi, '').slice(0, 40);

  const controls = () => Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name]:not([type=hidden]):not([type=checkbox][name=tracks]), textarea[name]'));
  const errorFor = (el: HTMLInputElement | HTMLTextAreaElement) => {
    if (el.type === 'checkbox') return el.required && !(el as HTMLInputElement).checked ? M.consent : '';
    const v = el.value.trim();
    if (el.required && !v) return M.required;
    if (el.type === 'email' && v && !EMAIL.test(v)) return M.email;
    return '';
  };
  const show = (el: HTMLInputElement | HTMLTextAreaElement, msg: string) => {
    const box = form.querySelector<HTMLElement>(`[data-err-for="${el.name}"]`);
    if (box) box.textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  };
  const validate = () => {
    const bad: (HTMLInputElement | HTMLTextAreaElement)[] = [];
    controls().forEach((el) => { const m = errorFor(el); show(el, m); if (m) bad.push(el); });
    return bad;
  };
  controls().forEach((el) => {
    const evt = el.type === 'checkbox' ? 'change' : 'input';
    el.addEventListener(evt, () => { if (el.getAttribute('aria-invalid') === 'true') show(el, errorFor(el)); });
    el.addEventListener('blur', () => { if (el.value && el.type !== 'checkbox') show(el, errorFor(el)); });
  });

  const say = (state: 'ok' | 'error' | 'pending', text: string, link?: string) => {
    status.dataset.state = state;
    status.textContent = '';
    const p = document.createElement('p'); p.textContent = text; status.appendChild(p);
    if (link) {
      const a = document.createElement('a');
      a.href = link; a.className = 'btn btn--gold btn--sm mt-13'; a.textContent = M.openMail;
      status.appendChild(a);
      return a;
    }
    return null;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    summary.textContent = '';
    const bad = validate();
    if (bad.length) {
      const ul = document.createElement('ul');
      bad.forEach((el) => {
        const li = document.createElement('li'); const a = document.createElement('a');
        const label = form.querySelector(`label[for="${el.id}"]`)?.textContent?.trim() || el.name;
        a.href = '#' + el.id; a.textContent = label; a.className = 'text-link';
        a.addEventListener('click', (ev) => { ev.preventDefault(); el.focus(); });
        li.appendChild(a); ul.appendChild(li);
      });
      const p = document.createElement('p'); p.textContent = M.summary;
      summary.append(p, ul);
      summary.focus();
      return;
    }

    const data = new FormData(form);
    const lines: string[] = [];
    const payload: Record<string, unknown> = { form: form.dataset.form, page: location.href, submittedAt: new Date().toISOString() };
    const tracks = data.getAll('tracks').map(String);
    data.forEach((v, k) => {
      if (k === 'consent' || k === 'tracks' || !String(v).trim()) return;
      lines.push(`${k}: ${v}`); payload[k] = String(v);
    });
    if (tracks.length) { lines.push(`tracks: ${tracks.join(', ')}`); payload.tracks = tracks; }
    payload.consent = true;

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      const subject = `${form.dataset.subject || 'Website enquiry'} — ${data.get('name') || 'Quantocos'}`;
      const href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n') + '\n\nSent from ' + location.href)}`;
      const a = say('ok', M.mailReady, href);
      a?.focus();
      return;
    }

    if (submit) submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    say('pending', M.sending);
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      say('ok', M.sent);
      form.reset();
    } catch {
      say('error', M.failed);
    } finally {
      if (submit) submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
});

export {};
