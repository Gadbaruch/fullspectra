---
schema_version: 13
name: "VoiSona"
slug: voisona
developer: Techno-Speech
developer_note: "Japanese voice-synthesis company (Techno-Speech, Inc.) behind VoiSona"
category: instruments/real-instruments/voices
instrument: [voice]
tags: [ai]
platforms: [Windows, macOS, iOS]
platforms_note: "Windows and macOS: standalone editor plus VSTi and AU plug-in · iPhone and iPad (iOS 17 or later): standalone app and AUv3, released 26 Dec 2024 · VoiSona's site says CeVIO Creative Studio and CeVIO AI voice libraries cannot be used"
formats: [Standalone, VST3, AU, AUv3]
price_usd: 0
price_model: freemium
price_note: "Editor and the Chis-A voice are free · other voices are sold per library: e.g. SELENA at ¥880 a month, ¥6,600 a year or ¥13,200 to buy outright on voisona.com (sale prices ¥748 / ¥5,610 / ¥11,220 until 10 Dec 2026) · on iOS, voices are in-app purchases at $24.99 each · any voice sings the first 10 seconds of a song before you buy it"
difficulty: intermediate
difficulty_reason: "Notes and lyrics on a piano roll sing straight away; shaping phoneme timing, pitch and voice quality by hand takes practice."
first_release: "2022"
first_release_confidence: medium
last_update: "2026"
last_update_note: "Voice libraries keep being added (MECHASUZUKA in July 2026, per search results of voisona.com news); the iOS app's latest notes add compressed MusicXML and PC-project (.tssln) import; exact app version date not read"
added: 2026-12-08
differentiators:
  - text: Unlike the others on this shelf, it also runs on iPhone and iPad, as a standalone app and an AUv3 plug-in.
    vs: &vp [ace-studio, cevio-ai, dreamtonics-synthesizer-v-studio-2-pro, eastwest-hollywood-choirs, emvoice-one, neutrino, openutau, orchestral-tools-tallinn, spitfire-audio-eric-whitacre-choir, spitfire-audio-mervyn-warren-choir, yamaha-vocaloid7]
  - text: The editor and the Chis-A voice are free; other voices are rented monthly or yearly or bought outright, and each can be tried on 10 seconds of a song.
    vs: *vp
  - text: You move the start of each phoneme on the timeline and draw pitch, vibrato, volume and huskiness freehand over the AI's curves.
    vs: *vp
keywords:
  - k: realistic
    why: "AI voice synthesis aimed at reproducing human singing, with falsetto and vowel drops entered as lyric symbols."
  - k: detailed
    why: "Phoneme timing, pitch, volume, vibrato, voice quality and huskiness can all be edited by hand."
  - k: automatic
    why: "Enter notes and lyrics, or import MIDI or MusicXML, and the AI sings the part."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://voisona.com/song/
stores:
  - label: "App Store"
    url: https://apps.apple.com/app/voisona/id6478200421
links:
  - label: "Developer"
    url: https://voisona.com/song/
  - label: "Manual"
    url: https://voisona.com/song/manual/
images:
  - src: /images/tools/voisona/ui-1.webp
    alt: "VoiSona editor: piano roll with lyric-labelled notes and the AI pitch curve, transport and tempo panel on the left and parameter tabs along the top"
    source: "Image: Techno-Speech"
    permission: "official site, https://voisona.com/song/ (image_1_sp), downloaded 2026-12-08; not cropped"
  - src: /images/tools/voisona/ui-2.webp
    alt: "VoiSona editor with several parameter lines (pitch and others) overlaid on the notes for adjustment"
    source: "Image: Techno-Speech"
    permission: "official site, https://voisona.com/song/ (image_2_3_sp), downloaded 2026-12-08; not cropped"
demos:
  - title: "【VoiSona】多言語歌唱デモ【Chis-A [tʃíːseɪ]】"
    youtube_id: "VpPHQTSh0bo"
    source: "VoiSona公式 (YouTube)"
    official: true
  - title: "【VoiSona公式デモソング】アルタミラ -English ver.- (1 chorus) / ねじ式【Chis-A [tʃíːseɪ]】"
    youtube_id: "rDv-QsGYyPY"
    source: "VoiSona公式 (YouTube)"
    official: true
  - title: "LIFEAWAY ft. VoiSona SELENA (Official Demo)"
    youtube_id: "moJuQITtHvs"
    source: "Chorical (YouTube)"
    official: false
  - title: "Follow Me (English ver.) ft. VoiSona Ying Can (Editor View)"
    youtube_id: "AzRyE-AGC0Y"
    source: "Chorical (YouTube)"
    official: false
  - title: "So, you want to tune CeVIO/VoiSona but only understand Synth V or VOCALOID? 【VSU Lecture 1】"
    youtube_id: "GLGLzTRymQo"
    source: "JazzyWasseh (YouTube)"
    official: false
mentions:
  - outlet: The Beat Community
    title: "Techno-Speech, Inc. release VoiSona, a free download"
    url: https://thebeatcommunity.com/2024/12/30/techno-speech-inc-release-voisona-a-free-download/
    note: "News of the free iPhone and iPad version, with the Chis-A voice included."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Wiki
      status: unofficial
      url: https://cevio.fandom.com/wiki/VoiSona
      note: "Fan wiki covering CeVIO and VoiSona voices"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@VoiSonaOfficial
used_by: []
---

## Summary
Techno-Speech's AI singing synthesizer. You write notes and lyrics on a piano roll, or import MIDI or MusicXML, pick a voice, and the AI sings the part; you can then move phoneme timing and draw pitch, vibrato, volume, voice quality and huskiness over its curves. It runs as a standalone editor or a plug-in on Windows and Mac, and as an app and AUv3 on iPhone and iPad, with Japanese, English and Chinese voices from many artists and companies. It suits producers who need sung vocals without a singer, and the vocal-synth community.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- First release: 2022 inferred from the site's copyright line and a first-anniversary notice dated September 2023 (search results); the exact date was not read.
- Formats: the site says "VSTi"; VST3 assumed as the current VST format, not confirmed.
- Licence for commercial use of each voice is set per voice library (license page not read).
- Mention title reconstructed from the article URL (the search result showed no headline); the article was not read.
- Chorical videos are from a voice-library maker, not Techno-Speech, so they are marked not official.
- Used by: none found.

## History
- 2026-12-08 created and published by agent (batch 10b, thin shelves), requested by Gad; filed under Real instruments › Voices next to CeVIO AI and Synthesizer V: the site says it "realistically reproduces human singing". Tagged [ai] (the site calls it "AI singing software"). Facts from voisona.com (song page, SELENA price table), the App Store (iOS app, in-app prices, version notes), search results (dates) and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peer `eastwest-hollywood-choirs` (batch 13b): still hold, `vs` updated (Claude).
