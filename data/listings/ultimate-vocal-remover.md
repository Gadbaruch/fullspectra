---
schema_version: 12
name: "Ultimate Vocal Remover"
slug: ultimate-vocal-remover
developer: Anjok07
developer_note: "Open-source project led by core developers Anjok07 and aufr33 (per the GitHub README); bundles models from other researchers"
category: utilities/stem-separation
platforms: [Windows, macOS, Linux]
platforms_note: "Installers for Windows 10+ and macOS Big Sur+ (Apple Silicon and Intel); Linux (Debian- and Arch-based) runs from source · Nvidia GPUs speed it up; AMD support is limited (separate branch)"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT); donations accepted"
licence: "Code: MIT · Models: Demucs (Défossez/Meta), MDX-Net (Kuielab & Woosung Choi), VR architecture (tsurumeso), MDX23C weights (ZFTurbo); other models trained by the UVR team; no separate weights licence stated"
difficulty: intermediate
difficulty_reason: "One click splits a song, but choosing between dozens of models and settings is confusing and the documentation is thin."
first_release: "2020-07"
first_release_confidence: low
last_update: "2025-01"
last_update_note: "Last full release v5.6 (26 Sep, year not shown on GitHub; MDX23C support); later patch builds named UVR_Patch_10_6_23 and UVR_Patch_1_15_25; README development update dated 6 Oct 2026"
added: 2026-12-07
keywords:
  - k: automatic
    why: "Drop in a song, pick a model, and it splits vocals and instruments on its own."
  - k: detailed
    why: "Exposes many separation models and fine settings (chunk sizes, spec modes, ensembles)."
  - k: experimental
    why: "A model zoo of community-trained networks you can chain and compare."
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: draft
backfill_review: none
curator: Gad
approved_by: []
url: https://ultimatevocalremover.com/
stores: []
links:
  - label: "Developer"
    url: https://ultimatevocalremover.com/
  - label: "GitHub"
    url: https://github.com/Anjok07/ultimatevocalremovergui
  - label: "Releases"
    url: https://github.com/Anjok07/ultimatevocalremovergui/releases
images:
  - src: /images/tools/ultimate-vocal-remover/ui-1.webp
    alt: "Ultimate Vocal Remover v5.6 main window: input/output, process method, model choice and Start Processing"
    source: "Image: Anjok07 / Ultimate Vocal Remover"
    permission: "official repository README, https://github.com/Anjok07/ultimatevocalremovergui, downloaded 2026-12-07"
demos:
  - title: "How To Remove Vocals From A Song (UVR5 Quick Guide)"
    youtube_id: "9EaOJhj2f7A"
    source: "Matt Perdition (YouTube)"
    official: false
  - title: "UVR5 Tutorial with Audio Examples "
    youtube_id: "9kzlr6otFqU"
    source: "Audio Source Separation using Neural Networks (YouTube)"
    official: false
  - title: "How to extract vocals from ANY song (UVR 5)"
    youtube_id: "dMv2y9wfqb0"
    source: "Janne Tower (YouTube)"
    official: false
  - title: "How to remove vocals from a song with Ultimate Vocal Remover"
    youtube_id: "w-rFZ6eGAIo"
    source: "UKE SONG (YouTube)"
    official: false
  - title: "How to extract vocals from ANY song with Ultimate Vocal Remover (UVR 5)"
    youtube_id: "ykOKwz3eRUQ"
    source: "soundlearn (YouTube)"
    official: false
  - title: "Split Songs into Stems with Ultimate Vocal Remover 5  – Step by Step Tutorial!"
    youtube_id: "z8LJ6MJfS5E"
    source: "The Budget Guitarist! (YouTube)"
    official: false
  - title: "How to Separate Vocals and Instruments Using Ultimate Vocal Remover For Free"
    youtube_id: "zUqwRxFdtVQ"
    source: "Philoeruditeconcepts (YouTube)"
    official: false
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "Remove Vocals For FREE With Ultimate Vocal Remover"
    url: https://bedroomproducersblog.com/2023/07/25/ultimate-vocal-remover/
    date: "2023-07"
    note: "Hands-on look at the free app; results judged useful on real mixing projects, if not as clean as paid editors."
  - outlet: "MusicRadar"
    title: "I tested 11 of the best stem separation tools"
    url: https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw
    note: "Group test: praises the MDX-Net vocal extraction and the depth of settings, warns about the macOS install steps."
  - outlet: "MusicTech"
    title: "I tested 9 of the best stem separation tools. Here's how they compare"
    url: https://musictech.com/guides/buyers-guide/best-stem-separation-tools/
    note: "Buyer's guide that gives UVR an honourable mention as the free, local option with a similar set of algorithms."
  - outlet: "Sound On Sound"
    title: "Case Study: The evolving world of stem separation"
    url: https://www.soundonsound.com/techniques/case-study-evolving-world-stem-separation
    note: "Technique feature that names UVR as a go-to choice for vocals among current separators."
community:
  places:
    - type: GitHub Discussions
      status: official
      url: https://github.com/Anjok07/ultimatevocalremovergui/discussions
      note: "Linked from the GitHub repository"
  channels: []
  sentiment: "KVR and Gearspace users rate it among the strongest free separators, especially for vocals; recurring complaints are the confusing interface, the large download and the 44.1 kHz limit."
used_by: []
---

## Summary
A free, open-source desktop app that splits finished songs into vocals, instruments and other stems using neural networks. Its draw is choice: it bundles and downloads many separation models (MDX-Net, Demucs, VR architecture, MDX23C) and lets you tune, chain and ensemble them on your own computer. It suits remixers, DJs and producers who want local, free separation and don't mind some trial and error.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- free → n/a (price is a filter, not a keyword)
- local / offline → suggest: new (processing runs on your own machine)

## Missing / to check
- Research tools could not open ultimatevocalremover.com, YouTube (oEmbed), MusicRadar or Bedroom Producers Blog in this session; facts come from the GitHub repo pages (fetched) and search results. Recheck price/donation link, social links and the download page on the developer site.
- Demos: candidate videos checked with YouTube oEmbed on 2026-12-07; any that no longer exist (or were AI-generated demo channels) were dropped.
- first_release: GitHub shows v2.2.0-GUI dated "20 Jul" with no year; it predates v4.0.1 (13 Nov) and the "July 2021" beta model pack, so 2020-07 is an inference (low). Check the release datetime or commit log.
- last_update: release pages show no years; 2025-01 is read from the patch file name UVR_Patch_1_15_25. A third-party PyPI changelog mentions a v5.6.1. Check.
- Mention dates for MusicRadar, MusicTech and SOS not seen; mention notes are from search summaries, not full reads.
- Discord: an official server may exist (a mirror's credits file links a Discord channel) but no invite seen on official pages. Socials not checked.
- Industry use: dedicated searches (SOS, MusicTech, MusicRadar, Mix, Tape Op, Attack) found no named producer use. Equipboard not checked.
- Bundles Demucs (already listed as data/listings/demucs.md, Code › AI models); consider cross-linking as related.
- macOS install reportedly needs temporarily lowering security settings (MusicRadar, per search summary); risk_label kept at none as builds come from the official repo. Check signing.

## History
- 2026-12-07 draft created by agent (empty-shelves batch), requested by Gad; filed under Stem separation: the GitHub README calls it a "GUI for a Vocal Remover that uses Deep Neural Networks"
- 2026-12-07 demos added after YouTube oEmbed checks (7 verified)
- 2026-12-07 1 official interface image(s) added (sources in permission)
