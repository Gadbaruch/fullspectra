// POST /api/suggest  { url, note?, email?, website (honeypot) } → stored for curators in D1.
// Read them with: npx wrangler d1 execute fullspectra --remote --command "SELECT * FROM suggestions ORDER BY created_at DESC"
import { readBody, json } from '../_lib/form';
import { isEmail } from '../_lib/newsletter';

interface Env { DB?: D1Database }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const b = await readBody(request);
  if (b.website) return json({ ok: true });
  const url = (b.url ?? '').trim();
  const note = (b.note ?? '').trim().slice(0, 1000);
  const email = (b.email ?? '').trim().toLowerCase();
  let parsed: URL;
  try { parsed = new URL(url); } catch { return json({ ok: false, reason: 'invalid-url' }, 400); }
  if (!/^https?:$/.test(parsed.protocol) || url.length > 500) return json({ ok: false, reason: 'invalid-url' }, 400);
  if (email && !isEmail(email)) return json({ ok: false, reason: 'invalid-email' }, 400);
  if (!env.DB) return json({ ok: false, reason: 'not-configured' }, 503);
  await env.DB.prepare('INSERT INTO suggestions (url, note, email, created_at, status) VALUES (?1, ?2, ?3, ?4, ?5)')
    .bind(parsed.toString(), note || null, email || null, new Date().toISOString(), 'new')
    .run();
  return json({ ok: true });
};
