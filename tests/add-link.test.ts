import { describe, it, expect } from 'vitest';
// @ts-expect-error plain JS worker module
import { normaliseLink } from '../workers/flags/src/add.js';

describe('+ Add a tool: link checks', () => {
  it('cleans tracking and accepts bare domains', () => {
    expect(normaliseLink('https://www.maker.com/synth?utm_source=ig&igsh=abc&v=2#top').link).toBe('https://www.maker.com/synth?v=2');
    expect(normaliseLink('maker.com/thing').link).toBe('https://maker.com/thing');
  });
  it('flags social posts so a name is asked for', () => {
    expect(normaliseLink('https://www.instagram.com/p/XYZ/?igsh=1').social).toBe(true);
    expect(normaliseLink('https://github.com/a/b').social).toBe(false);
  });
  it('refuses junk, private addresses, shorteners and our own site', () => {
    for (const bad of ['', 'javascript:alert(1)', 'ftp://x.com', 'http://localhost:3000', 'http://192.168.1.1/', 'http://[::1]/', 'https://user:pw@x.com', 'nodot']) {
      expect(normaliseLink(bad).error, bad).toBeTruthy();
    }
    expect(normaliseLink('https://bit.ly/abc').error).toBe('short');
    expect(normaliseLink('https://fullspectra.org/tools/x/').error).toBe('own');
    expect(normaliseLink('https://x.com/' + 'a'.repeat(600)).error).toBe('link');
  });
});

// @ts-expect-error plain JS worker module
import { handleAdd } from '../workers/flags/src/add.js';

describe('+ Add a tool: relay', () => {
  const realFetch = globalThis.fetch;
  const mkEnv = () => {
    const store = new Map<string, string>();
    return {
      TURNSTILE_SECRET: 's', CURATOR_KEY: 'c'.repeat(48), IP_SALT: 'salt',
      ADDS: { get: async (k: string) => store.get(k) ?? null, put: async (k: string, v: string) => void store.set(k, v) },
      ADD_LIMIT: { limit: async () => ({ success: true }) },
    };
  };
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
  const req = new Request('https://relay/add', { method: 'POST', headers: { 'CF-Connecting-IP': '1.2.3.4' } });
  const setup = (tsOk = true) => {
    const issues: any[] = [];
    globalThis.fetch = (async () => new Response(JSON.stringify({ success: tsOk, hostname: 'fullspectra.org' }))) as any;
    const gh = async (path: string, init: any = {}) => {
      if (path.startsWith('/issues?')) return new Response(JSON.stringify(issues));
      if (path === '/issues') { const b = JSON.parse(init.body); issues.push({ ...b, number: issues.length + 1, labels: b.labels.map((name: string) => ({ name })) }); return new Response('{"number":1}'); }
      if (path.endsWith('/labels')) { const n = Number(path.split('/')[2]); issues[n - 1].labels.push({ name: 'curator' }); return new Response('[]'); }
      return new Response('{}');
    };
    return { issues, gh };
  };
  const call = async (env: any, gh: any, b: any) => (await handleAdd(b, req, env, json, gh)).json();

  it('refuses without a valid bot check', async () => {
    const { gh, issues } = setup(false);
    expect(await call(mkEnv(), gh, { url: 'https://maker.com/x', token: 't' })).toMatchObject({ error: 'bot' });
    expect(await call(mkEnv(), gh, { url: 'https://maker.com/x' })).toMatchObject({ error: 'bot' });
    expect(issues).toHaveLength(0);
    globalThis.fetch = realFetch;
  });
  it('files one issue per link; repeats change nothing; curator labels it', async () => {
    const { gh, issues } = setup();
    const env = mkEnv();
    expect(await call(env, gh, { url: 'https://maker.com/x?utm_source=a', token: 't' })).toEqual({ success: true });
    expect(await call(env, gh, { url: 'https://maker.com/x', token: 't' })).toMatchObject({ success: true, duplicate: true });
    expect(issues).toHaveLength(1);
    expect(issues[0].labels.map((l: any) => l.name)).toEqual(['add', 'public']);
    expect(issues[0].body).toContain('~~~text\nhttps://maker.com/x\n~~~');
    await call(env, gh, { url: 'https://maker.com/x', token: 't', key: 'c'.repeat(48) });
    expect(issues[0].labels.map((l: any) => l.name)).toContain('curator');
    globalThis.fetch = realFetch;
  });
  it('caps a visitor per day, but not the curator; needs a name for social posts', async () => {
    const { gh, issues } = setup();
    const env = mkEnv();
    for (let i = 0; i < 10; i++) expect((await call(env, gh, { url: `https://maker.com/${i}`, token: 't' })).success).toBe(true);
    expect(await call(env, gh, { url: 'https://maker.com/11', token: 't' })).toMatchObject({ error: 'rate' });
    expect((await call(env, gh, { url: 'https://maker.com/12', token: 't', key: 'c'.repeat(48) })).success).toBe(true);
    expect(await call(env, gh, { url: 'https://instagram.com/p/x', token: 't', key: 'c'.repeat(48) })).toMatchObject({ error: 'hint' });
    expect(issues).toHaveLength(11);
    env.ADD_LIMIT.limit = async () => ({ success: false });
    expect(await call(env, gh, { url: 'https://maker.com/13', token: 't', key: 'c'.repeat(48) })).toMatchObject({ error: 'rate' });
    globalThis.fetch = realFetch;
  });
});
