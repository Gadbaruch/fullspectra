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
