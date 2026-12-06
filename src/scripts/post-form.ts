/** Progressive enhancement for small POST forms: send as JSON, show a message from the reply. */
export function postForm(form: HTMLFormElement, messages: Record<string, string>) {
  const msg = form.querySelector<HTMLElement>('[role="status"]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn?.setAttribute('disabled', '');
    msg.textContent = '';
    try {
      const r = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form) as unknown as Iterable<[string, string]>)),
      });
      const j = await r.json().catch(() => ({ ok: false, reason: r.status === 404 ? 'not-configured' : 'error' }));
      msg.textContent = j.ok ? messages.ok : messages[j.reason] ?? messages.error;
      if (j.ok) form.reset();
    } catch {
      msg.textContent = messages.error;
    } finally {
      btn?.removeAttribute('disabled');
    }
  });
}
