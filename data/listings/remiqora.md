---
schema_version: 14
name: "Remiqora"
slug: remiqora
developer: "inikolax"
category: workstations/new-experimental
platforms: [Windows, macOS, Linux]
platforms_note: "Windows with an NVIDIA card, or an Apple Silicon Mac: experimental, unsigned installers · Linux (NVIDIA): set up from source · the first launch downloads from about 18 GB to about 90 GB, depending on the models you pick"
formats: [Standalone]
price_usd: 0
price_model: "open-source"
price_note: "Free download with no account; some Stable Audio 3 models need a free Hugging Face sign-in"
licence: "App: MIT · Models have their own licences: ACE-Step 1.5 is MIT · YuE2 is CC BY-NC 4.0 with a permission for individual creators (companies need a licence) · Stable Audio 3 uses the Stability AI Community License (free below $1M yearly revenue) · ACE Music V1 Flash has its own community licence (tell its makers above $500,000 yearly revenue) · YuE2’s instrumental add-on, SheetSage2 and MuScriptor are non-commercial · no licence is stated for Demucs’s weights"
difficulty: "intermediate"
difficulty_reason: "One phrase is enough for a first song; picking engines, editing notes and arranging parts take more learning."
first_release: "2026-09"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "Version 0.9.0, 15 Dec 2026 (GitHub, marked as a pre-release)"
added: 2026-12-17
peers_checked: 2026-12-19
keywords:
- k: generative
  why: "AI models write and perform whole songs, parts and sounds."
- k: high-level
  why: "You describe a song in a phrase and a local language model writes the prompt."
- k: hands-on
  why: "Notes, stems, parts and effects can all be edited on a timeline afterwards."
differentiators:
- text: "An AI arranger listens to the tracks you choose and writes a new part, such as drums, bass or strings, as variants on their own lanes."
- text: "Switches between four music models (YuE2, ACE-Step, Stable Audio 3 and ACE Music) on one graphics card, stopping one before it starts the next."
- text: "Opens the sung melody as a piano roll or sheet music, so you can fix the notes before the song is sung."
- text: "Exports stems with a Reaper project or a DAWproject file, to finish the song in another DAW."
tags: [ai, open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-17
url: https://remiqora.com/
stores: []
links:
- label: "Developer"
  url: https://remiqora.com/
- label: "GitHub (manual, licences)"
  url: https://github.com/inikolax/remiqora
- label: "Releases"
  url: https://github.com/inikolax/remiqora/releases
images:
- src: /images/tools/remiqora/ui-1.webp
  alt: "Remiqora’s editor: melody, vocal and drum tracks on a timeline with a piano roll below"
  source: "Image: Remiqora"
  permission: "official GitHub repo, https://github.com/inikolax/remiqora (docs/screenshots/en/23-editor-instruments.png), downloaded 2026-12-17"
- src: /images/tools/remiqora/ui-2.webp
  alt: "The Create page with a style description, lyrics in blocks and a list of finished takes"
  source: "Image: Remiqora"
  permission: "official GitHub repo, https://github.com/inikolax/remiqora (docs/screenshots/en/22-ace-music.png), downloaded 2026-12-17"
- src: /images/tools/remiqora/ui-3.webp
  alt: "The notes editor: a sung melody in a piano roll, with chords above and lyrics below"
  source: "Image: Remiqora"
  permission: "official GitHub repo, https://github.com/inikolax/remiqora (docs/screenshots/en/17-notes.png), downloaded 2026-12-17"
demos:
- title: "What’s new in Remiqora 0.7: notes, library, editor and album covers"
  youtube_id: "MFBPrvuLIng"
  source: "Remiqora (YouTube)"
  official: true
- title: "Remiqora: a local AI music studio, introduction (Russian)"
  youtube_id: "_FhCul_q8qI"
  source: "Remiqora (YouTube)"
  official: true
- title: "What’s new in Remiqora 0.3: the AI arranger (Russian)"
  youtube_id: "wqHVxYX4Ml8"
  source: "Remiqora (YouTube)"
  official: true
mentions: []
community:
  places:
  - type: "GitHub Discussions"
    status: official
    url: https://github.com/inikolax/remiqora/discussions
  channels:
  - label: YouTube
    url: https://www.youtube.com/@Remiqora
used_by: []
---

## Summary
Remiqora is a free app for making songs with open AI models on your own computer. Describe a song in a phrase, edit the style and lyrics it suggests, and it generates takes you can split into stems, add parts to and mix on a multitrack timeline. It’s for people who want AI-made material they can keep working on, without a subscription or uploads. It needs a recent graphics card and a lot of disk space.
