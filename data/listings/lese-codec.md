---
schema_version: 14
name: Codec
slug: lese-codec
developer: Lese
category: effects/lo-fi-degrade
platforms:
- macOS
- Windows
platforms_note: macOS, Intel and Apple Silicon (VST3, AU, AAX) · Windows (VST3, AAX)
formats:
- VST3
- AU
- AAX
price_usd: 0
price_model: free
price_note: 'Free on lese.io: leave an email address and the link to Codec and Sweep is sent to you (15 Dec 2026)'
difficulty: beginner
difficulty_reason: About ten controls and an interactive tutorial.
first_release: 2022-08
first_release_confidence: high
last_update: 2026-05
last_update_note: Version 2.1 (Lese blog, 24 May 2026)
keywords:
- k: glitchy
  why: Lost packets can repeat, shuffle or be guessed at.
- k: lo-fi
  why: Sounds like a bad call or a low-bitrate stream.
- k: gritty
  why: Crunch pushes part of the spectrum hard through the encoder.
- k: experimental
  why: Built on audio compression instead of tape, vinyl or bit depth.
differentiators:
- text: Built around Opus, the audio codec its maker says Discord and WhatsApp use, with separate voice and music modes.
- text: Disorder shuffles packets at random, next to Loss, which drops them or holds and repeats them.
- text: Regen feeds the output back through the encoder, so the damage builds up with every pass.
tags: []
url: https://lese.io/plugin/codec/
stores:
- label: Plugin Boutique
  url: https://www.pluginboutique.com/product/2-Effects/32-Bit-Crusher/9645-Codec
links:
- label: Codec (free)
  url: https://lese.io/plugin/codec/
- label: Manual
  url: https://docs.lese.io/plugins/codec/
images:
- src: /images/tools/lese-codec/ui.webp
  alt: 'Codec interface in pink and dark red: a pixel display above Loss, Bitrate and Disorder dials'
  source: 'Image: Lese'
  permission: official site, https://lese.io/plugin/codec/, 2026-12-15, cropped to the interface
- src: /images/tools/lese-codec/crunch.webp
  alt: Codec with its Crunch curve open above the same dials
  source: 'Image: Lese'
  permission: official site, https://lese.io/plugin/codec/, 2026-12-15
demos:
- title: Lese - Codec 2.0 (Demo)
  youtube_id: u37hmHPJRcY
  source: Lese Audio Technologies (YouTube)
  official: true
- title: Lese - Codec 2.0 (Overview)
  youtube_id: R6jj8YJ8Ejs
  source: Lese Audio Technologies (YouTube)
  official: true
- title: Free Degradation Plugin - Codex 2 by lese (No Talking)
  youtube_id: H6iqLjg-XhY
  source: Elektronick Musick (YouTube)
  official: false
- title: Internet Compression As A Plugin??
  youtube_id: WXklcy2DwC8
  source: TheChrisVella (YouTube)
  official: false
mentions:
- outlet: MusicRadar
  title: Codec is a free VST/AU audio degradation plugin that gives you the sound of a dodgy internet connection
  url: https://www.musicradar.com/news/lese-codec-free-vst-plugin
  date: 2022-08
  note: Launch news on the first version.
- outlet: MusicTech
  title: 12 of MusicTech’s favourite free plugins and software releases in 2022
  url: https://musictech.com/guides/buyers-guide/12-of-musictechs-favourite-free-plugins-and-software-releases-in-2022/
  date: 2022-12
  note: Included in the magazine’s round-up of the year’s free releases.
community:
  places:
  - type: Discord
    status: official
    url: https://discord.gg/YMA3HzNeqY
    note: Invite from lese.io, 15 Dec 2026
  channels:
  - label: YouTube
    url: https://www.youtube.com/@lese-audio
  - label: Instagram
    url: https://www.instagram.com/lese.io/
  - label: Facebook
    url: https://www.facebook.com/lese.io/
  - label: X
    url: https://x.com/lese_audio
used_by: []
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: '2026-12-15'
added: '2026-12-15'
peers_checked: 2026-12-26
industry_use: none found
---

## Summary
An effect that degrades sound the way the internet does. It encodes and decodes audio inside your DAW in real time, then lets you lower the bitrate, lose or shuffle packets and feed the result back in. For glitchy textures, broken calls and crushed drums.
