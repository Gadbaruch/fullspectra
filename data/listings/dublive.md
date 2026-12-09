---
schema_version: 13
name: "dublive"
slug: dublive
developer: Dublive
developer_note: "Small team; the people behind it aren't named on the site"
category: workstations/live-looping
platforms: [Web]
platforms_note: "Runs in the browser at dub.live · the release notes also mention iPhone and Mac apps, which we couldn't find in a public store"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free during the beta; everything is unlocked"
difficulty: intermediate
difficulty_reason: "Tapping a canvas to play is instant, but building your own instruments with cells, morphs, effects and DSP code takes time."
first_release: "2026-09"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v0.3.58, build 2867, 4 Dec 2026 (dub.live/version)"
added: 2026-12-07
keywords:
  - k: live
    why: "Made for playing in real time: you tap cells, loops and pads on a canvas and record takes as you go."
  - k: collaborative
    why: "Invite friends into a canvas and jam in time with them from anywhere, with shared chat."
  - k: playful
    why: "Its pitch is playing instruments nobody's heard before; anything you hear can be opened and tweaked."
  - k: experimental
    why: "Instruments are built from cells, morphs and effects on an open canvas, and you can read and rewrite their DSP."
differentiators:
  - text: "A shared canvas in the browser for jamming live with friends."
    vs: &peers [algoriddim-djay-pro, audio-damage-enso, circular-labs-mobius, expert-sleepers-augustus-loop, jambl, korg-ikaossilator, loopy-pro, mixvibes-remixlive, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, sooperlooper, tranzient]
  - text: "Every instrument is open: tweak anyone's public canvas or rewrite its DSP."
    vs: *peers
tags: []
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://dub.live/
stores: []
links:
  - label: "Developer"
    url: https://dub.live/
  - label: "Release notes"
    url: https://dub.live/version
images:
  - src: /images/tools/dublive/ui-1.webp
    alt: "dublive player showing a public canvas with sampler, echo, feedback and a cutoff pad"
    source: "Image: dublive (screenshot of the app)"
    permission: "screenshot of the public canvas https://dub.live/samiam/dub/qWEJcDZ5dCRiLiaFLFJ2s/UFO-Dub (v0.3.58), taken 2026-12-07 at Gad's request; no official image exists"
  - src: /images/tools/dublive/ui-2.webp
    alt: "dublive player showing a canvas of round loop cells"
    source: "Image: dublive (screenshot of the app)"
    permission: "screenshot of the public canvas https://dub.live/samiam/dub/wTYkAZ6v3SYvsyTvOIdEA/Funky-Monkey (v0.3.58), taken 2026-12-07 at Gad's request; no official image exists"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
      note: "A chat room is built into the app (since v0.3.2); no public Discord link on the current site"
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A multiplayer music canvas that runs in the browser. You play by tapping cells on a shared canvas (loops, samples, synths, pads), shape them with effects and "morphs" such as LFOs and audio followers, and record short performances called dubs. Every instrument is open, so you can tweak anyone's public canvas into your own version or rewrite its DSP. It's in open beta, free, and built for jamming live with friends.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the shared Feels list)

## Missing / to check
- Developer: listed as "Dublive" because no person or company is named. An archived home page (May 2026) said "Studio Brooklyn / Berlin"; the current site doesn't. Developer entry is `checked: false`.
- Name: the product writes itself "dublive" (lowercase) in the app and terms, "Dublive" in page titles. Kept lowercase as the display name; check Gad's preference.
- Shelf: filed under Live & looping ("jam-first"). Alternatives: Browser DAWs (it records and arranges dubs) or Toys › Musical toys (very play-led). The developer calls it "a place to make music together — sample sounds, build canvases, and record dubs" (terms) and "A sound canvas you build as you play" (site description).
- Images: no official interface image on dub.live, so Gad asked for screenshots of the app (7 Dec 2026). Both show public canvases by the user @samiam in the dub player, cropped to the canvas and side panel; the canvas is cut off on the left as the player frames it. Replace with an official image if one appears, and remove on request.
- iOS / Mac apps: the release notes (0.3.17, 0.3.36) mention iPhone and Mac apps; no App Store listing found. Android was linked on an archived page (May 2026). Platforms left as Web only until a store page exists.
- First release: domain live since Sep 2022 (archive: "Dublive: new music production" holding page); release notes start at "0.2 — Private beta launch", 24 Sep 2026. first_release set to the beta.
- Privacy note: the policy says "We keep a copy of AI requests for training purposes" but the app shows no AI feature we could find; check what this refers to.
- Demos, mentions, Reddit: none found (searches for "dublive" return unrelated Dublin gig accounts and dubbing apps).
- Used by: none found.

## History
- 2026-12-07 draft created by agent (browser DAWs batch), requested by Gad by name; official site found at dub.live and confirmed: Explore/Studio app, onboarding ("Play instruments nobody's heard before … Solo, or live with friends anywhere, in time"), beta notice, terms, privacy and release notes (/version) read in the browser. Filed under Live & looping: "a place to make music together — sample sounds, build canvases, and record dubs" (terms).
- 2026-12-07 images: two screenshots of public canvases in the app (v0.3.58), at Gad's request.
- 2026-12-07 approved by Gad (batch approval of the browser DAW drafts)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 4 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Augustus Loop (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (audio-damage-enso); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (algoriddim-djay-pro); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `mixvibes-remixlive` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tranzient); still hold, `vs` updated (Claude).
