/** Progressive enhancement for small POST forms: send as JSON, show a message from the reply. */
export function postForm(form: HTMLFormElement, messages: Record<string, string>, prepare = (d: Record<string, string>) => d) {
  const msg = form.querySelector<HTMLElement>('[role="status"]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.getAttribute('action')) { msg.textContent = messages.off; return; }
    btn?.setAttribute('disabled', '');
    msg.textContent = '';
    try {
      const r = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(prepare(Object.fromEntries(new FormData(form) as unknown as Iterable<[string, string]>))),
      });
      const j = await r.json().catch(() => ({}));
      const ok = r.ok && (j.success ?? j.ok ?? true);
      msg.textContent = ok ? messages.ok : messages.error;
      if (ok) form.reset();
    } catch {
      msg.textContent = messages.error;
    } finally {
      btn?.removeAttribute('disabled');
    }
  });
}
