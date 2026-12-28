// PostHog access for the agent's visitor scripts (usage.ts, visits.ts).
// Needs a PostHog *personal* API key with the "query:read" scope, in $POSTHOG_API_KEY or the keychain:
//   security add-generic-password -a fullspectra -s posthog-api -w '<phx_… key>'
// Project id: $POSTHOG_PROJECT_ID, else the only project the key can see, else the one named
// "Fullspectra". Never guesses between several: Gad's account also holds his personal site.
// A key limited to one project can't list projects (403): then it reads that project ("@current").
// Without a key it prints "analytics off" and exits 0, so runs don't fail before Gad sets it up.
import { execFileSync } from 'node:child_process';

const API = process.env.POSTHOG_API ?? 'https://eu.posthog.com';

function apiKey(): string | undefined {
  if (process.env.POSTHOG_API_KEY) return process.env.POSTHOG_API_KEY;
  try {
    return execFileSync('security', ['find-generic-password', '-a', 'fullspectra', '-s', 'posthog-api', '-w'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || undefined;
  } catch { return undefined; }
}
const key = apiKey();
if (!key) { console.log('analytics off (no POSTHOG_API_KEY / keychain item posthog-api); nothing written'); process.exit(0); }
const auth = { authorization: `Bearer ${key}`, 'content-type': 'application/json' };

let project = process.env.POSTHOG_PROJECT_ID;
if (!project) {
  const r = await fetch(`${API}/api/projects/`, { headers: auth, signal: AbortSignal.timeout(30_000) });
  const text = await r.text();
  if (r.status === 403 && text.includes('organization_access_required')) project = '@current';
  else if (!r.ok) throw new Error(`PostHog projects ${r.status}: ${text.slice(0, 300)}`);
  else {
    const all = (JSON.parse(text) as { results: { id: number; name: string }[] }).results;
    const pick = all.length === 1 ? all[0] : all.filter((p) => /fullspectra/i.test(p.name));
    const one = Array.isArray(pick) ? (pick.length === 1 ? pick[0] : undefined) : pick;
    if (!one) throw new Error(`PostHog: can't tell which project is Fullspectra (${all.map((p) => `${p.id} "${p.name}"`).join(', ') || 'none visible'}). Name it "Fullspectra" or set POSTHOG_PROJECT_ID.`);
    project = String(one.id);
  }
}

/** One SQL (HogQL) query → rows. Only our own fixed queries; no visitor text is ever put into SQL. */
export async function sql(query: string): Promise<unknown[][]> {
  for (let left = 2; ; left--) {
    const r = await fetch(`${API}/api/projects/${project}/query/`, {
      method: 'POST', headers: auth,
      body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }),
      signal: AbortSignal.timeout(60_000),
    });
    if (r.ok) return ((await r.json()) as { results: unknown[][] }).results;
    const text = (await r.text()).slice(0, 300);
    // Busy or cancelled on their side: these are read-only, so wait and ask again (twice at most).
    if (left === 0 || !(r.status === 429 || r.status >= 500)) throw new Error(`PostHog query ${r.status}: ${text}`);
    await new Promise((ok) => setTimeout(ok, (3 - left) * 5000));
  }
}
// Not people: the agent's own QA in the Claude app (the site stops sending these, see Analytics.astro;
// this drops older ones), its 375×812 phone emulation (reports as Chrome on Android), and headless
// crawlers, which keep the default 800×600 screen.
export const NOT_PEOPLE = `coalesce(properties.$browser, '') != 'Claude'
  AND NOT (properties.$screen_width = 800 AND properties.$screen_height = 600)
  AND NOT (properties.$os = 'Android' AND properties.$screen_width = 375 AND properties.$screen_height = 812)`;

// Likely bots: counted and reported, but apart from people. The site can't see a user agent (cookieless
// mode drops it), so this goes by screen size and behaviour; it's an estimate, not proof.
// - "linux-1364": Chrome on Linux at 1364×1024, seen in ~20 time zones. Always a bot.
// - "square-screen": a desktop with an odd, almost square screen (1374×1292…) that no monitor has, came
//   from nowhere and never clicked out or played a demo.
// Programs that read pages without running JavaScript (most AI assistants' own page readers, GPTBot…)
// never reach PostHog at all, so they are in neither group.
const W = 'toFloat(properties.$screen_width)', H = 'toFloat(properties.$screen_height)';
const REAL_MONITORS = [[1280, 1024], [1024, 768], [1152, 864], [1280, 960], [1400, 1050], [1600, 1200], [1920, 1440], [2048, 1536], [1366, 1024]]
  .map(([w, h]) => `(${W} = ${w} AND ${H} = ${h})`).join(' OR ');
const SQUARE = `(properties.$os IN ('Mac OS X', 'Windows', 'Linux') AND ${W} / ${H} >= 0.8 AND ${W} / ${H} < 1.45 AND NOT (${REAL_MONITORS}))`;
const LINUX_1364 = `(properties.$os = 'Linux' AND ${W} = 1364 AND ${H} = 1024)`;
/** Where a visit came from. ChatGPT often hides the referrer but tags its links. */
export const SOURCE = `if(properties.$current_url LIKE '%utm_source=chatgpt.com%', 'chatgpt.com', properties.$referring_domain)`;
/** SQL: one row per likely bot, [distinct_id, kind]. */
export const BOTS = `SELECT distinct_id, if(countIf(${LINUX_1364}) > 0, 'linux-1364', 'square-screen') AS kind FROM events
  WHERE ${NOT_PEOPLE} GROUP BY distinct_id
  HAVING countIf(${LINUX_1364}) > 0 OR (countIf(${SQUARE}) > 0 AND countIf(event IN ('Outbound', 'Demo')) = 0
    AND countIf(coalesce(${SOURCE}, '$direct') NOT IN ('$direct', '', 'fullspectra.org', 'www.fullspectra.org')) = 0)`;
export const IS_BOT = `distinct_id IN (SELECT distinct_id FROM (${BOTS}))`;
/** Real visitors only: use this unless you are counting bots. */
export const PEOPLE = `${NOT_PEOPLE} AND NOT ${IS_BOT}`;
