---
schema_version: 14
name: "Featherbreath"
slug: alaudra-featherbreath
developer: "Alaudra"
category: effects/pitch-vocal
platforms: [macOS, Windows]
platforms_note: "macOS 10.15+ (Apple silicon and Intel) · Windows 10/11, 64-bit · CLAP in the Max level only · no AAX, so not for Pro Tools · installers aren't signed yet, so Mac and Windows warn before opening them"
formats: [VST3, AU, CLAP, Standalone]
prices:
  - { label: "Lite", usd: 9 }
  - { label: "Pro", usd: 19, note: "adds Soften, Learn, live waveform and presets" }
  - { label: "Max", usd: 39, note: "adds the Smart detector, Delta, A/B and CLAP" }
price_model: paid
price_note: "One-time prices on alaudra.com, 2026-12-26 · 14-day trial of every feature, no account or card · KVR has a half-price offer until 3 January 2027"
difficulty: beginner
difficulty_reason: "Put it first on the vocal track and press play; five knobs refine what it catches."
first_release: "2026-12"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Version 0.5.1 on alaudra.com, 2026-12-26; no changelog found"
added: 2026-12-26
peers_checked: 2026-12-31
differentiators:
  - text: "Its Smart detector (Max) is a small trained model that tells breaths from soft words and runs on your computer, offline."
  - text: "Keep room tone aims to stop each breath at the room's own background instead of silence."
  - text: "Learn listens to five seconds of a singer and sets the sensitivity for that voice."
  - text: "Looks 200 ms ahead to catch a breath from its start, so it's for mixing and editing, not for recording through."
keywords:
  - k: automatic
    why: "Finds the breaths and turns them down without drawn volume curves."
  - k: transparent
    why: "Lowers breaths rather than cutting them, and leaves the rest alone."
  - k: lightweight
    why: "One job; the maker measures about 1–2% of one CPU core."
tags: []
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-26
url: https://alaudra.com/featherbreath
stores: []
links:
  - label: Developer
    url: https://alaudra.com/featherbreath
  - label: Video guides
    url: https://alaudra.com/featherbreath-videos
  - label: Support
    url: https://alaudra.com/support
images:
  - src: /images/tools/alaudra-featherbreath/interface.webp
    alt: "Featherbreath with breaths marked in amber on a live waveform, and knobs for Sensitivity, Reduction, Soften, Min Length and Fade"
    source: "Image: Alaudra"
    permission: "official site, https://alaudra.com/featherbreath, downloaded 2026-12-26"
demos:
  - title: "How to Reduce Breaths in Vocals | Featherbreath Before & After"
    youtube_id: AtjxORPIgRk
    source: "Alaudra (YouTube)"
    official: true
    kind: short
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@Alaudra
    - label: Instagram
      url: https://www.instagram.com/alaudrahq
    - label: TikTok
      url: https://www.tiktok.com/@alaudrahq
    - label: X
      url: https://x.com/alaudrahq
used_by: []
---

## Summary
A plug-in that finds the breaths between vocal phrases and turns them down by up to 40 dB, so you don't have to draw volume curves. It checks whether each sound has a voice-like pitch and how loud it is next to the voice, then lowers the breath with a short fade. For singers, podcasters and mixers cleaning up vocals or speech.
