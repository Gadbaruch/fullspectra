# Flag relay

The ⚑ Flag a problem control on listings and the `/report/` page POST here. The worker files each
flag as an issue in the private repo `Gadbaruch/fullspectra-flags` (one open issue per listing and
reason; repeats and details become comments). The daily "Fix Fullspectra flags" Claude run reads
and closes those issues.

- Deploy: `npx wrangler deploy` from this folder (free Workers plan).
- Secret: `npx wrangler secret put GITHUB_TOKEN`: a fine-grained GitHub token with access to
  `Gadbaruch/fullspectra-flags` only, permission Issues: read and write.
- The site finds the relay through the `PUBLIC_FLAG_ENDPOINT` Actions variable (the worker URL).
  Without it, flags fall back to Web3Forms email.

## + Add a tool (`/add`)

The **+** in the site header opens one box: paste a link. `src/add.js` files it as an issue labelled
`add` (+ `curator` or `public`) in the same repo; the scout task queues it (agent/tasks/scout.md, step 0).

Abuse protection: Origin check, honeypot, Cloudflare Turnstile verified server-side (widget
"fullspectra-add"), a burst limit of 4 per minute per IP (rate-limit binding `ADD_LIMIT`), link checks
(public http(s) only; no IPs, localhost, shorteners or our own site; social posts need a name), daily
caps in KV `ADDS` (10 per visitor, 120 public and 300 curator per day; IPs only as a salted daily
hash, expiring after 2 days), and one open issue per link.

Secrets (`npx wrangler secret put …`): `TURNSTILE_SECRET`, `CURATOR_KEY` (Gad's key, also in
`~/.config/fullspectra/curator-key.txt` on his Mac; opening `https://fullspectra.org/?curator=<key>`
once on a device makes its links go first), `IP_SALT`. The site needs the Actions variable
`PUBLIC_TURNSTILE_SITEKEY`.

## Producer interviewer (`/interview`)

`/interview/` on the site is a short chat with an AI interviewer (Claude Opus 5.5, effort low, prompt
cached, server-side refusal fallback). The script is `src/interview-script.js`. Finished interviews
become issues labelled `interview` (+ `producer`), with emails and phone numbers removed; the weekly
insights run (`agent/tasks/insights.md`) reads them.

Protection: Turnstile to start, `IV_LIMIT` burst limit (12 requests/minute per IP), 3 interviews per
visitor and 20 per site per day (KV `ADDS`), HMAC-signed history (secret `IV_SECRET`) so earlier
turns can't be forged, max 14 answers of 1,200 characters each.

Secrets: `ANTHROPIC_API_KEY` (Gad's Claude Console key; **set a monthly spend limit in the Console**)
and `IV_SECRET`. Without both, the endpoint answers `off` and the page says it isn't open yet.
Cost: roughly a few cents to ~$0.20 per interview on Opus 5.5; the daily cap bounds the worst case.
