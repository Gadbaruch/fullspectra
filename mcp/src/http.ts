// Streamable HTTP transport (stateless, JSON responses). Standard fetch Request/Response, so it runs on
// Cloudflare Workers, Deno Deploy, Bun or Node. Endpoint: POST /mcp.
import { handleMessage, SERVER_INFO, type FeedLoader } from './server.ts';

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, GET, OPTIONS',
  'access-control-allow-headers': 'content-type, accept, mcp-protocol-version, mcp-session-id, authorization',
  'access-control-expose-headers': 'mcp-protocol-version',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...CORS } });

export async function handleHttp(req: Request, loadFeed: FeedLoader): Promise<Response> {
  const url = new URL(req.url);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (url.pathname === '/' && req.method === 'GET') {
    return json({ ...SERVER_INFO, mcp_endpoint: new URL('/mcp', url).toString(), transport: 'streamable-http', docs: 'https://fullspectra.org/llms.txt' });
  }
  if (url.pathname !== '/mcp') return json({ error: 'Not found. The MCP endpoint is /mcp.' }, 404);
  if (req.method === 'GET') return new Response('This server does not offer an SSE stream; POST JSON-RPC to /mcp.', { status: 405, headers: { allow: 'POST, OPTIONS', ...CORS } });
  if (req.method === 'DELETE') return new Response(null, { status: 405, headers: { allow: 'POST, OPTIONS', ...CORS } }); // stateless: no sessions to end
  if (req.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST, OPTIONS', ...CORS } });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);
  }
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map((m) => handleMessage(m, loadFeed)))).filter(Boolean);
    return out.length ? json(out) : new Response(null, { status: 202, headers: CORS });
  }
  const out = await handleMessage(body as never, loadFeed);
  return out ? json(out) : new Response(null, { status: 202, headers: CORS });
}
