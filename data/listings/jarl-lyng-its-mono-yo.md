---
schema_version: 14
name: "It's mono, yo!"
slug: jarl-lyng-its-mono-yo
developer: "Jarl Lyng"
category: utilities/sample-management
platforms: [macOS]
platforms_note: "macOS 12 or later · Mac App Store build · works offline, no account"
formats: [Standalone]
price_usd: 0.99
price_model: paid
price_note: "One-time $0.99 on the Mac App Store, no in-app purchases (App Store and developer site, read 19 Dec 2026) · the source code is on GitHub under the MIT licence and can be built in Xcode 16"
difficulty: beginner
difficulty_reason: "Drop files or folders in, pick format, bit depth and sample rate, and convert; no audio knowledge needed."
first_release: "2026-02"
first_release_confidence: medium
last_update: "2026-10"
last_update_note: "v1.4.6, 21 Oct 2026 (CHANGELOG on GitHub and Mac App Store version history)"
added: 2026-12-19
keywords:
  - k: lightweight
    why: "A 285 KB app that does a single job."
  - k: minimal
    why: "Four steps: add files, set output, convert, show in Finder."
  - k: automatic
    why: "Converts whole folders of samples in one batch."
  - k: transparent
    why: "A plain downmix of both channels, with no processing added."
differentiators:
  - text: "Does one job: batch-converts stereo and multichannel WAV and AIFF files to mono for hardware samplers; it doesn't browse, tag or audition samples."
  - text: "Sums left and right at half level each, so hard-panned sounds survive, and folds 5.1 files down with ITU-R BS.775 weights."
  - text: "Converts whole sample packs with their subfolders kept, setting 16-bit, 24-bit or 32-bit float and 44.1, 48 or 96 kHz on the way out."
  - text: "The only open-source tool in this category (MIT licence); the Mac App Store build is a one-time $0.99."
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
licence: "MIT (source code)"
url: https://itsmonoyo.iamjarl.com/
stores:
  - label: "Mac App Store"
    url: https://apps.apple.com/us/app/its-mono-yo/id6758866918?mt=12
links:
  - label: "Developer"
    url: https://itsmonoyo.iamjarl.com/
  - label: "Source code (GitHub)"
    url: https://github.com/JarlLyng/It-s-mono-yo-
  - label: "Changelog"
    url: https://github.com/JarlLyng/It-s-mono-yo-/blob/main/CHANGELOG.md
images:
  - src: /images/tools/jarl-lyng-its-mono-yo/files.webp
    alt: "It's mono, yo! window with a drop area and a list of stereo WAV files from a sample folder"
    source: "Image: Jarl Lyng"
    permission: "official site, https://itsmonoyo.iamjarl.com/, 2026-12-19"
  - src: /images/tools/jarl-lyng-its-mono-yo/settings.webp
    alt: "It's mono, yo! output settings with WAV or AIFF, bit depth and sample rate choices"
    source: "Image: Jarl Lyng"
    permission: "official site, https://itsmonoyo.iamjarl.com/, 2026-12-19"
demos: []
mentions:
  - outlet: "Synthtopia"
    title: "It's mono, yo! Converts Sample Packs To Mono For Hardware Samplers"
    url: https://www.synthtopia.com/content/2026/12/18/its-mono-yo-converts-sample-packs-to-mono-for-hardware-samplers/
    date: "2026-12"
    note: "News piece listing the features, with the Sample Drum, Digitakt and SP-404 as example targets."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/JarlLyng/It-s-mono-yo-/issues
      note: "Bug reports and requests, linked from the developer site"
    - type: Discord
      status: none-found
    - type: Forum
      status: unofficial
      url: https://www.elektronauts.com/t/small-mac-app-for-batch-converting-samples-to-mono-for-digitakt/247850
      note: "The developer's launch thread on Elektronauts (closed)"
  channels: []
  sentiment: "The one forum thread found (Elektronauts, March 2026) was doubtful: users asked what it adds over Elektron Transfer, and the developer pitched it as a prep step for any mono sampler."
used_by: []
---

## Summary
A small Mac app that turns stereo (and multichannel) WAV and AIFF samples into mono files, in batches, for hardware samplers that play mono, such as the Elektron Digitakt, Roland SP-404 or Erica Synths Sample Drum. You drop in files or whole folders, choose WAV or AIFF, bit depth and sample rate, and it writes new mono copies with the folder layout kept and the originals untouched. For anyone loading sample packs onto hardware.
