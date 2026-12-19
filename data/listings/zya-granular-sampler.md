---
schema_version: 14
name: "Multi-Touch Granular Sampler"
slug: zya-granular-sampler
developer: ZYA
developer_note: "ZYA is the name Ehsan Ziya publishes under (GitHub: zya, site zya.cc)"
category: instruments/sample-based/granular
platforms: [Web]
platforms_note: "Runs in the browser with Web Audio; the developer lists Chrome, Firefox and Safari, and Chrome and Safari on iPad. Multi-touch plays up to three voices"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free web app with no account; source code on GitHub under the MIT licence (checked 14 Dec 2026)"
licence: "MIT"
difficulty: intermediate
difficulty_reason: "Clicking a waveform makes sound at once, but getting useful textures means understanding grain density, spread and envelopes."
first_release: "2014-01"
first_release_confidence: high
last_update: "2021-08"
last_update_note: "Last code change: a merged bug fix for an offset error, 16 Aug 2021 (GitHub zya/granular)"
added: 2026-12-14
peers_checked: 2026-12-19
keywords:
  - k: experimental
    why: "Turns any dropped-in recording into clouds of tiny grains."
  - k: hands-on
    why: "You play by holding and moving on the waveform itself: across picks the position, up and down sets the loudness."
  - k: evolving
    why: "Moving through the sample while grains fire gives shifting, smeared textures."
  - k: lightweight
    why: "Opens in a browser tab with nothing to install."
differentiators:
  - text: "Runs in a web browser with nothing to install: drop in any audio file or use one of two included samples."
  - text: "Played by touching the waveform, with up to three fingers as three grain voices on a tablet."
  - text: "Free and open source under the MIT licence, and released as a Chrome Experiment in 2014."
  - text: "Has no recording, saving or MIDI: it's only a live instrument, with attack, release, density, spread, pan and transpose controls."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://zya.github.io/granular/
stores: []
links:
  - label: "Web app"
    url: https://zya.github.io/granular/
  - label: "Source code (GitHub)"
    url: https://github.com/zya/granular
  - label: "Experiments with Google"
    url: https://experiments.withgoogle.com/granular-synthesiser
images:
  - src: /images/tools/zya-granular-sampler/ui-1.webp
    alt: "Multi-Touch Granular Sampler in the browser: a white waveform of the included guitar sample on black, with attack, release, density, spread and pan dials and transpose buttons below"
    source: "Image: ZYA (screenshot by Fullspectra)"
    permission: "screenshot of the live web app, https://zya.github.io/granular/, taken 2026-12-14"
demos: []
mentions:
  - outlet: Experiments with Google
    title: "Granular Synthesiser by ZYA"
    url: https://experiments.withgoogle.com/granular-synthesiser
    date: "2014-01"
    note: "Listed in Google's Chrome Experiments collection as a multi-touch granular synth built on Web Audio and Processing.js."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/zya/granular/issues
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
  sentiment: "No reviews or threads found; Reddit not reachable from this session."
used_by: []
used_by_note: "None found."
---

## Summary
A free granular instrument that runs in the browser. Load an audio file (or one of the two included samples) and hold the mouse or a finger on its waveform: the horizontal position picks where grains are read from and the height sets their loudness, while dials set grain attack, release, density, spread and pan. It's for anyone who wants to try granular synthesis on their own sounds without installing anything.
