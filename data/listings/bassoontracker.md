---
schema_version: 13
name: "BassoonTracker"
slug: bassoontracker
developer: Steffest
developer_note: "Independent developer, Antwerp, Belgium"
category: workstations/trackers
platforms: [Web]
platforms_note: "Runs in the browser at stef.be/bassoontracker · plays and edits Amiga MOD and FastTracker XM files"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source code under MIT licence"
difficulty: advanced
difficulty_reason: "A classic tracker: notes and effects are typed as codes in vertical patterns, which takes a while to learn."
first_release: "2017"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "Last GitHub release v0.5.0 (Sep 2024); commits to 16 Nov 2026"
added: 2026-12-07
keywords:
  - k: chiptune
    why: "Made for 4-channel MOD and multichannel XM music with small samples."
  - k: vintage
    why: "Recreates the Amiga tracker look and workflow, quirks included."
  - k: lo-fi
    why: "8-bit samples and the MOD format give a gritty, retro sound."
differentiators:
  - text: "Runs in the browser with no install, built around Amiga MOD and FastTracker XM files."
    vs: &peers [8bitbubsy-ft2-clone, deflemask, dn-famitracker, furnace, klystrack, lsdj, milkytracker, openmpt, radium, renoise, schism-tracker, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "Browse thousands of songs from the Mod Archive."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://www.stef.be/bassoontracker/
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://www.stef.be/bassoontracker/
  - label: "Docs"
    url: https://www.stef.be/bassoontracker/docs/
  - label: "Source code"
    url: https://github.com/steffest/BassoonTracker
images:
  - src: /images/tools/bassoontracker/ui-1.webp
    alt: "BassoonTracker main screen with pattern editor and scopes"
    source: "Image: Steffest"
    permission: "official GitHub repository, https://github.com/steffest/BassoonTracker (skin/bassoontracker_main.png, shown in the README), downloaded 2026-12-07"
  - src: /images/tools/bassoontracker/ui-2.webp
    alt: "BassoonTracker sample editor"
    source: "Image: Steffest"
    permission: "official GitHub repository, https://github.com/steffest/BassoonTracker (skin/bassoontracker_sampleeditor.png, shown in the README), downloaded 2026-12-07"
demos:
  - title: "BassoonTracker v0.5 is out!"
    youtube_id: "HXjLleDDY-g"
    source: "Steffest (YouTube)"
    official: true
  - title: "Bassoon Tracker standalone player"
    youtube_id: "FrHTCgf4pLE"
    source: "R3V1Z3 (YouTube)"
    official: false
  - title: "Bassoon Tracker - Webanwendung"
    youtube_id: "1OGDTs6nrlo"
    source: "Klaus Rauser (YouTube)"
    official: false
mentions:
  - outlet: "amiga-news.de"
    title: "Amiga-MOD-Tracker in Javascript: Bassoontracker 0.5.0"
    url: https://www.amiga-news.de/de/news/AN-2024-09-00025-DE.html
    date: "2024-09"
    lang: "de"
    note: "News on version 0.5.0: playlists, favourites with shareable links, and tooltips."
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/steffest/BassoonTracker
    - type: Discord
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@Steffest
used_by: []
---

## Summary
A free, open-source Amiga-style music tracker that runs in the browser. It loads, edits and saves classic MOD files and FastTracker XM files, has a sample editor that imports WAV, MP3 and other formats, and can browse thousands of songs from the Mod Archive. It's for people who know trackers, or want to learn the ProTracker way of writing music.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- Images: the README screenshots don't show a version number; check they match v0.5.
- first_release: GitHub repository created Jan 2017. Not confirmed.
- Developer name: GitHub profile "Steffest" (stef.be); full name not on the product page.
- Mentions: a KVR forum thread exists (not added); none found in CDM, Synthtopia, BPB, MusicRadar.
- Used by: none found. Reddit not checked.

## History
- 2026-12-07 draft created by agent (browser DAWs batch), requested by Gad; filed under Browser DAWs: GitHub: "Webbased old-school Amiga music tracker in plain old javascript."
- 2026-12-07 images from the official GitHub repository; demos oEmbed-checked.
- 2026-12-07 approved by Gad (batch approval of the browser DAW drafts)
- 2026-12-07 chiptune joined the shared Feels list (Gad); pending note removed.
- 2026-12-07 moved to the new Trackers shelf (was workstations/browser-daws, Gad); `tracker` is the shelf now, not a keyword.
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 6 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer `klystrack` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer(s) LSDj (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `deflemask` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `dn-famitracker` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): `vs` updated; "the only tracker here that runs in the browser" no longer holds (PokeTrack has a free browser version), rewritten (Claude).
