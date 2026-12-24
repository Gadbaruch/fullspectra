// Instagram reader for the scout: `npm run instagram` (`-- --setup` once, `-- --check` to test access).
// Uses only Meta's official API (Business Discovery): recent public posts of named Business/Creator
// accounts. No scraping, no logging in, no feed, no ads. Accounts: agent/instagram.json plus every
// Instagram account linked in data/listings and data/developers.yaml.
// The token lives in the macOS keychain (account fullspectra, service meta-instagram). Without one it
// prints "instagram off" and exits 0. Captions and state go to ~/.fullspectra/instagram/, never the public repo.
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { errorKind, handle, handlesIn, newPosts, pick, type GraphError, type Post, type State } from './instagram-lib.ts';

const API = process.env.META_GRAPH_API ?? 'https://graph.facebook.com/v27.0';
const ROOT = new URL('../../', import.meta.url);
const DIR = process.env.FS_INSTAGRAM_DIR ?? join(homedir(), '.fullspectra', 'instagram');
const MAX_ACCOUNTS = 130;   // per run; two runs a day cover the whole list
const MAX_AGE_DAYS = 14;
const KEEP_DAYS = 120;
const PAUSE_MS = Number(process.env.FS_INSTAGRAM_PAUSE ?? 1000);
const SERVICE = 'meta-instagram';
const today = new Date().toISOString().slice(0, 10);

class ApiError extends Error { info: GraphError; constructor(info: GraphError) { super(info.message ?? 'unknown error'); this.info = info; } }

async function call(path: string, params: Record<string, string>, token?: string, post = false): Promise<{ data: any; usage: number }> {
  const q = new URLSearchParams(params);
  const r = await fetch(`${API}/${path}${post ? '' : `?${q}`}`, {
    method: post ? 'POST' : 'GET', body: post ? q : undefined,
    headers: token ? { authorization: `Bearer ${token}` } : {}, signal: AbortSignal.timeout(30_000),
  });
  const data: any = await r.json().catch(() => ({}));
  if (!r.ok || data.error) throw new ApiError(data.error ?? { message: `HTTP ${r.status}` });
  let usage = 0;
  try { usage = Math.max(0, ...Object.values(JSON.parse(r.headers.get('x-app-usage') ?? '{}')).map(Number)); } catch {}
  return { data, usage };
}

function savedToken(): string | undefined {
  if (process.env.META_INSTAGRAM_TOKEN) return process.env.META_INSTAGRAM_TOKEN;
  try {
    return execFileSync('security', ['find-generic-password', '-a', 'fullspectra', '-s', SERVICE, '-w'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || undefined;
  } catch { return undefined; }
}

/** Our own Instagram account, through the Facebook Page it is connected to. */
async function ownAccount(token: string): Promise<{ id: string; username: string }> {
  const { data } = await call('me/accounts', { fields: 'name,instagram_business_account{id,username}', limit: '100' }, token);
  const all = (data.data ?? []).map((p: any) => p.instagram_business_account).filter(Boolean);
  const want = process.env.META_INSTAGRAM_USER_ID;
  const mine = want ? all.filter((a: any) => a.id === want) : all.length === 1 ? all : all.filter((a: any) => /fullspectra/i.test(a.username ?? ''));
  if (mine.length !== 1) throw new Error(`can't tell which Instagram account is Fullspectra's (found: ${all.map((a: any) => a.username).join(', ') || 'none; is it a professional account connected to a Facebook Page?'})`);
  return mine[0];
}

const read = (me: string, account: string, token: string) =>
  call(me, { fields: `business_discovery.username(${account}){username,media.limit(12){id,caption,permalink,timestamp}}` }, token);

/** Reads one line without showing it. */
async function ask(label: string): Promise<string> {
  process.stdout.write(`${label}: `);
  const { stdin } = process;
  stdin.setRawMode(true); stdin.resume(); stdin.setEncoding('utf8');
  return new Promise((done) => {
    let s = '';
    const on = (chunk: string) => {
      for (const c of chunk) {
        if (c === '\u0003') { stdin.setRawMode(false); process.stdout.write('\n'); process.exit(130); }
        if (c === '\r' || c === '\n') { stdin.off('data', on); stdin.setRawMode(false); stdin.pause(); process.stdout.write('\n'); done(s.trim()); return; }
        s = c === '\u007f' ? s.slice(0, -1) : s + c;
      }
    };
    stdin.on('data', on);
  });
}

async function setup() {
  if (!process.stdin.isTTY) throw new Error('run --setup in a terminal: it asks for the app ID, app secret and token');
  console.log('What you paste is not shown. The app secret is used once and not saved.');
  const client_id = await ask('App ID');
  const client_secret = await ask('App secret');
  const fb_exchange_token = await ask('Token from the Graph API Explorer');
  const { data } = await call('oauth/access_token', { grant_type: 'fb_exchange_token', client_id, client_secret, fb_exchange_token }, undefined, true);
  if (!/^[A-Za-z0-9_|.-]+$/.test(data.access_token ?? '')) throw new Error('Meta returned no usable token');
  // Through stdin, so the token never shows up in the process list.
  execFileSync('security', ['-i'], { input: `add-generic-password -U -a fullspectra -s ${SERVICE} -w "${data.access_token}"\n`, stdio: ['pipe', 'ignore', 'inherit'] });
  if (savedToken() !== data.access_token) throw new Error('the token could not be saved in the keychain');
  console.log(`Saved in the keychain; lasts about ${Math.round((data.expires_in ?? 5184000) / 86400)} days.`);
  await check();
}

async function check() {
  const token = savedToken();
  if (!token) { console.log('instagram off (no token; run: npm run instagram -- --setup)'); return; }
  const me = await ownAccount(token);
  const { data } = await read(me.id, 'ableton', token);
  console.log(`OK: reading as @${me.username}; @ableton returned ${data.business_discovery?.media?.data?.length ?? 0} posts.`);
}

async function accounts(): Promise<string[]> {
  const cfg = JSON.parse(await readFile(new URL('agent/instagram.json', ROOT), 'utf8')) as { creators: string[]; skip: string[] };
  const dir = new URL('data/listings/', ROOT);
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md')).map((f) => new URL(f, dir));
  files.push(new URL('data/developers.yaml', ROOT));
  const linked = (await Promise.all(files.map((f) => readFile(f, 'utf8')))).flatMap(handlesIn);
  const skip = new Set(cfg.skip.map(handle));
  return [...new Set([...cfg.creators.map(handle).filter((h): h is string => !!h), ...linked])].filter((h) => !skip.has(h));
}

async function run() {
  const token = savedToken();
  if (!token) { console.log('instagram off (no token; Gad runs: npm run instagram -- --setup); nothing written'); return; }
  await mkdir(DIR, { recursive: true });
  const stateFile = join(DIR, 'state.json');
  let state: State = { seen: {}, checked: {}, unreadable: {} };
  try { state = { ...state, ...JSON.parse(await readFile(stateFile, 'utf8')) }; } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }

  const all = await accounts();
  const todo = pick(all, state, MAX_ACCOUNTS);
  const items: Post[] = [];
  const problems: string[] = [];
  let stopped: string | undefined;
  let done = 0;
  const me = await ownAccount(token);
  for (const a of todo) {
    try {
      const { data, usage } = await read(me.id, a, token);
      const posts = newPosts(a, data.business_discovery?.media?.data ?? [], state, MAX_AGE_DAYS);
      for (const p of posts) state.seen[p.id] = today;
      items.push(...posts);
      state.checked[a] = new Date().toISOString();
      delete state.unreadable[a];
      done++;
      if (usage >= 80) { stopped = `API use at ${usage}%`; break; }
    } catch (e) {
      const kind = e instanceof ApiError ? errorKind(e.info) : 'other';
      if (kind === 'token' || kind === 'permission' || kind === 'limit') { stopped = `${kind}: ${(e as Error).message}`; break; }
      if (kind === 'account') state.unreadable[a] = today;
      state.checked[a] = new Date().toISOString();
      problems.push(`@${a}: ${(e as Error).message}`);
    }
    await new Promise((r) => setTimeout(r, PAUSE_MS));
  }
  const cutoff = new Date(Date.now() - KEEP_DAYS * 864e5).toISOString().slice(0, 10);
  state.seen = Object.fromEntries(Object.entries(state.seen).filter(([, d]) => d >= cutoff));
  // Posts first: if this write fails, the state doesn't claim they were seen.
  await writeFile(join(DIR, 'new.json'), JSON.stringify({ generated: new Date().toISOString(), accounts: all.length, read: done, stopped, problems, items }, null, 1));
  await writeFile(stateFile, JSON.stringify(state));
  console.log(`${items.length} new posts from ${done} of ${all.length} accounts, ${problems.length} unreadable → ${join(DIR, 'new.json')}`);
  if (stopped) { console.error(`stopped early: ${stopped}`); process.exitCode = 1; }
}

const mode = process.argv[2];
try { await (mode === '--setup' ? setup() : mode === '--check' ? check() : run()); }
catch (e) { console.error(`instagram: ${(e as Error).message}`); process.exitCode = 1; }
