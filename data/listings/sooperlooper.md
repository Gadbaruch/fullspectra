---
schema_version: 13
name: "SooperLooper"
slug: sooperlooper
developer: Jesse Chappell
developer_note: "Open-source live looper written by Jesse Chappell, released under the GPL since the mid-2000s"
category: workstations/live-looping
tags: [open-source]
platforms: [Linux, macOS]
platforms_note: "Linux and other JACK platforms; macOS 10.9 or newer as a universal Intel/Apple silicon build (1.7.9) · the Mac app is not notarized, so it must be opened with right-click › Open · no Windows version · the standalone app needs the JACK audio server"
formats: [Standalone, AU]
price_usd: 0
price_model: open-source
price_note: "Free under the GNU GPL v2; the developer accepts donations"
difficulty: intermediate
difficulty_reason: "The looping buttons are simple, but setting up JACK routing, MIDI bindings and sync takes some audio-system know-how."
first_release: "2005"
first_release_confidence: low
last_update: "2023-07"
last_update_note: "Version 1.7.9 released 30 Jul 2023 (universal Mac build, loop names, cycle position indicator); 1.7.8 on 11 Jun 2021"
added: 2026-12-08
keywords:
  - k: live
    why: "Made for performing: record, overdub and multiply loops on stage, often from a foot controller."
  - k: loop-based
    why: "Everything is built around repeating loops that you layer, cut and resync."
  - k: hands-on
    why: "Every function can be bound to MIDI pedals or controllers, so you can loop without touching a computer."
  - k: real-time
    why: "Loops are recorded and transformed as you play, including reverse, rate and pitch shifts."
  - k: low-level
    why: "Controlled over OSC and MIDI with JACK routing, so you wire it into your own setup."
differentiators:
  - text: "Runs on Linux, and its source code is published under the GPL."
    vs: [dublive, jambl, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, circular-labs-mobius, quantiloop, audio-damage-enso, expert-sleepers-augustus-loop, korg-ikaossilator, algoriddim-djay-pro, mixvibes-remixlive, tranzient]
  - text: "Its looping engine runs separately from the window and takes OSC commands, so it can run headless from MIDI pedals or be controlled from another computer."
    vs: [dublive, jambl, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, circular-labs-mobius, quantiloop, audio-damage-enso, expert-sleepers-augustus-loop, korg-ikaossilator, algoriddim-djay-pro, mixvibes-remixlive, tranzient]
  - text: "Its loop functions follow the Echoplex Digital Pro hardware looper: overdub, multiply, insert, replace, substitute and reverse."
    vs: [audio-damage-enso, circular-labs-mobius, dublive, expert-sleepers-augustus-loop, jambl, korg-ikaossilator, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, algoriddim-djay-pro, mixvibes-remixlive, tranzient]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://sonosaurus.com/sooperlooper/
stores: []
links:
  - label: "Developer"
    url: https://sonosaurus.com/sooperlooper/
  - label: "Download"
    url: https://sonosaurus.com/sooperlooper/download.html
  - label: "Documentation"
    url: https://sonosaurus.com/sooperlooper/docs.html
  - label: "Source code README (GitHub)"
    url: https://raw.githubusercontent.com/essej/sooperlooper/master/README.md
  - label: "Donate"
    url: https://sonosaurus.com/sooperlooper/donate.html
images:
  - src: /images/tools/sooperlooper/ui-1.webp
    alt: "SooperLooper 1.6.10 window: undo, redo, record, overdub, multiply, replace, insert and substitute buttons, a loop timer showing overdubbing, and sync, tempo, quantize, rate, pitch and stretch controls"
    source: "Image: Jesse Chappell / SooperLooper"
    permission: "official site, https://sonosaurus.com/sooperlooper/ (sshot6.png), downloaded 2026-12-08; shows version 1.6.10"
demos:
  - title: "Live Looping Setup"
    youtube_id: "MGtUHJH1gak"
    source: "Jeff “FunkyStickman” Hendricks (YouTube)"
    official: false
  - title: "Loops with SooperLooper and OSC pedal."
    youtube_id: "YxiRSFpS2p4"
    source: "arfrans (YouTube)"
    official: false
  - title: "Guitar looping with  \"Sooper Looper\" on Zynthian"
    youtube_id: "QPQT5gviZbo"
    source: "Floyd Steinberg (YouTube)"
    official: false
  - title: "live looping with korg krome and sooperlooper"
    youtube_id: "cQtGlyHtpIc"
    source: "Heerdyes Mahapatro (YouTube)"
    official: false
  - title: "SooperLooper Jack OSX Tutorial Part 4"
    youtube_id: "JuYmOZuRY9k"
    source: "f0m3 (YouTube)"
    official: false
mentions:
  - outlet: "Linux Journal"
    title: "Getting Loopy"
    url: https://www.linuxjournal.com/content/getting-loopy
    note: "Feature on Linux looping software including SooperLooper (title from search results; page not reachable from this session)."
community:
  places:
    - type: Forum
      status: official
      url: https://sonosaurus.com/slforum/
      note: "SooperLooper forum, linked from the developer's page"
    - type: Mailing list
      status: official
      url: https://lists.sourceforge.net/lists/listinfo/sooperlooper-users
      note: "sooperlooper-users list on SourceForge"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
A free, open-source live looping sampler for Linux and macOS. A looping engine runs on the JACK audio server and takes commands over OSC and MIDI; the window is a separate client, so you can run it headless with foot pedals or control it from another machine. It works like a hardware Echoplex: record, overdub, multiply, insert, replace, reverse, change rate, undo and redo, with several loops synced to each other, to MIDI clock or to JACK. On a Mac it also loads as an Audio Unit plug-in. It's for musicians who loop live and want a free, scriptable looper they can wire into their own rig.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- headless / scriptable → suggest: new (feature)

## Missing / to check
- first_release: the README says "Copyright 2005"; the earliest news on the page is version 1.4.1 (29 Nov 2007). 2005 kept at low confidence.
- Mac AU plug-in needs the SooperLooper GUI app installed alongside it (download page).
- Risk label: the Mac download is not notarized (unsigned-style launch). Kept at "none" because of the long-standing, open-source track record; Gad may prefer "use at your own risk" for the Mac build.
- Images: the only official screenshot shows version 1.6.10; no newer interface image found.
- Demos: all community videos; no official channel found. Several show older versions.
- github.com returned 403 from this session; the README and GPL-2.0 COPYING were read from raw.githubusercontent.com.
- Mentions: no review in the major outlets found; Linux Journal and a Premier Guitar looping lesson appear only in search results.
- Famous use: none found.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 6, thin shelves), requested by Gad; filed under Live looping: the site calls it "a live looping sampler capable of immediate loop recording, overdubbing, multiplying, reversing and more". Tagged open-source (GPL-2.0). Facts from sonosaurus.com (home, features, download and docs pages), the GitHub README and COPYING files, and YouTube oEmbed.
- 2026-12-08 differentiator 1 reworded (batch 9): Enso (audio-damage-enso) also runs on Linux, so "the only looper on this shelf" was dropped.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Augustus Loop (batch 11); still hold, slug(s) added to vs (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (algoriddim-djay-pro) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `mixvibes-remixlive` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tranzient); still hold, `vs` updated (Claude).
