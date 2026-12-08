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

// Analytics: Plausible (cookieless, EU-hosted; no consent banner needed). In Plausible, add the site
//   fullspectra.org, then copy the script URL from its install snippet (https://plausible.io/js/pa-….js)
//   → PUBLIC_PLAUSIBLE_SCRIPT. Without it, no analytics code is loaded at all.
//   Events sent (see Base.astro): Search {q, results}, Outbound {slug, kind, host}. The agent loop
//   reads them weekly with scripts/agent/usage.ts (needs PLAUSIBLE_API_KEY, never in the repo).
export const PLAUSIBLE_SCRIPT = import.meta.env.PUBLIC_PLAUSIBLE_SCRIPT as string | undefined;
