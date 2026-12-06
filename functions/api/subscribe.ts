// POST /api/subscribe  { email, website (honeypot) }
import { newsletter, isEmail } from '../_lib/newsletter';
import { readBody, json } from '../_lib/form';

interface Env { BUTTONDOWN_API_KEY?: string }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const b = await readBody(request);
  if (b.website) return json({ ok: true }); // bots fill the hidden field
  const email = (b.email ?? '').trim().toLowerCase();
  if (!isEmail(email)) return json({ ok: false, reason: 'invalid' }, 400);
  const r = await newsletter(env).subscribe(email);
  return json(r, r.ok ? 200 : r.reason === 'not-configured' ? 503 : 502);
};
