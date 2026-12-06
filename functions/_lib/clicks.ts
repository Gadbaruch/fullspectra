// Click counting behind a small interface, so the store can move (D1 → Supabase, KV, …)
// without touching the redirect. We store counts only: no IPs, no cookies, no user agents.

export interface Click { slug: string; target: string; day: string } // day = YYYY-MM-DD (UTC)

export interface ClickStore {
  record(c: Click): Promise<void>;
}

export class NoopClickStore implements ClickStore {
  async record() {}
}

export class D1ClickStore implements ClickStore {
  constructor(private db: D1Database) {}
  async record({ slug, target, day }: Click) {
    await this.db
      .prepare('INSERT INTO clicks (slug, target, day, count) VALUES (?1, ?2, ?3, 1) ON CONFLICT (slug, target, day) DO UPDATE SET count = count + 1')
      .bind(slug, target, day)
      .run();
  }
}

export function clickStore(env: { DB?: D1Database }): ClickStore {
  return env.DB ? new D1ClickStore(env.DB) : new NoopClickStore();
}

const BOT = /bot|crawl|spider|slurp|preview|fetch|monitor|curl|wget|python|headless/i;
export const isBot = (ua: string | null) => !ua || BOT.test(ua);
