---
schema_version: 13
name: Strudel
slug: strudel
developer: Strudel contributors
developer_note: "Started in 2022 by Alex McLean and Felix Roos as a JavaScript version of TidalCycles; now a collective open-source project hosted on Codeberg"
category: code/live-coding
platforms: [Web]
platforms_note: "Runs in the browser (strudel.cc REPL), nothing to install · can also drive external gear via MIDI and OSC · available as npm packages to embed in your own projects"
formats: [Standalone, Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (AGPL-3.0)"
licence: "AGPL-3.0"
difficulty: intermediate
difficulty_reason: "Makes sound in the browser in seconds and the docs say no JavaScript or Tidal knowledge is needed, but the pattern language takes study."
first_release: "2022"
first_release_confidence: high
last_update: "2025-09"
last_update_note: "@strudel/core 1.2.4 (Codeberg release, 10 Sep 2025); the repository and live site are updated continuously (commits on 7 Dec 2026)"
added: 2026-12-07
differentiators:
  - text: "TidalCycles' pattern language in JavaScript, running in a web page."
    vs: &peers [extempore, gibber, glicol, kabelsalat, mercury, orca, overtone, punctual, renardo, sardine, sonic-pi, tidalcycles, musico-3, clavier-36]
  - text: "Built-in samples and synths with nothing to install."
    vs: *peers
keywords:
  - k: live
    why: "A browser REPL built for performing: edit a pattern and it changes on the next cycle."
  - k: generative
    why: "Tidal's pattern functions for randomness, polyrhythm and transformation."
  - k: playful
    why: "Instant sound with built-in samples and synths; widely used for teaching."
  - k: minimal
    why: "Mini-notation packs a full groove into a short string."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://strudel.cc/
stores: []
links:
  - label: Developer (REPL)
    url: https://strudel.cc/
  - label: Workshop and docs
    url: https://strudel.cc/workshop/getting-started/
  - label: Source code (Codeberg)
    url: https://codeberg.org/uzu/strudel
images:
  - src: /images/tools/strudel/ui-1.webp
    alt: "Strudel REPL with a pattern in the code editor and the welcome panel"
    source: "Image: screenshot of the app"
    permission: "screenshot of the official web app at https://strudel.cc/, taken 2026-12-07 at Gad's request; no official image exists"
demos:
  - title: "2 Minute Deep Acid in Strudel (from scratch)"
    youtube_id: "HkgV_-nJOuE"
    source: "Switch Angel (YouTube)"
    official: false
  - title: "Coding Trance Music from Scratch (Again )"
    youtube_id: "iu5rnQkfO6M"
    source: "Switch Angel (YouTube)"
    official: false
  - title: "coding dance music in #strudel !!!!!"
    youtube_id: "ZCcpWzhekEY"
    source: "DJ_Dave (YouTube)"
    official: false
  - title: "Live Coding Tutorial for Beginners (Strudel) – Make Music with Code"
    youtube_id: "vvpet3_yaVQ"
    source: "PEPPIN! (YouTube)"
    official: false
  - title: "From Scratch STRUDEL TUTORIAL"
    youtube_id: "SsUbCq7yoxo"
    source: "TodePond (YouTube)"
    official: false
  - title: "Live Coding For Music With Strudel.cc (Beginners)"
    youtube_id: "tKeJhjvTabc"
    source: "Groovin in G (YouTube)"
    official: false
  - title: "Making drum patterns with code! (Strudel.cc)"
    youtube_id: "LXnicKnKNaE"
    source: "DZO DIGITAL (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "CDM"
    title: "Musical, powerful live coding in the browser is here with Strudel - child of Tidal"
    url: https://cdm.link/musical-powerful-live-coding-in-the-browser-is-near-with-strudel-usable-now/
    date: "2022-04"
    note: "Launch-era write-up: Tidal's patterns in a browser, no install."
  - outlet: "Hackaday"
    title: "Live Coding Techno With Strudel"
    url: https://hackaday.com/2025/10/16/live-coding-techno-with-strudel/
    date: "2025-10"
    note: "Short feature on making techno in the browser with Strudel."
  - outlet: "CDM"
    title: "SuperSonic: SuperCollider synth is fun, playful, colorful, free, in any Web page"
    url: https://cdm.link/supersonic-supercollider-for-web/
    date: "2025-11"
    note: "Recommends Strudel alongside the new browser SuperCollider engine."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.com/invite/HGEdXmRkzT
      note: "Invite from the Strudel workshop page (7 Dec 2026)"
    - type: Forum (Tidal Club)
      status: official
      url: https://club.tidalcycles.org
      note: "Shared with TidalCycles"
    - type: Subreddit
      status: none-found
  channels:
    - label: Codeberg
      url: https://codeberg.org/uzu/strudel
used_by:
  - who: "DJ_Dave (live coder)"
    what: "Live-codes dance music in Strudel on her own channel (\"coding dance music in #strudel\")"
    source_url: https://www.youtube.com/watch?v=ZCcpWzhekEY
used_by_note: "From the artist's own video. Switch Angel's widely shared Strudel videos are listed as demos."
---

## Summary
TidalCycles' pattern language, rewritten in JavaScript so it runs in a web page. Open strudel.cc, type a pattern and it plays, with built-in samples, synths and effects, or send it out over MIDI and OSC to other gear. It's become a common first step into live coding because there's nothing to install, yet it keeps most of Tidal's depth.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- algorave → suggest: new

## Missing / to check
- Images: one screenshot of the official web app (no official image exists); replace if the developer publishes one.
- Licence: AGPL-3.0 per the archived GitHub repo metadata; confirm on Codeberg.
- industry_use: one sourced use (DJ_Dave, her own video); judgement call.
- Reddit not searched.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under Live coding: the developer calls it "a web-based live coding environment that implements the Tidal Cycles algorithmic pattern language".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 screenshot of the official web app added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 12 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer(s) clavier-36, musico-3 (Steam round): still hold, `vs` updated (Claude).
