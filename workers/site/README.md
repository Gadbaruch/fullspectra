# Moving the website to Cloudflare

**Why:** GitHub Pages allows 1 GB per site and isn't meant for commercial sites. On 29 Dec 2026 the built
site was 696 MB and 16,942 files. Cloudflare's free plan stops at 20,000 files, so it needs
**Workers Paid ($5 a month, 100,000 files)**.

**Ready:** `wrangler.toml` here, `public/_headers`, and a step in `.github/workflows/deploy.yml` that stays off
until the variable below is set. GitHub Pages keeps running until the last step, so nothing goes down.

Gad's steps:
1. Cloudflare dashboard: switch the account to Workers Paid.
2. Cloudflare dashboard: add the domain `fullspectra.org` (free plan). Check that the scan copied every record:
   the four GitHub `A` records, `www`, both `privateemail.com` MX records, and the two `TXT` records
   (Google verification, SPF). Email stops working if the MX records are missing.
   If the sale-email records for `mail.fullspectra.org` are already at Namecheap, check those were copied too.
3. Cloudflare dashboard → API Tokens: make one from the "Edit Cloudflare Workers" template. In the GitHub repo,
   add it as the **secret** `CLOUDFLARE_API_TOKEN`, and the account ID as the **variable** `CLOUDFLARE_ACCOUNT_ID`.
   Every deploy now also goes to Cloudflare.
4. Namecheap: change the domain's nameservers to the two Cloudflare gives you.

Then Claude: check the Cloudflare copy, uncomment `routes` in `wrangler.toml` (this moves the domain over),
QA the live site, turn off GitHub Pages, and update the privacy page (it names GitHub as the host).
