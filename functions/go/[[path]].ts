// GET /go/<slug>[/]?to=<target>  →  302 to the developer (default) or a named store, counting the click.
import { clickStore, isBot } from '../_lib/clicks';

interface Env { ASSETS: Fetcher; DB?: D1Database }

export const onRequestGet: PagesFunction<Env> = async ({ request, env, params, waitUntil }) => {
  const parts = (Array.isArray(params.path) ? params.path : [params.path]).filter(Boolean);
  const slug = (parts[0] ?? '').toLowerCase();
  const url = new URL(request.url);
  const notFound = async () => {
    const page = await env.ASSETS.fetch(new URL('/404.html', url));
    return new Response(page.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  };
  if (!slug || parts.length > 1 || !/^[a-z0-9-]+$/.test(slug)) return notFound();

  const res = await env.ASSETS.fetch(new URL('/go/targets.json', url));
  if (!res.ok) return new Response('Link map unavailable', { status: 503 });
  const map = (await res.json()) as Record<string, Record<string, string>>;
  const targets = map[slug];
  if (!targets) return notFound();

  const want = url.searchParams.get('to') ?? 'dev';
  const target = targets[want] ? want : 'dev';
  const dest = targets[target];

  if (!isBot(request.headers.get('user-agent'))) {
    const day = new Date().toISOString().slice(0, 10);
    waitUntil(clickStore(env).record({ slug, target, day }).catch((e) => console.error('click store', e)));
  }

  return new Response(null, {
    status: 302,
    headers: { Location: dest, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'origin' },
  });
};
