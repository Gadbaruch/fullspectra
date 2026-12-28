// Third-party form services. Both values are public by design (they end up in the page),
// so they live in `.env` / the host's environment variables as PUBLIC_*.
//
// Newsletter: Kit (free up to 10,000 subscribers). Create a form in Kit, copy its numeric id
//   from the form's embed code (…/forms/<id>/subscriptions) → PUBLIC_KIT_FORM_ID.
//   In the form's settings, set "After subscribing" → redirect to https://<your-domain>/subscribed/
// Suggest a tool: Web3Forms (free, 250 submissions/month) emails each suggestion to you.
//   Get an access key at web3forms.com with the inbox you want → PUBLIC_WEB3FORMS_KEY.
//
// Without a value, the form shows a friendly "opens soon" note instead of failing.
export const KIT_FORM_ID = import.meta.env.PUBLIC_KIT_FORM_ID as string | undefined;
export const WEB3FORMS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

// MCP server for AI assistants (mcp/, deployed separately, e.g. on Cloudflare Workers):
//   its public endpoint, like https://fullspectra-mcp.<account>.workers.dev/mcp → PUBLIC_MCP_URL.
//   When set, llms.txt tells assistants about it.
export const MCP_URL = import.meta.env.PUBLIC_MCP_URL as string | undefined;

// Flags (⚑ Flag a problem and /report/): the flag relay in workers/flags/ (a Cloudflare Worker that
//   files each flag as a GitHub issue in a private repo) → PUBLIC_FLAG_ENDPOINT, e.g.
//   https://fullspectra-flags.<account>.workers.dev. Without it, flags fall back to Web3Forms email.
export const FLAG_ENDPOINT = import.meta.env.PUBLIC_FLAG_ENDPOINT as string | undefined;

// Analytics: PostHog, EU cloud, free tier (1M events/month), cookieless: nothing is stored in the
//   visitor's browser, so no consent banner. In PostHog (eu.posthog.com): Settings → Project → turn on
//   "Cookieless server hash mode" (without it PostHog drops every event), then copy the Project API
//   key (phc_…, public by design) → PUBLIC_POSTHOG_KEY. Without it, no analytics code loads at all.
//   Events (src/components/Analytics.astro): $pageview, Search {q, results}, Outbound {slug, kind,
//   host}, Demo {slug}, Save / Unsave {slug}, Save all {from, tools}, Saved view, Saved share,
//   Alert signup {tools}, Alert confirm, Alert stop. The agent loop reads them with scripts/agent/usage.ts (personal API key with
//   query:read in the keychain, never in the repo).
export const POSTHOG_KEY = import.meta.env.PUBLIC_POSTHOG_KEY as string | undefined;
export const POSTHOG_HOST = (import.meta.env.PUBLIC_POSTHOG_HOST as string | undefined) ?? 'https://eu.i.posthog.com';

// "+ Add a tool" box (src/components/AddTool.astro): Cloudflare Turnstile site key (public by design;
//   widget "fullspectra-add" in Gad's Cloudflare account; its secret is a Worker secret on the flag relay)
//   → PUBLIC_TURNSTILE_SITEKEY. The + button shows only when this and PUBLIC_FLAG_ENDPOINT are set.
export const TURNSTILE_SITEKEY = import.meta.env.PUBLIC_TURNSTILE_SITEKEY as string | undefined;

// "Get notified" on /saved/ (src/components/SaleAlert.astro): the sale-email worker (workers/alerts/),
//   its address without a slash at the end → PUBLIC_SALE_ALERTS_ENDPOINT. Until this and
//   PUBLIC_TURNSTILE_SITEKEY are set, the button and its privacy text don't appear.
export const SALE_ALERTS_ENDPOINT = import.meta.env.PUBLIC_SALE_ALERTS_ENDPOINT as string | undefined;
