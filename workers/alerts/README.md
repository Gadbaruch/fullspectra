# Sale emails ("Get notified")

Behind the **Get notified** button on `/saved/`. A visitor gives an email there; we send one
confirmation email; once they click it, a daily job emails them when a tool on their list goes on sale.

- **What counts as a sale** is decided by the site (`saleFor()`), published in `/saved/watched.json`.
  This worker only compares it with what each person has already been told.
- **At most one email a day** per person. A sale already on at sign-up isn't news. A sale that
  disappears for under a week and returns, or gets a little cheaper (under 5%), isn't either.
- **Stored** (D1 database): email, currency, tools, sales already told. Unconfirmed sign-ups stop working after
  2 days and are deleted by the next morning's run; unsubscribing deletes the row. No IP addresses. Schema: `schema.sql`.
- **Links wait for a click** on `/saved/alerts/`, because mail scanners open links. Mail apps' own
  unsubscribe button posts straight to `/stop?k=…`.
- **Against abuse:** Origin check, honeypot, Turnstile, 5 tries a minute per IP, 2 confirmation emails
  a day per address, 40 a day in total (`src/service.ts`).

## Setup

Done 29 Dec 2026: steps 2 and 3. Still to do: 1, 4 and 5.

1. Resend: add the domain `mail.fullspectra.org` (region: Ireland), add the DNS records it shows at
   the domain's registrar, leave open and click tracking off. Make an API key with *Sending access*, that domain only.
2. `npx wrangler d1 create fullspectra-alerts --jurisdiction eu` (stored in the EU; can't be changed later), put its id in `wrangler.toml`, then
   `npx wrangler d1 execute fullspectra-alerts --remote --file schema.sql`.
3. `npx wrangler deploy`, put the address it prints in `SELF` in `wrangler.toml`, deploy again.
4. `npx wrangler secret put RESEND_API_KEY` and `npx wrangler secret put TURNSTILE_SECRET` (the secret
   of the widget whose site key is `PUBLIC_TURNSTILE_SITEKEY`, "fullspectra-add"). Until both are set, sign-up answers `off`.
5. GitHub Actions variable `PUBLIC_SALE_ALERTS_ENDPOINT` = the worker's address, then run Deploy.
   The button and the privacy text appear together.

## Limits

Resend free: 100 emails a day, 3,000 a month; then $20 a month for 50,000 (checked 28 Dec 2026). When the
quota is used up the job stops and the next run carries on, so people get the email later, not never.
Each run sends at most 35 emails (free Workers plan); there are 12 runs a day.

Tests: `tests/alerts.test.ts`. Locally: `npx wrangler dev --test-scheduled` with `--var` for `SITE`,
`SELF`, `RESEND_URL` (a stand-in for the mail service) and Cloudflare's public Turnstile test keys.
