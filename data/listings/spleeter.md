---
schema_version: 13
name: Spleeter
slug: spleeter
developer: Deezer Research
developer_note: "Research team of the Deezer streaming service, Paris"
category: code/ai-music-models
platforms: [macOS, Windows, Linux]
platforms_note: "Python library and command-line tool (pip or conda) on TensorFlow · GPU optional · pretrained 2-, 4- and 5-stem models download automatically"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (code MIT)"
licence: "Code: MIT · Weights: no licence stated (the README says only the code is MIT-licensed; pretrained models download from the project's GitHub releases)"
difficulty: intermediate
difficulty_reason: "One command splits a song, but you need Python and the command line."
first_release: "2019-11"
first_release_confidence: medium
last_update: "2025-04"
last_update_note: "2.4.2 on PyPI (3 Apr 2025); repository pushed Oct 2026"
added: 2026-12-07
differentiators:
  - text: "Deezer's stem splitter from 2019: two, four or five stems."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, magenta-realtime, musicgen, rave, stable-audio-open, yue]
  - text: "Lightweight and still behind various apps."
    vs: *peers
keywords:
  - k: high-level
    why: "One command splits a mix into vocals/accompaniment, four or five stems."
  - k: minimal
    why: "No interface of its own: a command-line tool and Python library."
  - k: lightweight
    why: "Fast, small models that run on an ordinary CPU, faster still on a GPU."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
url: https://research.deezer.com/projects/spleeter.html
approved_by: [claude]
approved_on: 2026-12-07
stores: []
links:
  - label: Developer
    url: https://research.deezer.com/projects/spleeter.html
  - label: Source code (GitHub)
    url: https://github.com/deezer/spleeter
images:
  - src: /images/tools/spleeter/logo.webp
    alt: "Spleeter logo"
    source: "Image: Deezer"
    permission: "official repo, https://github.com/deezer/spleeter (images/spleeter_logo.png), downloaded 2026-12-07; resized from 25900 px wide"
demos:
  - title: "spleeter demo"
    youtube_id: "XY_DmktIRIM"
    source: "Dylan Beattie (YouTube)"
    official: false
  - title: "Spleeter from Deezer as a source separation tool for music tracks featuring Grimes & Katy Perry"
    youtube_id: "i_cmfULNwtA"
    source: "Philip Vollet (YouTube)"
    official: false
  - title: "How to use Spleeter to extract your mp3 song file to 5 stems (Vocals, Drum, Bass, Piano, Other)"
    youtube_id: "33673ROdP7w"
    source: "Tech Planet HK (YouTube)"
    official: false
mentions:
  - outlet: "CDM"
    title: "Deezer's Spleeter is an open source AI tool to split stems, for remixes or ... karaoke?"
    url: https://cdm.link/deezers-spleeter-open-source-ai-tool-to-split-stems/
    date: "2019-11"
    note: "Hands-on look: command line only, fast on GPU, trained mostly on rock-style material."
  - outlet: "MusicRadar"
    title: "Deezer introduces Spleeter, a free tool that anyone can use to create stems from stereo audio files"
    url: https://www.musicradar.com/news/deezer-introduces-spleeter-a-free-tool-that-anyone-can-use-to-create-stems-from-stereo-audio-files
    date: "2019-11"
    note: "Launch news."
  - outlet: "Sound On Sound"
    title: "Case Study: The Evolving World Of Stem Separation"
    url: https://www.soundonsound.com/techniques/case-study-evolving-world-stem-separation
    note: "Covers Spleeter's 2/4/5-stem models in a wider look at separation tools."
  - outlet: "Music Business Worldwide"
    title: "Deezer's new in-app remix feature lets users speed up and modify tracks"
    url: https://www.musicbusinessworldwide.com/deezers-new-in-app-remix-feature-lets-users-speed-up-and-modify-tracks-by-celine-dion-and-other-artists-with-full-rights-compliance/
    note: "Deezer says Spleeter was the original version of its in-app stem tech."
community:
  places:
    - type: Gitter
      status: official
      url: https://gitter.im/spleeter/community
      note: "Linked from the README"
    - type: GitHub Issues
      status: official
      url: https://github.com/deezer/spleeter/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
Deezer's open-source stem splitter: give it a finished song and it separates vocals from accompaniment, or splits into four or five stems (vocals, drums, bass, piano, other). Released in 2019, it was the first free separator many producers tried and still powers various apps; newer models such as Demucs usually give cleaner results. Runs from the command line or Python.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- stem-separation → suggest: new (also pending on Demucs)

## Missing / to check
- Weights licence: the README states "The code of Spleeter is MIT-licensed" and says nothing about the pretrained models. Shown as "no licence stated"; Gad to decide whether that's enough to list (hard rule: show AI model licences). Note: the README also contains a line addressed to AI agents about licensing questions; ignored as page content.
- Maintenance: no release since Apr 2025 (2.4.2); repo still pushed in 2026.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.
- CDM and MusicRadar dates set to Nov 2019 (launch month), not confirmed per article; SOS and MBW dates not captured.
- First release: repo created Sep 2019, public launch Nov 2019 (per launch coverage). Medium confidence.

## History
- 2026-12-07 draft created by agent (Code batch 2), requested by Gad. Filed under AI music models (transforms audio, like Demucs): GitHub "Deezer source separation library including pretrained models".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).
