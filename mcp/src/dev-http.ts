// Local HTTP server for testing the remote transport (e.g. with MCP Inspector):
//   node mcp/src/dev-http.ts   → http://localhost:8787/mcp
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { handleHttp } from './http.ts';
import { feedLoader, type FeedLoader } from './server.ts';
import type { Feed } from './tools.ts';

const src = process.env.FULLSPECTRA_FEED ?? 'https://fullspectra.org/api/listings.json';
const load: FeedLoader = /^https?:\/\//.test(src) ? feedLoader(src) : () => readFile(src, 'utf8').then((t) => JSON.parse(t) as Feed);
const port = Number(process.env.PORT ?? 8787);

createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  const r = await handleHttp(
    new Request(`http://localhost:${port}${req.url}`, { method: req.method, headers: req.headers as HeadersInit, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method!) ? undefined : Buffer.concat(chunks) }),
    load,
  );
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.error(`Fullspectra MCP (HTTP) on http://localhost:${port}/mcp, feed: ${src}`));
