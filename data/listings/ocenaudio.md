---
schema_version: 13
name: "ocenaudio"
slug: ocenaudio
developer: ocenaudio team
developer_note: "Small Brazilian team; the project began in a research group that needed an easy audio editor with spectral analysis, and is built on its own Ocen Framework and Qt"
category: utilities/audio-editors
platforms: [macOS, Windows, Linux]
platforms_note: "Windows 10+ (64-bit, installer or portable) · macOS 14.4+ universal, plus a legacy build for macOS 10.14+ · Linux AppImage and packages for Debian, Ubuntu, Fedora, Rocky Linux, openSUSE and Arch · 3.13.8 is the last version for older systems and 32-bit"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free download for every platform on the download page, no account · donations by PayPal, bank transfer or crypto are optional · not open source"
difficulty: beginner
difficulty_reason: "Open a file, select, cut and apply an effect with a live preview; the spectrogram and multi-selection are there when you need them."
first_release: "2014-03"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "3.22.3 (24 Nov 2026): safer saving, spectrogram and crash fixes"
added: 2026-12-09
keywords:
  - k: lightweight
    why: "Built to open and edit hours-long files instantly, with slow tasks running in the background."
  - k: linear
    why: "A single-file waveform editor: you work on one recording at a time rather than on a multitrack timeline."
  - k: detailed
    why: "A spectrogram view whose bands, window and range update live, and sample-level editing."
  - k: real-time
    why: "Effects and VST plugins play a live preview while you adjust them, before anything is applied."
differentiators:
  - text: "Several separate parts of a file can be selected at once and then played, edited or processed together."
    vs: &peers [acon-digital-acoustica-8, audacity, izotope-rx, rogue-amoeba-fission, steinberg-spectralayers-pro, steinberg-wavelab-pro, twistedwave-audio-editor, wooji-juice-hokusai-audio-editor, fxchainplayer, photosounder]
  - text: "Free on Windows, macOS and Linux with no account, but closed source and funded by donations."
    vs: *peers
  - text: "Every effect, VST plugins included, plays a live preview while you turn its controls, with a mini waveform to pick the part you hear."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://www.ocenaudio.com/download
stores: []
links:
  - label: "Download (free)"
    url: https://www.ocenaudio.com/download
  - label: "Developer"
    url: https://www.ocenaudio.com/
  - label: "Features"
    url: https://www.ocenaudio.com/features
  - label: "What's new (version history)"
    url: https://www.ocenaudio.com/whatsnew
  - label: "About ocenaudio"
    url: https://www.ocenaudio.com/whatis
images:
  - src: /images/tools/ocenaudio/ui-1.webp
    alt: "ocenaudio on macOS: the opened-files list on the left, a stereo FLAC waveform in orange and level meters on the right"
    source: "Image: ocenaudio"
    permission: "official site, https://www.ocenaudio.com/ (home page screenshot), downloaded 2026-12-09"
  - src: /images/tools/ocenaudio/ui-2.webp
    alt: "ocenaudio on Windows: a speech recording's waveform above its spectrogram"
    source: "Image: ocenaudio"
    permission: "official site, https://www.ocenaudio.com/whatis (screenshot_win02), downloaded 2026-12-09"
demos:
  - title: "Record and edit audio for free using ocenaudio"
    youtube_id: "PE5yKV5fI5E"
    source: "Nathan Hall (YouTube)"
    official: false
  - title: "Forget Audacity | Record With Ocen Audio on Linux, Windows, & Mac"
    youtube_id: "dWP-a7lTCMc"
    source: "DS-Tech Media (YouTube)"
    official: false
  - title: "Ocenaudio - Free Audio Editing On Linux"
    youtube_id: "I3EzrQ3ZYo4"
    source: "Open Source Tonight (YouTube)"
    official: false
  - title: "A brief tutorial for Ocenaudio, an audio editor"
    youtube_id: "5t5QqBCkAYk"
    source: "SPOHP111 (YouTube)"
    official: false
  - title: "ocenaudio - 3 - Basic Audio Manipulation and Editing"
    youtube_id: "1hzd1W7h9r4"
    source: "Osirus (YouTube)"
    official: false
  - title: "OCENAUDIO: l’alternativa SEMPLICE ad Audacity, GRATIS!"
    youtube_id: "pYP2-y-ivdI"
    source: "Matteo Orlandi (YouTube)"
    official: false
mentions:
  - outlet: TechRadar
    title: "Ocenaudio review"
    url: https://www.techradar.com/reviews/ocenaudio
    note: "Finds it less intimidating than Audacity while still capable; short on built-in effects compared with a DAW."
  - outlet: Audiofanzine
    title: "Friday's Freeware: Ocenaudio"
    url: https://en.audiofanzine.com/digital-audio-editor/ocenaudio/ocenaudio/news/a.play,n.16537.html
    note: "Freeware pick covering the real-time effect preview and VST support."
  - outlet: Bedroom Producers Blog
    title: "Free Recording Software"
    url: https://bedroomproducersblog.com/free-vst-plugins/recording-software/
    note: "Listed among free recording and editing tools."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "Reviews and tutorials call it quick, simple and a friendlier alternative to Audacity for single-file editing; the usual caveats are the lack of multitrack and a modest set of built-in effects."
---

## Summary
A free audio editor for Windows, macOS and Linux. You open a recording, select parts of the waveform, cut, paste and apply effects or VST plugins while hearing a live preview, and check the sound in a spectrogram view. It suits podcasters, teachers, researchers and musicians who need quick edits to single files without learning a DAW.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- single-file / audio editor → function, not a Feel

## Missing / to check
- Developer name: the site only says "the ocenaudio development team"; a Qt showcase page (search result text, showroom.qt.io not reachable) says development began in 2009 at LINSE, a research group at the Federal University of Santa Catarina, Brazil. Not stated on ocenaudio.com, so left out of the listing.
- First release: the official version history starts at 2.0.1 (7 Mar 2014). A Windows-only version 1 existed earlier (date unknown), so first_release is low confidence.
- Images: the official screenshots are from older versions (Mac OS X Aqua and Windows 7 window frames); no newer official screenshot found on ocenaudio.com. Layout matches the current app as far as tutorial thumbnails show, but swap when a current official image appears.
- Mentions: TechRadar, Audiofanzine and BPB pages were not opened (hosts not reachable); titles and notes from search results. Dates not seen. A TechRadar note says its review covers an older version.
- Community: the site links only an old Google+ page and an email address; no forum, Discord, subreddit or current social account found.
- Famous use: searched Sound On Sound and music outlets; no sourced use found.
- Equipboard: not checked (host not reachable).
- Several demos are generic tutorials; a channel called Editify posts many "How to … in Ocenaudio 2025?" videos that look templated and were left out.

## History
- 2026-12-09 created and published by agent (batch 12A, thin shelves), requested by Gad; filed under Audio editors: ocenaudio.com calls it "a cross-platform, easy to use, fast and functional audio editor". Facts from ocenaudio.com (home, download, features, whatis, donate, whatsnew version list) and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (izotope-rx, wooji-juice-hokusai-audio-editor); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (fxchainplayer); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): photosounder joined the shelf; differentiators still hold, added to `vs`.
