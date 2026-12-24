// Pure parts of the Instagram reader (tests/instagram.test.ts).
export interface Post { id: string; account: string; link: string; date: string; caption: string }
export interface State { seen: Record<string, string>; checked: Record<string, string>; unreadable: Record<string, string> }
export interface GraphError { code?: number; error_subcode?: number; message?: string }

const HANDLE = /^[a-z0-9._]{1,30}$/;
const NOT_ACCOUNTS = new Set(['p', 'reel', 'reels', 'tv', 'explore', 'stories', 'accounts', 'share']);
export const RETRY_DAYS = 30;
const days = (from: string, now: Date) => (now.getTime() - Date.parse(from)) / 864e5;

/** A lower-case handle that is safe to put in a Graph API field expression, or undefined. */
export function handle(raw: string): string | undefined {
  const h = raw.trim().replace(/^@/, '').toLowerCase();
  return HANDLE.test(h) && !NOT_ACCOUNTS.has(h) ? h : undefined;
}

/** Instagram accounts linked in a text (listing or developers file). */
export function handlesIn(text: string): string[] {
  const found = [...text.matchAll(/https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]+)/g)].map((m) => handle(m[1]));
  return [...new Set(found.filter((h): h is string => !!h))];
}

/** Who to read now: least recently checked first; unreadable accounts are tried again after 30 days. */
export function pick(all: string[], state: State, max: number, now = new Date()): string[] {
  return [...new Set(all)]
    .filter((h) => !state.unreadable[h] || days(state.unreadable[h], now) >= RETRY_DAYS)
    .sort((a, b) => (state.checked[a] ?? '').localeCompare(state.checked[b] ?? ''))
    .slice(0, max);
}

/** Posts from one reply that are recent and not seen before. */
export function newPosts(account: string, media: any[], state: State, maxAgeDays: number, now = new Date()): Post[] {
  return media
    .filter((m) => m?.id && m.permalink && m.timestamp && !state.seen[m.id] && days(m.timestamp, now) <= maxAgeDays)
    .map((m) => ({ id: m.id, account, link: m.permalink, date: String(m.timestamp).slice(0, 10), caption: String(m.caption ?? '').slice(0, 2200) }));
}

/** What an API error means: stop the run (token, permission, limit), or only skip this account. */
export function errorKind(e: GraphError): 'token' | 'permission' | 'limit' | 'account' | 'other' {
  if (e.code === 190 || e.code === 102) return 'token';
  if ([4, 17, 32, 613].includes(e.code ?? -1)) return 'limit';
  if (e.code === 110 || e.error_subcode === 2207013) return 'account';
  if (e.code === 10 || ((e.code ?? 0) >= 200 && (e.code ?? 0) < 300)) return 'permission';
  return 'other';
}
