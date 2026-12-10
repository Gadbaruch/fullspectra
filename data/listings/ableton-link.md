---
schema_version: 13
name: "Link"
slug: ableton-link
developer: Ableton
developer_note: "Berlin; founded 1999. Makes Live, Push, Move and Note"
category: code/plugin-app-frameworks
platforms: [macOS, Windows, Linux, iOS, Android]
platforms_note: "C++ library (header-only core) plus LinkKit for iOS · built into Live and hundreds of apps and devices"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free; GPLv2+ or a proprietary licence from Ableton for closed-source apps"
licence: "GPL-2.0-or-later, or proprietary licence on request (link-devs@ableton.com)"
difficulty: advanced
difficulty_reason: "Using Link in apps is one button; building it into your own software needs C++ and audio-thread know-how."
first_release: "2015-11"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "Link 5.0 beta 3 (GitHub, 26 Nov 2026); last stable 4.1.1 (19 Oct 2026). Link Audio arrived in Live 12.4 (May 2026)"
added: 2026-12-07
differentiators:
  - text: "Keeps apps and devices in time over a local network, and since 2026 shares audio."
    vs: &peers [audiokit, cabbage, clap, dpf, dplug, hise, iplug2, juce, nih-plug, tracktion-engine, vst3-sdk]
  - text: "Built into Live and hundreds of apps; not a plugin framework."
    vs: *peers
keywords:
  - k: real-time
    why: "Keeps beat, tempo and phase in sync across a network as you play."
  - k: live
    why: "Anyone can join, leave or change tempo mid-jam."
  - k: low-level
    why: "A C++ library you build into your own app."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [Gad]
approved_on: 2026-12-07
url: https://www.ableton.com/en/link/
stores: []
links:
  - label: "Developer"
    url: https://www.ableton.com/en/link/
  - label: "GitHub"
    url: https://github.com/Ableton/link
  - label: "Developer docs"
    url: https://ableton.github.io/link/
  - label: "LinkKit (iOS)"
    url: https://github.com/Ableton/LinkKit
images:
  - src: /images/tools/ableton-link/ui-1.webp
    alt: "Several people playing Live, Push, an MPC and an iPad in sync"
    source: "Image: Ableton"
    permission: "official site, https://www.ableton.com/en/link/, downloaded 2026-12-07"
  - src: /images/tools/ableton-link/ui-2.webp
    alt: "Link session around a laptop running Live"
    source: "Image: Ableton"
    permission: "official site, https://www.ableton.com/en/link/, downloaded 2026-12-07"
demos:
  - title: "Play Together with Ableton Link"
    youtube_id: "Fjb4U-cUGSE"
    source: "Ableton (YouTube)"
    official: true
  - title: "Learn Live: Using Ableton Link"
    youtube_id: "_Jzz6GKdcFA"
    source: "Ableton (YouTube)"
    official: true
  - title: "Ableton Live Tutorials: Ableton Link and Collaboration"
    youtube_id: "ZpADPD80YtQ"
    source: "MusicTech (YouTube)"
    official: false
  - title: "Ableton Link Audio - You're Running Out of Excuses not to Perform Live!"
    youtube_id: "dDOMCB4dh58"
    source: "Seed To Stage (YouTube)"
    official: false
  - title: "Ableton Added Real-Time Audio Sharing (Why Is No One Talking About This?)"
    youtube_id: "mGBRXn_7djc"
    source: "Low End Candy (YouTube)"
    official: false
  - title: "How to use Ableton Link | Tutorials - rekordbox ver. 6.0 (and after)"
    youtube_id: "hfs7vbJ0Bls"
    source: "AlphaTheta / Pioneer DJ Global (YouTube)"
    official: false
mentions:
  - outlet: "Synthtopia"
    title: "Ableton Link Makes Live Unnecessary"
    url: https://www.synthtopia.com/content/2015/11/06/ableton-link-makes-live-unnecessary/
    date: "2015-11"
    note: "News: apps can sync with each other without Live in the setup."
  - outlet: "FACT"
    title: "How Ableton's Link technology will change collaboration"
    url: https://factmag.com/2015/11/21/ableton-link-preview
    date: "2015-11"
    note: "Preview of Link and what it means for jamming."
  - outlet: "CDM"
    title: "Here are the best new features in Ableton Live 9.5 [Videos]"
    url: https://cdm.link/2015/11/here-are-the-best-new-features-in-ableton-live-9-5-videos/
    date: "2015-11"
    note: "Live 9.5 round-up where Link was announced."
community:
  places:
    - type: GitHub
      status: official
      url: https://github.com/Ableton/link
      note: "Issues and source"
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
used_by: []
---

## Summary
Ableton's open-source technology for keeping apps and devices in time over a local network: beat, tempo, phase and optional start/stop, and since 2026 audio too (Link Audio). No setup or cables; anyone can change the tempo and the rest follow. Built into Live and hundreds of apps; developers add it with a C++ library.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Demos: 2 official Ableton and 4 independent videos (YouTube search, 2026-12-07; all checked with oEmbed). Shorts not searched. Sponsorship of independent videos not checked.
- Used by: searched 2026-12-07 (Sound On Sound Inside Track, MusicTech "Plug-ins I Actually Use", MusicRadar, Attack, Tape Op via search). No sourced use found for this product.
- Category: listed as the developer library (GitHub). For musicians it is a feature of the apps that support it; Utilities › Routing would be the user-facing alternative.
- Link 5.0 is in beta (Nov 2026); stable is 4.1.1.

## History
- 2026-12-07 draft created by agent (catalogue crawl: Ableton, everything except Live), requested by Gad; filed under Plugin & app frameworks: a library others build into their apps (GitHub README, ableton.com "Build Link into your application")
- 2026-12-07 approved by Gad ("Approve all 4")
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peers (audiokit); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (clap); still hold, `vs` updated (Claude).
- 2026-12-10 audit: re-verified against ableton.com/link and GitHub releases; latest Link-5.0b3 (26 Nov 2026), stable 4.1.1; no changes (Claude)
