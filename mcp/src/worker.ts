// Cloudflare Workers entry (free tier). Deploy: see mcp/README.md.
import { handleHttp } from './http.ts';
import { feedLoader, type FeedLoader } from './server.ts';

interface Env { FEED_URL?: string }
let load: FeedLoader | null = null;

export default {
  fetch(req: Request, env: Env): Promise<Response> {
    load ??= feedLoader(env.FEED_URL ?? 'https://fullspectra.org/api/listings.json');
    return handleHttp(req, load);
  },
};
