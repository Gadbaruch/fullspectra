import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker, { confirm, MAILS_PER_RUN, PER_EMAIL_DAY, sendSales, signup, SIGNUPS_PER_DAY, stop, type Env } from '../workers/alerts/src/service';
import { confirmMail, dueSales, saleMail } from '../workers/alerts/src/core';
import { alertsMatch, parseAlerts, type SavedSale, type WatchedFile } from '../src/lib/saved-core';

const NOW = Date.parse('2026-12-28T09:00:00Z'), DAY = 86_400_000;
const sale = (now: number, was = 100, until = '2027-12-31'): SavedSale => ({ now, was, pct: 1 - now / was, store: 'shop.test', url: 'https://shop.test/x', checked: '2026-12-28', until });
let file: WatchedFile, mails: any[], mailStatus: number, human: boolean;

/** The real schema on SQLite, behind D1's small interface. */
function d1() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync('workers/alerts/schema.sql', 'utf8'));
  const stmt = (sql: string, v: any[] = []): any => ({
    bind: (...x: any[]) => stmt(sql, x),
    first: async () => db.prepare(sql).get(...v) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...v) }),
    run: async () => db.prepare(sql).run(...v),
  });
  return { raw: db, prepare: (s: string) => stmt(s), batch: async (xs: any[]) => { for (const x of xs) await x.run(); } };
}
let db: ReturnType<typeof d1>, env: Env;
const rows = (t: string) => db.raw.prepare(`SELECT * FROM ${t}`).all() as any[];
const req = new Request('https://w/signup', { method: 'POST', headers: { 'CF-Connecting-IP': '1.2.3.4' } });
const ask = (email: string, slugs = ['atoms', 'hg'], extra = {}, now = NOW) => signup({ email, slugs, currency: 'USD', token: 't', ...extra }, req, env, now);
const lastToken = () => /#confirm=([a-f0-9]{48})/.exec(mails.at(-1).text)![1];
async function subscribe(email: string, slugs = ['atoms', 'hg'], now = NOW) { await ask(email, slugs, {}, now); return confirm(lastToken(), env, now); }

beforeEach(() => {
  file = { atoms: { n: 'Atoms', d: 'Baby Audio', w: ['USD', 'EUR'] }, hg: { n: 'HG-2', d: 'Black <Box>', w: ['USD'] } };
  mails = []; mailStatus = 200; human = true;
  db = d1();
  env = { DB: db, SITE: 'https://fullspectra.org', SELF: 'https://w', FROM: 'F <a@b.c>', RESEND_API_KEY: 'k', TURNSTILE_SECRET: 's' };
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubGlobal('fetch', async (u: string, init: any) => {
    if (u.endsWith('/watched.json')) return Response.json(file);
    if (u.includes('siteverify')) return Response.json({ success: human, hostname: 'fullspectra.org' });
    if (mailStatus !== 200) return Response.json({ name: 'x' }, { status: mailStatus });
    mails.push({ ...JSON.parse(init.body), idem: init.headers['Idempotency-Key'] });
    return Response.json({ id: '1' });
  });
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe('sale emails: signing up', () => {
  it('stores nothing permanent until the link is confirmed, and keeps no usable token', async () => {
    expect(await ask(' Ann@Example.com ')).toEqual([{ success: true }]);
    expect(mails[0].to).toEqual(['ann@example.com']);
    expect(rows('subs')).toHaveLength(0);
    expect(JSON.stringify(rows('pending'))).not.toContain(lastToken());
    const [r] = await confirm(lastToken(), env, NOW);
    expect(r).toMatchObject({ success: true, slugs: ['atoms', 'hg'], currency: 'USD' });
    expect(rows('subs')).toHaveLength(1);
    expect(rows('pending')).toHaveLength(0);
    expect((await confirm(lastToken(), env, NOW))[0].error).toBe('expired');
  });
  it('refuses bots, bad addresses and lists we cannot watch', async () => {
    for (const e of ['', 'x', 'a@b', 'a b@c.de', 'a@b.c>,d@e.f', 'a@b.com\nBcc: c@d.com']) expect((await ask(e))[0].error).toBe('email');
    expect((await ask('a@b.com', ['nope', '__proto__', 'constructor']))[0].error).toBe('none');
    expect((await ask('a@b.com', ['hg'], { currency: 'EUR' }))[0].error).toBe('none'); // read in dollars only
    human = false;
    expect((await ask('a@b.com'))[0].error).toBe('bot');
    expect(rows('pending')).toHaveLength(0);
    expect((await signup({}, req, { ...env, RESEND_API_KEY: undefined }))[0].error).toBe('off');
  });
  it('cannot be used to pester someone or drain the quota', async () => {
    for (let i = 0; i < 5; i++) expect((await ask('a@b.com'))[0].success).toBe(true);
    expect(mails).toHaveLength(PER_EMAIL_DAY);
    for (let i = 0; i < SIGNUPS_PER_DAY; i++) await ask(`p${i}@b.com`);
    expect(mails).toHaveLength(SIGNUPS_PER_DAY);
    expect((await ask('late@b.com'))[0].error).toBe('busy');
  });
  it('keeps nothing when the email could not be sent, and forgets old requests', async () => {
    mailStatus = 500;
    expect((await ask('a@b.com'))[0].error).toBe('mail');
    expect(rows('pending')).toHaveLength(0);
    mailStatus = 200;
    await ask('a@b.com');
    expect((await confirm(lastToken(), env, NOW + 3 * DAY))[0].error).toBe('expired');
    await sendSales(env, NOW + 3 * DAY);
    expect(rows('pending')).toHaveLength(0);
  });
  it('a stranger signing up your address changes nothing until you confirm; confirming replaces the list', async () => {
    await subscribe('a@b.com');
    const before = rows('subs')[0];
    await ask('a@b.com', ['hg']);
    expect(rows('subs')[0]).toEqual(before);
    await confirm(lastToken(), env, NOW);
    expect(rows('subs')).toHaveLength(1);
    expect(rows('subs')[0]).toMatchObject({ slugs: '["hg"]', key: before.key });
  });
});

describe('sale emails: sending', () => {
  it('skips a sale already on when they signed up, sends a new one once, and unsubscribes', async () => {
    file.atoms.sale = { USD: sale(39) };
    await subscribe('a@b.com');
    mails = [];
    expect(await sendSales(env, NOW)).toMatchObject({ checked: 1, mailed: 0 });
    file.hg.sale = { USD: sale(20) };
    expect((await sendSales(env, NOW)).checked).toBe(0); // already handled today
    expect(await sendSales(env, NOW + DAY)).toMatchObject({ mailed: 1 });
    expect(mails[0].subject).toBe('HG-2 is $20 (was $100)');
    expect(mails[0].text).not.toContain('Atoms');
    expect(await sendSales(env, NOW + 2 * DAY)).toMatchObject({ mailed: 0 });
    const h = mails[0].headers;
    expect(h['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    const url = h['List-Unsubscribe'].slice(1, -1);
    const open = await worker.fetch(new Request(url, { redirect: 'manual' }), env); // a scanner opening it
    expect(open.status).toBe(302);
    expect(rows('subs')).toHaveLength(1);
    const click = await worker.fetch(new Request(url, { method: 'POST', body: 'List-Unsubscribe=One-Click' }), env);
    expect(click.status).toBe(200);
    expect(rows('subs')).toHaveLength(0);
  });
  it('retries people it could not reach, without losing the sale', async () => {
    await subscribe('a@b.com'); await subscribe('c@d.com');
    file.atoms.sale = { USD: sale(39) };
    mails = []; mailStatus = 429;
    expect(await sendSales(env, NOW + DAY)).toMatchObject({ mailed: 0, stopped: true });
    mailStatus = 200;
    expect(await sendSales(env, NOW + DAY)).toMatchObject({ mailed: 2 });
    expect(new Set(mails.map((m) => m.idem)).size).toBe(2);
  });
  it('spreads a big day over several runs, one email each', async () => {
    for (let i = 0; i < MAILS_PER_RUN + 5; i++) db.raw.prepare('INSERT INTO subs (email,key,currency,slugs,seen,checked,confirmed) VALUES (?,?,?,?,?,?,?)').run(`p${i}@b.com`, `k${i}`, 'USD', '["atoms"]', '{}', '', NOW);
    file.atoms.sale = { USD: sale(39) };
    await sendSales(env, NOW); await sendSales(env, NOW); await sendSales(env, NOW);
    expect(mails).toHaveLength(MAILS_PER_RUN + 5);
    expect(new Set(mails.map((m) => m.to[0])).size).toBe(MAILS_PER_RUN + 5);
  });
  it('news is a new sale or a clearly lower price, not a wobble', () => {
    const f = (now?: number, until?: string): WatchedFile => ({ atoms: { n: 'Atoms', d: 'B', w: ['USD'], ...(now && { sale: { USD: sale(now, 100, until) } }) } });
    const t = (seen: any, file: WatchedFile, day = '2026-12-28') => { const r = dueSales(['atoms'], 'USD', seen, file, day); return [r.due.length, r.next]; };
    expect(t({}, f(39))).toEqual([1, { atoms: [39, '2026-12-28'] }]);
    expect(t({ atoms: [39, '2026-12-27'] }, f(49))).toEqual([0, { atoms: [39, '2026-12-28'] }]);
    expect(t({ atoms: [39, '2026-12-27'] }, f(38.5))[0]).toBe(0);
    expect(t({ atoms: [39, '2026-12-27'] }, f(29))[0]).toBe(1);
    expect(t({ atoms: [39, '2026-12-27'] }, f())).toEqual([0, { atoms: [39, '2026-12-27'] }]);
    expect(t({ atoms: [39, '2026-12-10'] }, f())).toEqual([0, {}]);
    expect(t({}, f(39, '2026-12-27'))[0]).toBe(0); // the reading is too old
    expect(dueSales(['gone'], 'USD', {}, f(39), '2026-12-28').due).toEqual([]);
  });
  it('writes safe HTML and names every tool', () => {
    const due = [{ slug: 'hg', name: 'HG <2>', dev: 'Black & Box', sale: sale(19.5) }, { slug: 'atoms', name: 'Atoms', dev: 'B', sale: sale(39) }];
    const m = saleMail('https://s', 'k', 'EUR', due);
    expect(m.html).toContain('HG &lt;2&gt;');
    expect(m.html).not.toContain('HG <2>');
    expect(m.text).toContain('€19.50, was €100, 81% off at shop.test'.replace('81', String(Math.round(80.5))));
    expect(m.text).toContain('https://s/saved/alerts/#stop=k');
    expect(confirmMail('https://s', 't', ['Atoms']).text).toContain('when Atoms is discounted');
  });
});

describe('sale emails: the endpoint and the browser', () => {
  it('answers only our site, and only POST', async () => {
    const call = (init: any, path = '/signup') => worker.fetch(new Request(`https://w${path}`, init), env).then((r) => r.status);
    expect(await call({ method: 'GET' })).toBe(405);
    expect(await call({ method: 'POST', body: '{}', headers: { Origin: 'https://evil.test' } })).toBe(403);
    expect(await call({ method: 'POST', body: 'x', headers: { Origin: 'https://fullspectra.org' } })).toBe(400);
    expect(await call({ method: 'POST', body: '{"key":"x"}', headers: { Origin: 'https://fullspectra.org' } }, '/stop')).toBe(400);
  });
  it('unknown unsubscribe links are harmless', async () => {
    await subscribe('a@b.com');
    expect((await stop('0'.repeat(48), env))[0].success).toBe(true);
    expect(rows('subs')).toHaveLength(1);
  });
  it('remembers what the emails cover', () => {
    expect(parseAlerts('{bad')).toBeUndefined();
    const on = parseAlerts('{"cur":"USD","slugs":["a","b","<x>"]}')!;
    expect(on.slugs).toEqual(['a', 'b']);
    expect(alertsMatch(on, 'USD', ['b', 'a'])).toBe(true);
    expect(alertsMatch(on, 'EUR', ['b', 'a'])).toBe(false);
    expect(alertsMatch(on, 'USD', ['a', 'c'])).toBe(false);
  });
});
