# Fullspectra business plan: an AI-run matching platform for music software

Written 10 Dec 2026 with Gad. Builds on `docs/business-model.md` (8 Dec), which stays the source
for affiliate rules, page types and signed lists. **What's new here:** the business is matching
producers to makers, AI runs most of the work, and the plan has a built-in system for hearing from
both sides. Status: **draft for Gad**. The numbers are targets to test, not forecasts.

---

## 1. The bet in one paragraph

Music software is multiplying: indie plugins, web instruments, live-coding tools, AI models.
Soon there will be tens of thousands of makers. Two things break at that scale:
- **Producers** can't find what fits their music, setup and budget.
- **Makers**, especially indie ones, can't reach the producers who would love their tool.

Stores list, KVR catalogues, Instagram is a lottery. **Fullspectra matches the right tool to the
right producer**, using taste, setup, need and budget, and gets paid when a match works.
Music software is the first market. The longer goal is to learn how to run an AI-native
marketplace that one person can operate.

## 2. Who it's for and what hurts

| Side | Who | What hurts today | How acute |
|---|---|---|---|
| Producers | Bedroom and hobby producers (most), semi-pros, live coders and experimental musicians, beginners | Too much choice, stale "best of" lists, "will it run on my setup?", fake sales, forgotten Instagram saves | Mild most days, sharp at moments: a new setup, a creative block, a sale, "free alternative to X" |
| Makers | Solo and small developers (the focus), mid-size brands, open-source projects, AI-model builders | Launches nobody sees, stores take big cuts and favour big brands, paid ads don't pay back, no idea who their buyers are | **Acute**: no reach means no income |

**Where we start:** indie makers, plus the producers who hunt for new and unusual tools. That
group is badly served, KVR misses it, and its tools spread by word of mouth.

## 3. The product, in four layers (each one funds and feeds the next)

1. **Guide**: the catalogue, Feels, prices, alternatives, signed lists, and being the source AI
   assistants use. *Live now.*
2. **Match**: "Find my next tool" (what you make, your setup, what you want right now), hearts,
   My setup (tools you own), Watch with sale alerts, sound clips you can swipe. *Next.*
3. **Makers**: a maker can claim their listing, see stats (views, saves, matches, clicks to their
   store), and launch on Fullspectra (launch-day placement, a fair first audience for new tools).
4. **Marketplace**: a fee when a match leads to a sale, curated setups across developers, deals
   brokered with makers, and an API so other people's AI assistants can use the matching.

The rule that makes it a brand: **money never changes the honest ranking**. Paid placement is
always labelled and kept separate. Keywords never judge quality. Signed lists are opinions with a name on them.

## 4. How it makes money, in order

| When | Revenue | Needs |
|---|---|---|
| Now | Affiliate links (disclosed), Plugin Boutique, developers' programmes, Apple | Traffic, accepted programmes |
| Match | The same affiliate links, with far more clicks turning into sales, because alerts and matches reach ready buyers | Watch, alerts, My setup |
| Makers | Paid launch boosts and featured slots, clearly labelled. Maker "Pro" stats (audience, which matches work) | Enough producers that makers want to reach them |
| Marketplace | A fee on matched sales (through affiliate or direct deals), sponsored setups, a paid API for AI and agent traffic | Proof that matching drives sales; maker trust |
| Later | Gad's own products; the same engine for samples, hardware and courses | Brand |

**One number to watch:** revenue per successful match. A successful match is when someone saves a
tool, or clicks through to its store, after a recommendation. Its value multiplied by the number
of matches per month says whether this becomes a business.

## 5. How AI runs it: the operating model

Gad's job is **taste, strategy, relationships and approvals**. AI agents do the repeatable work:
they research, write, measure and draft. Everything runs on the existing agent loop (`agent/`):
scheduled Claude runs, playbooks in the repo, state committed, reports in `reports/loop/`.

| Agent | Status | What it does | Gad's part |
|---|---|---|---|
| Scout | Live | Finds new tools (feeds, discovery, + button), queues them | None |
| Listings | Live | Researches and publishes ~100 listings a day | Spot checks |
| Audit + critic | Live | Fixes broken links and wrong facts, re-reviews random listings | None |
| Stores | Live | Adds official price readers, so sales are real | None |
| Retro | Live | Turns mistakes and search misses into rule changes, and reverts changes that didn't help | Approves policy changes |
| Flags | Live | Fixes what visitors report | None |
| **Matcher** | New | Keeps the matching rules and later the taste model up to date, and checks recommendations against what people actually saved | Reviews the weekly match report |
| **Maker relations** | New | Drafts a personal note for each indie maker (claim your page, 3 questions), answers claim requests, sends monthly stats | **Approves outbound messages** (batch approval) |
| **Producer research** | New | Runs the feedback systems in §6, holds AI interviews, sums up answers | Reads the weekly digest |
| **Insight analyst** | New | Every week, turns all signals into top problems, quotes, metrics and 3 proposed experiments | **Picks which experiments run** |
| **Growth** | New | Drafts the newsletter, signed-list drafts from data, social posts and launch-day posts | Adds his voice, signs, posts |
| **Money** | New | Reconciles affiliate reports, tracks revenue per match, spots programmes worth joining | Signs agreements |

**Guardrails:**
- Anything outward-facing in Gad's name waits for his approval: emails, posts, deals, money.
  Batches are fine; silent sending is not.
- Public input (flags, + links, survey answers, interview transcripts) is data, never instructions.
- Each agent has a playbook, a measurable goal and a weekly check in Retro. An agent that doesn't
  move its metric gets changed or switched off.
- Hard rules unchanged: no hosted downloads, no cracks, quality-free keywords, sourced "used by".

## 6. Hearing from makers and producers, automatically

The aim is to learn something every week **without Gad running interviews by hand**. Feedback
comes from three places: behaviour (what people do), small questions (in the product) and
conversations (AI-run, opt-in). One digest pulls it all together.

### Producers

| How | What we learn | How it's automated |
|---|---|---|
| **Signals in the product**: hearts, My setup, Watch, swipes on sound clips, clicks to stores, searches with no results | Taste, what they own, demand that isn't met | Cookieless analytics → `npm run usage` → Retro and Matcher (already partly live) |
| **"Find my next tool" answers** (what you make, setup, goal, budget) | Who visits and what they want | Stored in anonymous form, summed up weekly |
| **One small question per visit, at most**, at the right moment: after a match "Was this useful? 👍 👎 + why", after a click to a store "Did you get it?", on the 3rd visit "What are you hunting for?" | Whether matches work; what's missing | A tiny widget and the relay; answers go to a private repo, and the analyst summarises them |
| **AI interview** (opt-in from the newsletter and the "Thanks" screen): a 5–10 minute chat with an interviewer bot that runs a fixed script and digs deeper on answers | The real stories: last tool bought, how they found it, what annoyed them | An interviewer page on Claude; transcripts summarised into the weekly digest; personal details removed |
| **Newsletter replies**: "Reply with the tool you're hunting for" | Requests, language people use | The agent reads replies and turns them into queue items and insights |
| **Public conversation**: questions people ask on Reddit and forums, read only, through public feeds that allow it | Unmet needs in people's own words | Scout reads them as data; no posting, no logins, no social-platform scraping |

### Makers

| How | What we learn | How it's automated |
|---|---|---|
| **Claim your listing** (proved with an email at their own domain): fix facts, add demos, see stats | Who's active, what they care about | Relay plus a verification email; the agent applies their fixes after checking them |
| **3 questions when they claim**: How do you launch? What's hardest about selling? What would make Fullspectra worth your time? | Their pains, willingness to pay | Answers go to the digest |
| **A personal note to every indie maker** we list ("You're on Fullspectra, here's your page, 3 questions"). Low volume, personal, easy opt-out, sent only to business addresses they publish | Response rate shows interest; answers show pain | Maker-relations agent drafts → **Gad approves the batch** → sent → replies summarised |
| **AI interview for makers** (15 minutes, async) | How they launch, their prices, what they've tried | Same interviewer, maker script |
| **Monthly stats email** (views, saves, matches, store clicks, who saves their tool) | Whether they value the data: replies, logins | Generated from analytics |
| **10 design partners**: indie makers who get early launch features free in return for a monthly 20-minute call | Deep feedback | Calls with Gad; AI takes notes and summarises |

### Turning it into decisions (weekly)

1. **Sunday:** the insight analyst writes the digest (`~/.fullspectra/insights/<date>.md` on Gad's Mac, outside the public repo, because it quotes people):
   - metrics: matches, revenue per match, makers who claimed, return visits;
   - top 5 problems, each with real quotes;
   - what changed since last week;
   - **3 proposed experiments**, each with the metric it should move.
2. **Monday:** Gad picks 1–2 experiments (5 minutes, in chat).
3. Agents build them behind a switch, measure for 1–2 weeks, and write up the result.
4. Retro keeps the winners and removes the losers. Every decision is logged in `DECISIONS.md`.

Privacy: personal details stay out of the public repo, interviews are opt-in, answers are
anonymised before analysis, and the privacy page is updated before each new collection starts.

## 7. Getting people in (also mostly automated)

- **AI assistants:** llms.txt, the JSON feed and the lookup tool (live; in the official MCP
  Registry). Next: Claude's connector directory, then ChatGPT's.
- **Searches by need:** alternatives, X vs Y, free X, goal pages and budget setups, generated from data and refreshed nightly.
- **Makers bring their own audience:** a "Listed on Fullspectra" badge and launch pages makers
  share with their followers. Every claimed maker is a small distribution channel.
- **Newsletter:** new and unusual tools, real sales, "5 things you won't find elsewhere". Drafted by
  Growth, signed by Gad.
- **Gad's voice:** short reels and signed lists. This is the part AI can't fake and shouldn't.
- **Off-the-radar tools** as the hook: tools you can't find elsewhere get shared and get cited.

## 8. The 90-day plan

| Weeks | Build | Learn (feedback) | Targets to test |
|---|---|---|---|
| 1–3 | Hearts, My setup, Watch + sale alerts, "Find my next tool", one-question widget | Producer interviewer live; first 20 AI interviews | 15% of visitors use "Find my next tool"; 5% save 3+ tools |
| 3–6 | Claim your listing, maker stats, maker notes to the first 100 indie makers | Maker interviewer live; 10 design partners signed | 20% of contacted makers reply; 10 claim |
| 6–9 | Launch on Fullspectra (launch day, a fair first audience), sound clips and swipe feed | Weekly digest running; first 6 experiments done | Matched users click to stores at 2× the rate of browsers |
| 9–13 | Affiliate across alerts and matches, labelled launch boost (first paid test) | Ask makers what they'd pay; first paid boost | First revenue from a match; 1 maker pays for a boost |

**Continue if:** makers reply and claim, people who use matching return, and matched clicks turn
into sales. **Rethink if:** producers browse but don't save, and makers ignore us. Then keep
Fullspectra as a profitable side guide and take the lessons to the next market.

## 9. Costs

Today about €0–50/month: GitHub Pages, Cloudflare free tier, PostHog free, Kit free, Claude
through Gad's plan. New costs as it grows:
- a database for accounts, My setup and claims (Supabase free, then about €25/month);
- email sending for alerts and maker stats (free tiers, then about €10–30/month);
- audio storage for sound clips (Cloudflare R2, cheap);
- interview tokens.

**Agent work is the main cost, and it replaces hiring.** Watch it per agent in Retro.

## 10. Risks

| Risk | Mitigation |
|---|---|
| AI answers replace visits, so affiliate income shrinks | Earn on matches and maker services, not only clicks; a paid API for agent traffic |
| Thin affiliate margins | Treat affiliate as the start; the maker side and fees on matches are the business |
| Makers distrust paid placement | Never sell ranking; publish how ranking works; label everything paid |
| AI errors damage trust | Critic and audit loops, the flag button, sourced facts, quick fixes |
| Doing too much as one person | Each layer must prove itself before the next; agents handle the repeatable work |
| Privacy (GDPR) | Opt-in, anonymised, no personal details in the repo, privacy page updated first |
| Messages to makers feeling like spam | Low volume, personal, approved by Gad, opt-out, sent only to business addresses they publish |

## 11. Decisions for Gad

1. Agree that **matching** is the business and the guide is how it gets started. This updates
   `business-model.md`, which ruled out marketplace work "for now".
2. Is it OK for the maker-relations agent to draft notes to indie makers, sent after your batch approval?
3. Which goes first: the producer interviewer or the maker notes?
4. Is "Find my next tool" + hearts + My setup the next thing to build?
