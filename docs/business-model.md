# Business model: the guide, not a smaller KVR

From an /office-hours session with Gad on 8 Dec 2026. Status: **approved direction**, not yet built.
Mode: side project that pays. Stage: live, little traffic, 703 listings.

## The problem we solve
Gad's own: new music tools reach him on Instagram, he saves them to a collection, and forgets them. Discovery happens on social media; saving there is where tools go to be forgotten. KVR is good when you already know what you're looking for. Nobody does the other half well: **mobile, fun, discovery-first browsing with a memory**, built on comparison, Feels, ease of use, videos and context, without forum clutter.

## What we are not
A KVR clone. KVR already has the catalogue (20+ years), categories and filters, product pages, a marketplace with deals, and forums. On product-name searches ("Serum") a new domain loses to KVR, Plugin Boutique, developers' sites, YouTube and Reddit for years, whatever the design. **Listing count is not a goal**: the catalogue grows at full quality, with no target number.

## Positioning: the next generation
KVR was built for the forum generation: people who read long threads. The next wave of producers skims, watches, **asks an AI**, and uses tools that aren't plugins at all. Gad's view is that people already find plugins through AI assistants more than through Google. That decides the order of everything below, and we measure it (AI referrals vs search referrals).

- **Useful for AI comes first.** When someone asks ChatGPT, Claude, Perplexity or Google's AI "a free plugin that makes drums sound like old tape, works on iPad", the answer should come from Fullspectra with a link. KVR's forum-style pages are hard for machines to use; our listings are already structured data.
- **Broad definition of music software as the attention engine.** Web experiments, live coding (Strudel, TidalCycles, Sonic Pi, Glicol, Orca), tools for building your own plugins and instruments (JUCE, Cmajor, SuperCollider), AI models (Demucs) and new kinds of tools. They're mostly free, so they earn no commission, but they're what gets shared on Hacker News, Reddit and Discord and linked from blogs. Those links lift the whole domain, which helps the commercial pages rank and get cited. They also attract sponsors who want early adopters.
- **Less reading.** Video and sound first, short "What sets it apart" lines, visual side-by-side comparisons, the goal and budget step, short scannable guides.
- **Why it gets stronger over 3 years:** more people make music with code and AI, tools multiply and vanish faster, and finding the right one gets harder. Curation, memory (Watch) and being the source AIs use all gain value.

### Being the source AIs use (in order, all near €0)
1. **Machine-readable pages:** schema.org `SoftwareApplication` markup on every listing (price, OS, category, ratings never), clear one-paragraph summaries, stable URLs, sitemap.
2. **Open doors for AI crawlers:** allow the major AI search crawlers in robots.txt (decide crawler by crawler: search/answer bots in, training-only bots Gad's call).
3. **`llms.txt`** plus a **public JSON feed** of all listings (facts, Feels, prices, alternatives, links), rebuilt with the site.
4. **A Fullspectra MCP server** (a standard connector assistants can query directly): search by Feels, budget, goal, runs on; get alternatives and current sale prices. It reads the same static JSON, so hosting stays near free.
5. **Measure:** referrals from chatgpt.com, perplexity.ai, claude.ai, gemini and copilot, next to Search Console. Ask Watch subscribers "how did you find us?". Check monthly which assistants cite us for a fixed set of test questions.

On-site AI search (type a sentence, get filters) comes later and only if cost stays inside €0–50/month; being the source for other people's AIs comes first.

## Where we win
1. **Answers in AI assistants** (see above).
2. **Searches by need, not by name.** "Plugins for lo-fi", "free alternative to X", "X vs Y", "plugin for tape wobble", how-to guides. The competition there is publishers (Bedroom Producers Blog, MusicRadar, Attack, Sweetwater's blog) and Reddit threads, not KVR. Our edge: lists built on structured data (Feels, prices, formats, live sales, alternatives) stay current, while "best of 2024" articles go stale. The same pages are what AIs quote.
3. **Gad's voice.** Lists and guides signed by a working producer carry the first-hand experience Google and AI answers reward. They can't be mass-produced: Claude drafts from the data, Gad adds the judgement and signs.
4. **A memory.** Watch a tool, get told when it goes on sale. This is a reason to come back that KVR doesn't offer.
5. **The widest definition of music software**, including the new and weird tools nobody else covers.

## Start from the visitor: what you make, what you need, what you can spend
KVR's menu mixes categories with popularity lists, awards, compatibility and host formats (Kontakt, HALion), buries software among soundware (presets and loops are well over half of its 34.3k entries), and has no visible budget filter. Our tree, Feels and price/level sliders are already the better skeleton. The step beyond it: **begin with the person, not the catalogue.**

**Ask, optionally, in one light step** (skippable, remembered in the browser, no account):
- **What music do you make?** Lo-fi, techno, ambient, hip-hop, film, pop, experimental… (maps to Feels and shelves).
- **What are you after right now?** Better mixes, get out of a block, a new workflow, a new sound, learn the basics, play live, make music on my phone. Each goal maps to shelves and Feels (e.g. "out of a block" → generative, randomising, toys, odd instruments; "better mixes" → EQ, dynamics, metering, plus a mixing guide).
- **What's your budget?** Free, under €50, under €150, no limit.
- (Already supported by data: your level and what you run on.)

**What the answers change:**
- The home page and shelves sort and filter for you ("For your lo-fi, under €50"), with free tools first when the budget is low.
- **Budget setups**: signed lists like "A €0 / €100 / €300 lo-fi setup", re-priced nightly from live prices.
- **Cheaper alternatives** on every paid listing: same Feels for less, free tools in the same direction, on sale now under your budget.
- **Goal pages** that also work for search: "plugins to get out of a creative block", "free mixing tools for beginners", "phone music apps for sketching ideas".
- **Watch with a price**: "tell me when this drops under €50", feeding sale alerts and affiliate.
- The answers (stored only in the browser, or with the email when someone Watches) tell us what our visitors want, which makes sponsors and the newsletter more valuable.

Rules: answers never change what a listing says, only what we show first. Never required to browse.

## Page types (all factual, except signed lists)
- Listings (as now).
- **X alternatives**: same shelf, most shared Feels (data exists).
- **X vs Y**: facts side by side (price, formats, runs on, Feels, What sets it apart, level). No winner.
- **Feels pages**: "tape wobble plugins", "granular for ambient".
- **Free X** pages.
- **Signed editorial lists and compilations**: "Essential plugins for lo-fi producers", "What I saved from Instagram this month". **These may say "best"** because they're an opinion with a name on it. Keyword tags stay quality-free (hard rule unchanged).
- **Guides and educational material** for all levels, in Gad's voice, linking into listings.

## Money, in order
1. **Affiliate links, disclosed**, on store buttons, lists and sale alerts: Plugin Boutique, developers' own programmes, Apple. Affiliate status never changes order, ranking or what gets listed. Links still go straight to official stores (no `/go/` redirect needed; the networks track clicks).
2. **Watch + sale alerts.** People pick what they want; the nightly price job already knows when it's on sale. Every alert reaches someone who is ready to buy, so affiliate links convert better than a random visit.
3. **Sponsors**: the newsletter, clearly marked featured slots, sponsored lists. Start once the list is worth paying for (about 1,000 engaged subscribers).
4. **Gad's own products** (presets, packs, tools) later, once the brand carries them.

**Not now:** ads (low pay, spoil the design); cross-developer bundles or reselling (makes us a store: keys, EU VAT, refunds; BundleHunt and VSTBuzz already do it). The later, store-free version is **curated setups**: a must-have kit for a type of producer, each item linking to its official store.

## First version
**Watch + sale alerts + affiliate links + the first signed list.**
- A Watch button on each listing: enter an email, no account; watched tools also kept in the browser. When the nightly price job sees a sale, the subscriber gets an email. Check whether Kit's free plan can tag subscribers per tool and send these alerts; otherwise choose the cheapest provider that can.
- Affiliate links on store buttons, plus a disclosure line in the footer and next to the buttons.
- Alternatives and X vs Y pages generated from existing data.
- **AI-readable first:** schema.org markup, AI crawlers allowed, `llms.txt`, the public JSON feed. The MCP server follows soon after.
- Google Search Console and AI-referral tracking set up; **impressions and clicks per page type decide what to scale** (this replaces the dropped click counting).

Then: a mobile, video-first discovery feed, a side-by-side compare view, and a shelf with accounts (Supabase, as already planned). Instagram reels by Gad whenever there's time; they send people to Watch buttons.

## Success in ~3 months
- Search Console: non-branded impressions growing month on month; alternatives, vs and list pages getting clicks.
- At least 200 emails from Watch or the newsletter, and some people watching more than one tool.
- First affiliate commission tracked from a sale alert.
- AI assistants citing Fullspectra for at least a few of our monthly test questions, and AI referrals measurable and growing.

## Open questions
- Which affiliate programmes accept a small new site, and what their terms allow (e.g. Plugin Boutique's feed is licensed for promoting their store; developers may prefer direct links).
- Can the email provider send per-tool alerts on the free plan?
- How many signed lists and guides Gad can realistically write per month.
- How to show in the design that signed lists are opinion while listing pages stay neutral.

## Assignment
Open your Instagram saved collection tonight. Write down every music tool in it, mark which ones Fullspectra already lists, and pick 5–10 to become the first signed list: "Tools I saved from Instagram and why." Tools we don't list yet go to the listing skill. In the same sitting, apply to the Plugin Boutique affiliate programme and read its terms. That list is the product in miniature: discovery, memory, your taste, and a place to earn.
