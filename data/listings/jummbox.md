---
schema_version: 13
name: "JummBox"
slug: jummbox
developer: Jummbus
developer_note: "Independent developer; a modification of John Nesky's BeepBox"
category: workstations/browser-daws
platforms: [Web]
platforms_note: "Runs in the browser at jummb.us; songs are stored in the page address"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source code under MIT licence"
difficulty: beginner
difficulty_reason: "Click notes into a small grid and they play back at once; modulation channels and effects are there when you want more."
first_release: "2019"
first_release_confidence: low
last_update: "2025-09"
last_update_note: "Last change to the GitHub repository on 5 Sep 2025 (tags up to v3.0.2)"
added: 2026-12-07
keywords:
  - k: playful
    why: "Made for sketching and sharing tunes quickly, with instant playback in the browser."
  - k: minimal
    why: "A compact pattern editor where the whole song lives in a shareable link."
  - k: chiptune
    why: "Its synth voices and drums suit retro, game-style music, like BeepBox."
differentiators:
  - text: "A BeepBox mod with more instruments, effects and modulation channels."
    vs: &peers [amped-studio, audiotool, bandlab, beepbox, fl-studio-web, gridsound, opendaw, riffle, sesh, signal-midi-sequencer, soundation, soundtrap, ultrabox, draum-1040, loopdaw]
  - text: "Keeps the song-in-the-link sharing."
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
url: https://jummb.us/
licence: "MIT"
stores: []
links:
  - label: "Developer"
    url: https://jummb.us/
  - label: "Patch notes"
    url: https://jummb.us/patch_notes.html
  - label: "Source code"
    url: https://github.com/jummbus/jummbox
  - label: "BeepBox (original)"
    url: https://www.beepbox.co/
images:
  - src: /images/tools/jummbox/ui-1.webp
    alt: "JummBox editor with a short melody in the pattern grid, the track editor and the instrument settings"
    source: "Image: screenshot of the app"
    permission: "screenshot of the editor at https://jummb.us/, taken 2026-12-07 at Gad's request; no official image exists"
demos:
  - title: "JummBox 2.0 Overview / Tutorial"
    youtube_id: "23mBH1Lw5oU"
    source: "Elsewhere (YouTube)"
    official: false
  - title: "JummBox Overview"
    youtube_id: "26yDP4ACuzE"
    source: "Elsewhere (YouTube)"
    official: false
  - title: "Jummbox Modulation tutorial"
    youtube_id: "R9VcPT6mAcc"
    source: "Kaliforniasmash (YouTube)"
    official: false
  - title: "Beepbox Tutorial - a Beginners' guide (Basic Tutorial) (Beepbox/Jummbus)"
    youtube_id: "Dz6nlBWiTfk"
    source: "Loaff! (YouTube)"
    official: false
mentions: []
community:
  places:
    - type: Discord
      status: unofficial
      url: https://discord.gg/beepbox
      note: "BeepBox community server, linked from jummb.us"
    - type: GitHub
      status: official
      url: https://github.com/jummbus/jummbox
  channels: []
used_by: []
---

## Summary
A free browser tool for sketching and sharing instrumental tunes, built as a modification of BeepBox. It keeps BeepBox's click-to-add pattern grid and song-in-the-link sharing, and adds more instruments, effects and modulation channels that change settings during a song. It suits quick chiptune and game-style music.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- Images: no official interface screenshot on jummb.us or in the GitHub README, so Gad asked for a screenshot of the app (7 Dec 2026). It shows the editor with a short melody the agent clicked in; the instrument (choir soprano) is the editor's random default. Replace with an official image if one appears.
- first_release: GitHub repository created Oct 2019; JummBox Overview video from Jul 2019. Not confirmed.
- Version: the site's patch notes list 2.6 as latest, GitHub tags go to v3.0.2. Check which version jummb.us serves.
- The "Elsewhere" overview video is linked from jummb.us ("check out this overview video"); unclear whether it's the developer's channel, so marked unofficial.
- Discord: discord.gg/beepbox is the shared BeepBox community server, not JummBox's own; marked unofficial.
- Mentions: none found. Used by: none found. Reddit not checked.

## History
- 2026-12-07 draft created by agent (browser DAWs batch), requested by Gad; filed under Browser DAWs next to BeepBox: jummb.us: "an online tool for sketching and sharing chiptune melodies … a modification of the original BeepBox."
- 2026-12-07 demos oEmbed-checked.
- 2026-12-07 image: screenshot of the editor with a few notes added by the agent, at Gad's request.
- 2026-12-07 approved by Gad (batch approval of the browser DAW drafts)
- 2026-12-07 chiptune joined the shared Feels list (Gad); pending note removed.
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 13 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (draum-1040, loopdaw); still hold, `vs` updated (Claude).
