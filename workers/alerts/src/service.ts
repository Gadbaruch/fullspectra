// Sale emails for the wish list. A separate worker from the flag relay, so nothing else can reach the
// addresses. Stores an email, a currency and a list of tools, and only after the person clicks the
// link we send them (otherwise the pending sign-up is deleted within 3 days).
//
//   POST /signup   { email, slugs, currency, token, botcheck }  → sends the confirmation email
//   POST /confirm  { token }                                    → starts the emails
//   POST /stop     { key }, or ?k=<key> from a mail app's own unsubscribe button → deletes everything
//   cron                                                        → sends new sales, one email per person per day
//
// Opening a link never does anything by itself (mail scanners open links): the site's /saved/alerts/
// page asks for a click, then posts here.
import type { Currency } from '../../../src/lib/currency';
import { isSlug, liveSale, MAX_SAVED, type WatchedFile } from '../../../src/lib/saved-core';
import { confirmMail, dueSales, saleMail, type Mail, type Seen } from './core';

interface Stmt { bind(...v: unknown[]): Stmt; first<T>(): Promise<T | null>; all<T>(): Promise<{ results: T[] }>; run(): Promise<unknown> }
export interface Env {
  DB: { prepare(sql: string): Stmt; batch(s: Stmt[]): Promise<unknown> };
  SIGNUP_LIMIT?: { limit(o: { key: string }): Promise<{ success: boolean }> };
  SITE: string; FROM: string;
  /** This worker's own address, for the mail app's unsubscribe button. */
  SELF: string;
  /** Secrets. Without them sign-up answers `off`. */
  RESEND_API_KEY?: string; TURNSTILE_SECRET?: string;
  /** Local tests only: a stand-in for api.resend.com. */
  RESEND_URL?: string;
}
interface Sub { id: number; email: string; key: string; currency: Currency; slugs: string; seen: string }

const DAY = 86_400_000;
export const PENDING_DAYS = 2;
/** Confirmation emails per day, all visitors: keeps a flood from eating the sending quota. */
export const SIGNUPS_PER_DAY = 40;
/** Confirmation emails per address per day, so nobody can use the form to pester someone. */
export const PER_EMAIL_DAY = 2;
/** The free Workers plan allows 50 outside requests and 50 queries per run. */
export const MAILS_PER_RUN = 35;
const SUBS_PER_RUN = 400;

const EMAIL = /^[^\s@<>()",;:\\[\]]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
const TOKEN = /^[a-f0-9]{48}$/;
const isLocal = (o: string) => /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
const hex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
const random = () => hex(crypto.getRandomValues(new Uint8Array(24)));
export const sha = async (s: string) => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))));
const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

async function watched(env: Env): Promise<WatchedFile> {
  const r = await fetch(`${env.SITE}/saved/watched.json`, { signal: AbortSignal.timeout(10_000) });
  if (!r.ok) throw new Error(`watched.json ${r.status}`);
  return r.json();
}

/** 'sent', 'bad' (this address can't be mailed; skip it) or 'later' (quota, outage; try again). */
async function send(env: Env, to: string, mail: Mail, idem: string, unsubscribe?: string): Promise<'sent' | 'bad' | 'later'> {
  try {
    const r = await fetch(`${env.RESEND_URL ?? 'https://api.resend.com'}/emails`, {
      method: 'POST', signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': idem },
      body: JSON.stringify({
        from: env.FROM, to: [to], ...mail,
        ...(unsubscribe && { headers: { 'List-Unsubscribe': `<${unsubscribe}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } }),
      }),
    });
    if (r.ok || r.status === 409) return 'sent'; // 409: this exact email already went out today
    console.error('resend', r.status, ((await r.json().catch(() => ({}))) as { name?: string }).name); // never the address
    return r.status === 400 || r.status === 422 ? 'bad' : 'later';
  } catch { return 'later'; }
}

async function turnstileOk(env: Env, token: unknown, ip: string | null): Promise<boolean> {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET!);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  try {
    const d = (await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })).json()) as { success?: boolean; hostname?: string };
    return d.success === true && (isLocal(env.SITE) || /^(www\.)?fullspectra\.org$/.test(d.hostname ?? ''));
  } catch { return false; }
}

type Reply = [body: Record<string, unknown>, status?: number];

export async function signup(b: Record<string, unknown>, req: Request, env: Env, now = Date.now()): Promise<Reply> {
  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET) return [{ error: 'off' }, 503];
  if (b.botcheck) return [{ success: true }]; // honeypot: pretend it worked
  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  if (email.length > 200 || !EMAIL.test(email)) return [{ error: 'email' }, 400];
  const cur: Currency = b.currency === 'EUR' ? 'EUR' : 'USD';
  const ip = req.headers.get('CF-Connecting-IP');
  if (env.SIGNUP_LIMIT && !(await env.SIGNUP_LIMIT.limit({ key: ip ?? 'x' })).success) return [{ error: 'rate' }, 429];
  if (!(await turnstileOk(env, b.token, ip))) return [{ error: 'bot' }, 403];

  let file: WatchedFile;
  try { file = await watched(env); } catch { return [{ error: 'site' }, 502]; }
  // Only tools whose store price we really read in this currency: never promise the others.
  const slugs = [...new Set(Array.isArray(b.slugs) ? b.slugs : [])].filter((s): s is string => isSlug(s) && Object.hasOwn(file, s) && file[s].w.includes(cur)).slice(0, MAX_SAVED);
  if (!slugs.length) return [{ error: 'none' }, 400];

  await env.DB.prepare('DELETE FROM pending WHERE created < ?').bind(now - PENDING_DAYS * DAY).run();
  const n = await env.DB.prepare('SELECT COUNT(*) AS total, COALESCE(SUM(email = ?), 0) AS mine FROM pending WHERE created > ?').bind(email, now - DAY).first<{ total: number; mine: number }>();
  if (n!.mine >= PER_EMAIL_DAY) return [{ success: true }]; // an email is already in that inbox
  if (n!.total >= SIGNUPS_PER_DAY) return [{ error: 'busy' }, 503];

  const token = random(), hash = await sha(token);
  await env.DB.prepare('INSERT INTO pending (token_hash, email, currency, slugs, created) VALUES (?, ?, ?, ?, ?)').bind(hash, email, cur, JSON.stringify(slugs), now).run();
  const sent = await send(env, email, confirmMail(env.SITE, token, slugs.map((s) => file[s].n)), `confirm/${hash}`);
  if (sent === 'sent') return [{ success: true }];
  await env.DB.prepare('DELETE FROM pending WHERE token_hash = ?').bind(hash).run();
  return sent === 'bad' ? [{ error: 'email' }, 400] : [{ error: 'mail' }, 502];
}

export async function confirm(token: unknown, env: Env, now = Date.now()): Promise<Reply> {
  if (typeof token !== 'string' || !TOKEN.test(token)) return [{ error: 'expired' }, 404];
  const p = await env.DB.prepare('SELECT email, currency, slugs FROM pending WHERE token_hash = ? AND created > ?').bind(await sha(token), now - PENDING_DAYS * DAY).first<{ email: string; currency: Currency; slugs: string }>();
  if (!p) return [{ error: 'expired' }, 404];
  // What's on sale right now was on the page when they signed up, so it isn't news.
  const slugs = JSON.parse(p.slugs) as string[], today = isoDay(now), seen: Seen = {};
  try {
    const file = await watched(env);
    for (const s of slugs) { const x = liveSale(file[s]?.sale, p.currency, today); if (x) seen[s] = [x.now, today]; }
  } catch { /* site unreachable: at worst the first email repeats a sale they've seen */ }
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO subs (email, key, currency, slugs, seen, checked, confirmed) VALUES (?, ?, ?, ?, ?, '', ?)
      ON CONFLICT (email) DO UPDATE SET currency = excluded.currency, slugs = excluded.slugs, seen = excluded.seen`).bind(p.email, random(), p.currency, p.slugs, JSON.stringify(seen), now),
    env.DB.prepare('DELETE FROM pending WHERE email = ?').bind(p.email),
  ]);
  return [{ success: true, slugs, currency: p.currency }];
}

/** Says yes even for an unknown key: either way, that link gets no more emails. */
export async function stop(key: unknown, env: Env): Promise<Reply> {
  if (typeof key !== 'string' || !TOKEN.test(key)) return [{ error: 'link' }, 400];
  await env.DB.batch([
    env.DB.prepare('DELETE FROM pending WHERE email = (SELECT email FROM subs WHERE key = ?)').bind(key),
    env.DB.prepare('DELETE FROM subs WHERE key = ?').bind(key),
  ]);
  return [{ success: true }];
}

/** One pass over people not handled today. Returns counts only. */
export async function sendSales(env: Env, now = Date.now()): Promise<{ checked: number; mailed: number; stopped: boolean }> {
  const today = isoDay(now);
  await env.DB.prepare('DELETE FROM pending WHERE created < ?').bind(now - PENDING_DAYS * DAY).run();
  const { results } = await env.DB.prepare('SELECT id, email, key, currency, slugs, seen FROM subs WHERE checked < ? ORDER BY checked, id LIMIT ?').bind(today, SUBS_PER_RUN).all<Sub>();
  if (!results.length || !env.RESEND_API_KEY) return { checked: 0, mailed: 0, stopped: false };
  const file = await watched(env);

  const quiet: { id: number; seen: string }[] = [];
  let mailed = 0, tried = 0, stopped = false;
  for (const sub of results) {
    const { due, next } = dueSales(JSON.parse(sub.slugs), sub.currency, JSON.parse(sub.seen), file, today);
    if (!due.length) { quiet.push({ id: sub.id, seen: JSON.stringify(next) }); continue; }
    if (stopped || tried >= MAILS_PER_RUN) continue; // stays unhandled: the next run takes it
    tried++;
    const r = await send(env, sub.email, saleMail(env.SITE, sub.key, sub.currency, due), `sale/${sub.id}/${today}`, `${env.SELF}/stop?k=${sub.key}`);
    if (r === 'later') { stopped = true; continue; }
    if (r === 'sent') mailed++;
    await env.DB.prepare('UPDATE subs SET checked = ?, seen = ? WHERE id = ?').bind(today, JSON.stringify(next), sub.id).run();
  }
  if (quiet.length) {
    await env.DB.prepare(`UPDATE subs SET checked = ?1, seen = j.seen FROM (SELECT json_extract(value, '$.id') AS id, json_extract(value, '$.seen') AS seen FROM json_each(?2)) AS j WHERE subs.id = j.id`)
      .bind(today, JSON.stringify(quiet)).run();
  }
  return { checked: results.length, mailed, stopped };
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url), origin = req.headers.get('Origin') ?? '';
    const allowed = origin === env.SITE || (env.SITE === 'https://fullspectra.org' && origin === 'https://www.fullspectra.org');
    const cors = { 'Access-Control-Allow-Origin': allowed ? origin : env.SITE, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin', 'Cache-Control': 'no-store' };
    const json = ([body, status = 200]: Reply) => Response.json(body, { status, headers: cors });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const k = url.searchParams.get('k');
    if (url.pathname === '/stop' && k !== null) {
      // The mail app's own unsubscribe button posts here with no Origin; a person opening it gets the page.
      if (req.method === 'POST') return json(await stop(k, env));
      return Response.redirect(TOKEN.test(k) ? `${env.SITE}/saved/alerts/#stop=${k}` : `${env.SITE}/saved/`, 302);
    }
    if (req.method !== 'POST') return json([{ error: 'POST only' }, 405]);
    if (!allowed) return json([{ error: 'origin' }, 403]);
    const raw = await req.text();
    if (raw.length > 80_000) return json([{ error: 'size' }, 413]);
    let b: Record<string, unknown>;
    try { b = JSON.parse(raw); } catch { return json([{ error: 'json' }, 400]); }
    if (!b || typeof b !== 'object') return json([{ error: 'json' }, 400]);
    try {
      if (url.pathname === '/signup') return json(await signup(b, req, env));
      if (url.pathname === '/confirm') return json(await confirm(b.token, env));
      if (url.pathname === '/stop') return json(await stop(b.key, env));
    } catch (e) { console.error(url.pathname, (e as Error).message); return json([{ error: 'server' }, 500]); }
    return json([{ error: 'path' }, 404]);
  },
  async scheduled(_c: unknown, env: Env): Promise<void> {
    console.log(JSON.stringify(await sendSales(env)));
  },
};
