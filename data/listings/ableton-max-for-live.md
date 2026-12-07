---
schema_version: 11
name: "Max for Live"
slug: ableton-max-for-live
developer: Ableton
developer_note: "Berlin; founded 1999. Makes Live, Push, Move and Note"
category: workstations/modular-patching
platforms: [macOS, Windows]
platforms_note: "Runs only inside Ableton Live Suite (built in since Live 10) · Max itself is made by Cycling '74, owned by Ableton since 2017"
formats: [Standalone]
price_usd: 749
price_eur: 599
price_model: paid
price_note: "Part of Live 12 Suite ($749 / €599 list; € from ableton.com, $ from launch coverage, 7 Dec 2026), not sold on its own · 30-day free Suite trial"
difficulty: expert
difficulty_reason: "Using ready-made devices is easy, but building your own means visual programming in Max."
first_release: "2009-11"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "New Live API properties and fixes in Live 12.4.15 (ableton.com release notes, 28 Oct 2026)"
added: 2026-12-07
keywords:
  - k: modular
    why: "Patch your own instruments, effects and controllers from Max objects."
  - k: experimental
    why: "A home for odd devices, hacks and hardware links (Arduino, OSC)."
  - k: generative
    why: "LFOs, randomisers and sequencers that move any parameter in Live."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: draft
backfill_review: none
curator: Gad
approved_by: []
url: https://www.ableton.com/en/live/max-for-live/
stores: []
links:
  - label: "Developer"
    url: https://www.ableton.com/en/live/max-for-live/
  - label: "Manual"
    url: https://www.ableton.com/en/manual/max-for-live/
  - label: "Cycling '74 (Max)"
    url: https://cycling74.com/
  - label: "Compare Live editions"
    url: https://www.ableton.com/en/live/compare-editions/
images:
  - src: /images/tools/ableton-max-for-live/ui-1.webp
    alt: "An LFO device opened in the Max editor inside Live"
    source: "Image: Ableton"
    permission: "official site, https://www.ableton.com/en/live/max-for-live/, downloaded 2026-12-07"
  - src: /images/tools/ableton-max-for-live/ui-2.webp
    alt: "Max patching window"
    source: "Image: Ableton"
    permission: "official site, https://www.ableton.com/en/live/max-for-live/, downloaded 2026-12-07"
demos:
  - title: "Learn Live: Max for Live"
    youtube_id: "aGrifWA5gq4"
    source: "Ableton (YouTube)"
    official: true
  - title: "What Is Max For Live?"
    youtube_id: "I8nvYKEexKE"
    source: "Attack Magazine (YouTube)"
    official: false
  - title: "Learn How To Build Max For Live Devices, A Beginner's Guide (Ableton User Group, Cape Town)"
    youtube_id: "eeJikVQc2xI"
    source: "ELPHNT (YouTube)"
    official: false
  - title: "Getting Started With Max For Live"
    youtube_id: "3tYGaR-2pUg"
    source: "LNA Does Audio Stuff (YouTube)"
    official: false
  - title: "How to Build a Max for Live Device: Part 1 - Introduction"
    youtube_id: "hCrc0QgZnQ8"
    source: "pointblank music school (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Max For Live"
    url: https://www.soundonsound.com/reviews/max-live
    date: "2010-02"
    note: "Review of the launch version: a real-time programming toolkit inside Live."
  - outlet: "MusicRadar"
    title: "Ableton/Cycling '74 Max for Live review"
    url: https://www.musicradar.com/reviews/tech/ableton-cycling-74-max-for-live-231184
    date: "2010-01"
    note: "Review: promising, but launched with fewer ready-made devices than expected."
  - outlet: "Tape Op"
    title: "Max for Live Review: Cycling '74's Programming Environment"
    url: https://new.tapeop.com/reviews/gear/76/max-for-live
    note: "Review: Max tailored to building instruments and effects inside Live."
community:
  places:
    - type: Forum
      status: official
      url: https://cycling74.com/forums
      note: "Cycling '74 forums (Max and Max for Live)"
    - type: Discord
      status: official
      url: https://discord.com/invite/ableton
      note: "Ableton server; invite from ableton.com (Extensions page), 7 Dec 2026"
    - type: Forum
      status: official
      url: https://forum.ableton.com/
      note: "Ableton forum"
    - type: Subreddit
      status: unofficial
      url: https://www.reddit.com/r/ableton/
      note: "r/ableton, large and active"
  channels:
    - label: YouTube
      url: https://www.youtube.com/ableton
    - label: Instagram
      url: https://www.instagram.com/ableton
    - label: TikTok
      url: https://www.tiktok.com/@ableton
    - label: X
      url: https://twitter.com/ableton
    - label: Facebook
      url: https://www.facebook.com/ableton
used_by:
  - who: "Max Cooper (producer)"
    what: "Says he uses Max for Live in every track (MusicRadar interview, Sep 2014)"
    source_url: https://www.musicradar.com/news/tech/max-cooper-on-his-sparse-setup-and-self-analysis-606573
  - who: "Daedelus (producer)"
    what: "Used the LFO Cluster Max for Live device in almost every track of his 2021 record (MusicRadar interview, Dec 2021)"
    source_url: https://www.musicradar.com/news/daedelus-interview
---

## Summary
The Max visual programming environment built into Live Suite. It powers many of Live's own devices, lets you open and change any of them, and lets you build new instruments, effects, sequencers and links to hardware from scratch. A large community shares devices. For tinkerers and sound designers who want Live to do things it doesn't out of the box.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Demos: 1 official Ableton and 4 independent videos (YouTube search, 2026-12-07; all checked with oEmbed). Shorts not searched. Sponsorship of independent videos not checked.
- Used by: searched 2026-12-07 (Sound On Sound Inside Track, MusicTech "Plug-ins I Actually Use", MusicRadar, Attack, Tape Op via search); every claim read at the source. Equipboard not checked.
- Max for Live devices themselves stay out of scope (brief); this listing is the platform.
- maxforlive.com (community device library) blocks automated fetches; not checked, not listed.
- Launch price was $299 / €249 as an add-on (Resident Advisor, via search); now Suite-only.
- Format: schema has no "runs inside Live" value; recorded as Standalone (Live is the host app), like Reaktor Spark lists its host's formats. Proposed format value in the batch report.
- Conflict of interest: none found.

## History
- 2026-12-07 draft created by agent (catalogue crawl: Ableton, everything except Live), requested by Gad; filed under Modular & patching: brief places visual patchers (Max) there; Ableton calls it "a platform to build your own instruments and effects"
