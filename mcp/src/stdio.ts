// Local stdio entry for Claude Desktop, Claude Code and other MCP clients:
//   node mcp/src/stdio.ts
// FULLSPECTRA_FEED can point at another feed URL or a local file (e.g. dist/api/listings.json).
import { createInterface } from 'node:readline';
import { readFile } from 'node:fs/promises';
import { handleMessage, feedLoader, type FeedLoader } from './server.ts';
import type { Feed } from './tools.ts';

const src = process.env.FULLSPECTRA_FEED ?? 'https://fullspectra.org/api/listings.json';
const load: FeedLoader = /^https?:\/\//.test(src)
  ? feedLoader(src)
  : (() => {
      let feed: Promise<Feed> | null = null;
      return () => (feed ??= readFile(src, 'utf8').then((t) => JSON.parse(t) as Feed));
    })();

const out = (m: unknown) => process.stdout.write(JSON.stringify(m) + '\n');
const rl = createInterface({ input: process.stdin });
rl.on('line', async (line) => {
  if (!line.trim()) return;
  let msg: unknown;
  try {
    msg = JSON.parse(line);
  } catch {
    out({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    return;
  }
  const msgs = Array.isArray(msg) ? msg : [msg];
  const replies = (await Promise.all(msgs.map((m) => handleMessage(m, load)))).filter(Boolean);
  if (replies.length) out(Array.isArray(msg) ? replies : replies[0]);
});
