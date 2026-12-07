---
schema_version: 12
name: "LALAL.AI"
slug: lalal-ai
developer: LALAL.AI
developer_note: "Swiss company based in Zug, founded 2020 and self-funded (per company profiles); App Store publisher is OmniSale GmbH"
category: utilities/stem-separation
platforms: [Web, macOS, Windows, Linux, iOS, Android]
platforms_note: "Browser app plus desktop apps (macOS 10.15+, Windows 10/11, Ubuntu 22.04+) and iOS/Android apps · cloud processing, with a local model (Lyra) in the desktop app and plugin"
formats: [Standalone, VST3, AU]
price_usd: 0
price_model: freemium
price_note: "Free Starter plan with limits · paid Lite and Pro subscriptions shared across web, desktop and mobile; the VST3/AU plugin needs Pro (third-party reviews list Pro at $15/month billed yearly; check lalal.ai/pricing)"
difficulty: beginner
difficulty_reason: "Upload a file, pick the stem you want and download the result; no audio knowledge needed."
first_release: "2020"
first_release_confidence: medium
last_update: "2026-07"
last_update_note: "Lynx voice-isolation model announced 23 Jul 2026; Andromeda gained drum and bass separation in April 2026"
added: 2026-12-07
keywords:
  - k: automatic
    why: "Neural networks pull out vocals, drums, bass and up to ten stem types on their own."
  - k: high-level
    why: "One choice per job (which stem) instead of model settings."
  - k: lightweight
    why: "Runs in the browser with processing on LALAL.AI's servers, so nothing heavy runs locally."
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: draft
backfill_review: none
curator: Gad
approved_by: []
url: https://www.lalal.ai/
stores:
  - label: "App Store"
    url: https://apps.apple.com/us/app/vocal-remover-noise-reducer/id6448799140
links:
  - label: "Developer"
    url: https://www.lalal.ai/
  - label: "Desktop app"
    url: https://www.lalal.ai/desktop-app/
  - label: "VST plugin"
    url: https://www.lalal.ai/plugin/
  - label: "Android app"
    url: https://lalal.ai/android-app/
  - label: "Changelog"
    url: https://lalal.ai/changelog
images:
  - src: /images/tools/lalal-ai/ui-1.webp
    alt: "LALAL.AI desktop app: split history list and the stem preview panel"
    source: "Image: LALAL.AI"
    permission: "official site, https://www.lalal.ai/desktop-app/, downloaded 2026-12-07"
demos:
  - title: "ZigZag Production Studio Tests the LALAL.AI Stem Splitter"
    youtube_id: "VswQDZwcGIM"
    source: "LALAL AI (YouTube)"
    official: true
  - title: "Stem Separation for Audio AND Video Files! "
    youtube_id: "8nwK7xXxrZY"
    source: "LALAL.AI Stem Separation Demo (YouTube)"
    official: false
  - title: "Stem Isolation Done Right - Advanced AI Vocal Remover "
    youtube_id: "NIHDyI7vbBk"
    source: "LALAL.AI (YouTube)"
    official: false
  - title: "The Most Impressive Stem Splitter I've Tested - LALAL.AI"
    youtube_id: "OklrkEX0_GA"
    source: "Spinlight Studio (YouTube)"
    official: false
  - title: "Logic Pro 11 // Stem Splitter vs. LALAL.AI (3 Songs Compared)"
    youtube_id: "R-QX01g8a08"
    source: "MusicTechHelpGuy (YouTube)"
    official: false
  - title: "Having Fun with The Beatles and LALAL.AI - The Incredible Music Stem Splitter"
    youtube_id: "ab8qHWJTwWQ"
    source: "Parlogram (YouTube)"
    official: false
mentions:
  - outlet: "Attack Magazine"
    title: "Is LALAL.AI The Best Stem Isolator On The Market?"
    url: https://www.attackmagazine.com/reviews/gear-software/is-lalal-ai-the-best-stem-isolator-on-the-market/
    note: "Review: strong vocal results, but stems come out one at a time and each extraction uses up paid minutes."
  - outlet: "Mix"
    title: "Lalal.ai Source Separation: A Mix Real-World Review"
    url: https://www.mixonline.com/technology/reviews/others/lalal-ai-source-separation-a-mix-real-world-review
    note: "Engineer's test on a rock session: useful for cleaning guitar bleed off a vocal, with occasional glitches and graininess."
  - outlet: "Magnetic Magazine"
    title: "LALAL.AI: The Ultimate AI Tool For Clean Vocal And Instrumental Separation [REVIEW]"
    url: https://magneticmag.com/2025/02/lalal-ai-vocal-instrumental-separation-review/
    date: "2025-02"
    note: "Review aimed at DJs and remixers, focused on vocal and instrumental splits."
  - outlet: "Bedroom Producers Blog"
    title: "LALAL.AI releases offline AI stem separation plugin for DAWs"
    url: https://bedroomproducersblog.com/2026/05/22/lalal-ai-plugin/
    date: "2026-05"
    note: "News on the plugin that separates stems locally inside the DAW with the Lyra model."
  - outlet: "MusicTech"
    title: "LALAL.AI now detects six different stem types from audio or video sources"
    url: https://musictech.com/news/gear/lalal-ai-stem-extraction-plugin/
    note: "News on the expanded stem types and the first plugin."
community:
  places: []
  channels: []
  sentiment: "Reviewers and Gearspace users rate its vocal splits highly; common complaints are the one-stem-at-a-time workflow, per-minute billing and a confusing interface."
used_by: []
---

## Summary
An AI stem splitter that pulls vocals, drums, bass, guitars, piano, strings, winds and more out of finished songs, in the browser or in desktop and mobile apps. Processing runs on the company's servers, with a newer local model (Lyra) for the desktop app and a VST3/AU plugin that works inside your DAW. It suits DJs, remixers, karaoke makers and anyone who wants quick splits without installing models.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- cloud → suggest: new (processing happens online)
- one-click → suggest: automatic

## Missing / to check
- Research tools could not open lalal.ai, YouTube (oEmbed), the App Store or most outlets in this session; facts come from search results only (including lalal.ai's own pages as shown in search). Recheck everything against the developer site before approval.
- Price: conflicting third-party figures (Lite $90/yr, Pro $180/yr in Oct 2026; older pay-per-minute packs; App Store lists 25 min $4.99 / 90 min $14.99). Free Starter plan seen in reviews; confirm on lalal.ai/pricing and set price_note from it. If no free tier, switch price_model to subscription.
- Formats: plugin is VST3 (Windows, macOS, Linux) and AU in beta (macOS); no AAX. Linux local processing not confirmed.
- Demos: candidate videos checked with YouTube oEmbed on 2026-12-07; any that no longer exist (or were AI-generated demo channels) were dropped.
- Community: lalal.ai's blog says it is on Instagram, Facebook, X, TikTok, Reddit and YouTube; handles seen only on third-party pages (instagram.com/lalalaiapp, twitter.com/ai_lalal). Discord unconfirmed. Take links from the site footer.
- Google Play: official Android app exists per lalal.ai; store URL not found. Add it.
- Mention dates for Attack, Mix (reportedly 2023) and MusicTech not seen; notes are from search summaries.
- Industry use: dedicated searches found only company quotes (co-founder Nik Pogorsky), no named producer. Equipboard not checked.
- Also does voice cleaning, voice changing and lead/backing vocal splitting; Utilities › Stem separation kept as core function.
- First release: company profiles say founded June 2020 and the service launched on the Rocknet model; exact launch month not confirmed.

## History
- 2026-12-07 draft created by agent (empty-shelves batch), requested by Gad; filed under Stem separation: the company calls it a stem splitter ("the world's first 10-stem splitter" with its Phoenix model)
- 2026-12-07 demos added after YouTube oEmbed checks (6 verified)
- 2026-12-07 1 official interface image(s) added (sources in permission)
