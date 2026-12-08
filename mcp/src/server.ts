// MCP protocol (JSON-RPC 2.0) shared by the HTTP and stdio entry points. Stateless and read-only.
import { INSTRUCTIONS, TOOLS, ToolError, runTool, type Feed } from './tools.ts';

export const SERVER_INFO = { name: 'fullspectra', title: 'Fullspectra', version: '0.1.0', websiteUrl: 'https://fullspectra.org' };
export const PROTOCOL_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

export type FeedLoader = () => Promise<Feed>;
interface Msg { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> }

const ok = (id: Msg['id'], result: unknown) => ({ jsonrpc: '2.0', id, result });
const fail = (id: Msg['id'], code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

/** Handle one JSON-RPC message. Returns null for notifications (no reply). */
export async function handleMessage(msg: Msg, loadFeed: FeedLoader): Promise<object | null> {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return fail(msg?.id, -32600, 'Invalid request');
  }
  const isNotification = msg.id === undefined;
  if (isNotification) return null; // notifications/initialized, cancelled, …: nothing to do

  switch (msg.method) {
    case 'initialize': {
      const asked = String(msg.params?.protocolVersion ?? '');
      return ok(msg.id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      });
    }
    case 'ping':
      return ok(msg.id, {});
    case 'tools/list':
      return ok(msg.id, { tools: TOOLS.map(({ run: _run, ...t }) => t) });
    case 'tools/call': {
      const name = String(msg.params?.name ?? '');
      const args = (msg.params?.arguments ?? {}) as Record<string, unknown>;
      if (!TOOLS.some((t) => t.name === name)) return fail(msg.id, -32602, `Unknown tool "${name}"`);
      try {
        const feed = await loadFeed();
        const result = runTool(feed, name, args) as Record<string, unknown>;
        return ok(msg.id, { content: [{ type: 'text', text: JSON.stringify(result) }], structuredContent: result });
      } catch (e) {
        const text = e instanceof ToolError ? e.message : `Fullspectra data is unavailable right now (${(e as Error).message}).`;
        return ok(msg.id, { content: [{ type: 'text', text }], isError: true });
      }
    }
    case 'resources/list':
      return ok(msg.id, { resources: [] });
    case 'prompts/list':
      return ok(msg.id, { prompts: [] });
    default:
      return fail(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

/** Fetch the public feed, keep it in memory for `ttlMs`, and keep serving the last good copy if a refresh fails. */
export function feedLoader(url: string, ttlMs = 60 * 60 * 1000, fetchImpl: typeof fetch = fetch): FeedLoader {
  let cached: { feed: Feed; at: number } | null = null;
  let pending: Promise<Feed> | null = null;
  return async () => {
    if (cached && Date.now() - cached.at < ttlMs) return cached.feed;
    pending ??= (async () => {
      try {
        const r = await fetchImpl(url, { headers: { accept: 'application/json', 'user-agent': 'FullspectraMCP/0.1 (+https://fullspectra.org)' } });
        if (!r.ok) throw new Error(`feed HTTP ${r.status}`);
        const feed = (await r.json()) as Feed;
        if (!Array.isArray(feed.listings)) throw new Error('feed has no listings');
        cached = { feed, at: Date.now() };
        return feed;
      } catch (e) {
        if (cached) return cached.feed;
        throw e;
      } finally {
        pending = null;
      }
    })();
    return pending;
  };
}
