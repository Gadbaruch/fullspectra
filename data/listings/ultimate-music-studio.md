---
schema_version: 14
name: Ultimate Music Studio
slug: ultimate-music-studio
developer: timoncool
developer_note: Open-source developer Ilya Timonin, also known as Nerual Dreming
category: workstations/new-experimental
platforms:
  - Windows
  - macOS
  - Linux
platforms_note: Windows 10/11 x64 · Linux (DEB, AppImage) and Apple Silicon Mac builds are experimental · a graphics card with 6 GB of memory or more is advised; runs on the processor alone, many times slower · 4–10 GB of disk per model set
formats:
  - Standalone
price_usd: 0
price_model: open-source
price_note: Free download from GitHub (17 Dec 2026); some optional cloud models run through OpenRouter
licence: "App: MIT · Models have their own licences: YuE2 is CC BY-NC 4.0 with a permission for individual creators (companies need a licence), and the SheetSage2 model used for covers is CC BY-NC 4.0 without it · ACE-Step 1.5 is MIT; ACE Music V1 Flash (added in 6.0) has its own community licence: commercial use is allowed, but offering it as a service needs a separate licence; MiniMax Music 3 has its own community licence with commercial terms · check any other model before commercial use"
difficulty: intermediate
difficulty_reason: A style and lyrics are enough for a first song; choosing models, editing scores and training take more learning.
first_release: 2026-09
first_release_confidence: high
last_update: 2026-12
last_update_note: Version 6.0.0, 15 Dec 2026 (GitHub)
added: 2026-12-17
peers_checked: 2026-12-19
keywords:
  - k: generative
    why: Writes whole songs with vocals from a style and lyrics.
  - k: high-level
    why: You describe the song; the model writes and performs it.
  - k: automatic
    why: Arranges and sings a whole song from a text description; you steer with words, not playing.
differentiators:
  - text: Runs song models such as YuE2, ACE Music V1 Flash, ACE-Step and MiniMax Music 3 on your own computer from one app, and compares takes made with different ones.
  - text: "With YuE2, a song comes with its score: change notes, chords or key and render it again."
  - text: Turns a finished song, stem or take into multi-instrument MIDI, and exports an Ableton Live project with stems.
  - text: Trains your own LoRA styles and singing voices on an NVIDIA card.
tags:
  - ai
  - open-source
  - generative
industry_use: none found
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
  - claude
approved_on: 2026-12-17
risk_label: use at your own risk
url: https://timoncool.github.io/YuE2-Studio/
stores: []
links:
  - label: Developer
    url: https://timoncool.github.io/YuE2-Studio/
  - label: Source and releases (GitHub)
    url: https://github.com/timoncool/YuE2-Studio
demos:
  - title: "Ditch Suno: This FREE AI Makes Full Songs on Your PC (No Limits)"
    youtube_id: 6OnV_80f6ko
    source: AI Controversy (YouTube)
    official: false
  - title: The Suno Killer is Here and It's FREE - It's called YuE2 Studio
    youtube_id: XxkGZU89FII
    source: AI VINCI - Automation with AI (YouTube)
    official: false
  - title: YuE2 Studio On Your Own PC | Free Local AI Music Generation
    youtube_id: -TjHGgxKwBU
    source: Wizzdome-Music (YouTube)
    official: false
  - title: Music AI GRATIS OFFLINE / NO INTERNET (Indonesian)
    youtube_id: JrNTvpoh318
    source: ArtSonica (YouTube)
    official: false
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/timoncool/YuE2-Studio/issues
  channels:
    - label: Telegram
      url: https://t.me/nerual_dreming
    - label: X
      url: https://x.com/nerualdreming
used_by: []
images:
  - src: /images/tools/ultimate-music-studio/ui-1.webp
    alt: Create screen with style and lyrics fields on the left, a song library in the middle and sheet music on the right
    source: "Image: timoncool"
    permission: official GitHub README (docs/screenshots/en-01-create.png), https://github.com/timoncool/YuE2-Studio, 2026-12-17
  - src: /images/tools/ultimate-music-studio/ui-2.webp
    alt: The score view, showing a generated song as sheet music
    source: "Image: timoncool"
    permission: official GitHub README (docs/screenshots/en-02-score.png), https://github.com/timoncool/YuE2-Studio, 2026-12-17
  - src: /images/tools/ultimate-music-studio/ui-3.webp
    alt: MIDI editor with a vocal line in the piano roll and velocity bars below
    source: "Image: timoncool"
    permission: official GitHub README (docs/screenshots/en-16-midi-editor.png), https://github.com/timoncool/YuE2-Studio, 2026-12-17
---

## Summary
Ultimate Music Studio, called YuE2 Studio until version 6, is a desktop app for making songs with open AI models on your own graphics card. You give it a style and lyrics; it writes and sings the song, then offers stems, a MIDI editor, voice swapping and mastering to finish it. It’s for people who want to generate and rework songs without a cloud subscription.
