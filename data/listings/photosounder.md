---
schema_version: 13
name: "Photosounder"
slug: photosounder
developer: Michel Rouzic
developer_note: "Sold under the Photosounder name; Rouzic also makes SplineEQ and Spiral"
category: utilities/audio-editors
platforms: [Windows, macOS]
platforms_note: "Windows 7+ 64-bit and macOS 10.9+ (Apple Silicon build since 1.12) from photosounder.com; Steam sells the Windows version; Linux via Wine only"
formats: [Standalone]
price_usd: 59
price_model: paid
price_note: "$59 for a full commercial licence on photosounder.com and on Steam (9 Dec 2026) · free demo on photosounder.com (no saving, a short silence every 12 seconds)"
difficulty: intermediate
difficulty_reason: "Painting on a spectrogram is quick to try, but useful edits mean learning its resolution settings, layers and operations; tutorials and docs help."
first_release: "2008-12"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "Photosounder 1.12.1, 18 Jul 2026 (changelog). Version 1.0, 17 Dec 2008. Steam release 11 Aug 2026."
added: 2026-12-09
differentiators:
  - text: "Imports any JPEG, PNG or BMP picture and plays it as sound, and exports sounds as images to edit in a graphics program."
    vs: &peers [acon-digital-acoustica-8, audacity, fxchainplayer, izotope-rx, ocenaudio, rogue-amoeba-fission, steinberg-spectralayers-pro, steinberg-wavelab-pro, twistedwave-audio-editor, wooji-juice-hokusai-audio-editor]
  - text: "Built for creating as much as cleaning: image tools on the spectrogram for sci-fi textures, extreme stretches and resynthesis, alongside noise and click removal."
    vs: *peers
  - text: "A one-person, standalone app for $59 that has been updated since 2008."
    vs: *peers
keywords:
  - k: visual
    why: "Sound is shown and edited as an image: time across, pitch up, brightness for loudness."
  - k: experimental
    why: "Turns photographs, fractals and drawings into sound."
  - k: detailed
    why: "Isolate single harmonics or clicks that an EQ can't reach."
  - k: spacey
    why: "The developer pitches it for otherworldly textures, ambient pads and sci-fi sounds."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://photosounder.com/
stores:
  - label: "Photosounder"
    url: https://photosounder.com/buy.php
  - label: "Steam (Windows)"
    url: https://store.steampowered.com/app/4923680/
links:
  - label: "Developer"
    url: https://photosounder.com/
  - label: "Download (demo)"
    url: https://photosounder.com/download.php
  - label: "Tutorials"
    url: https://photosounder.com/tutorials.php
  - label: "Documentation"
    url: https://photosounder.com/documentation.php
  - label: "Changelog"
    url: https://photosounder.com/changelog.php
images:
  - src: /images/tools/photosounder/ui-1.webp
    alt: "Photosounder: a song's spectrogram with the import dialog setting frequency range and time resolution"
    source: "Image: Michel Rouzic"
    permission: "official store page, https://store.steampowered.com/app/4923680/ (screenshot, version 1.12), downloaded 2026-12-09"
  - src: /images/tools/photosounder/ui-2.webp
    alt: "Photosounder: glowing yellow curves of a synthesized sound on a dark blue spectrogram"
    source: "Image: Michel Rouzic"
    permission: "official store page, https://store.steampowered.com/app/4923680/ (screenshot, version 1.12), downloaded 2026-12-09"
  - src: /images/tools/photosounder/ui-3.webp
    alt: "Photosounder: a painting loaded onto the spectrogram to be played as sound"
    source: "Image: Michel Rouzic"
    permission: "official store page, https://store.steampowered.com/app/4923680/ (screenshot, version 1.12), downloaded 2026-12-09"
demos:
  - title: "I'm officially releasing Photosounder 1.12"
    youtube_id: "J5GZnCrnfog"
    source: "Photosounder (YouTube)"
    official: true
  - title: "Photosounder 101 - Introduction to the editing tools"
    youtube_id: "mVuX1POU6Dw"
    source: "Photosounder (YouTube)"
    official: true
  - title: "The Sound of Fractals & Photographs"
    youtube_id: "W8MCAXhEsy4"
    source: "Photosounder (YouTube)"
    official: true
  - title: "Cursor-Controlled Time Stretching"
    youtube_id: "fPngRgFZISI"
    source: "Photosounder (YouTube)"
    official: true
  - title: "HAL 9000's voice played 200 times slower"
    youtube_id: "zTi_HwdlJ20"
    source: "Photosounder (YouTube)"
    official: true
  - title: "How to teach a bird to sing a picture of a bird"
    youtube_id: "e7issEgU1Qk"
    source: "Photosounder (YouTube)"
    official: true
mentions:
  - outlet: CDM
    title: "Sound to Pixels and Back Again: Isolating Instruments with Photosounder"
    url: https://cdm.link/sound-to-pixels-and-back-again-isolating-instruments-with-photosounder/
    note: "Shows instruments being isolated from a mix by editing the image, and compares it with MetaSynth."
  - outlet: MusicRadar
    title: "Meet the programmers: Photosounder"
    url: https://www.musicradar.com/news/tech/meet-the-programmers-photosounder-586600
    note: "Interview with Michel Rouzic on why he modelled a sound tool on image editing."
community:
  places:
    - type: Forum
      status: official
      url: https://www.kvraudio.com/forum/viewforum.php?f=155
      note: "Photosounder's subforum on KVR, linked from photosounder.com"
    - type: Discord
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/Photosounder
    - label: "Blog"
      url: https://photosounder.com/blog/index.html
used_by: []
---

## Summary
An editor and synthesizer that turns sound into a picture and pictures into sound. A recording becomes a spectrogram (time across, pitch up, brightness for loudness) that you edit with image tools: paint, erase, blur, select and filter, then hear the result. Any image can be imported and synthesized, and audio and images go in and out as WAV, AIFF, PNG and other files. It's for sound designers after strange textures, musicians who want to make sound from images, and anyone who needs to cut a single noise out of a recording.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Filed under Audio editors because the developer leads with "image-sound editor" ("audio editor/synthesizer"). Alternative: Instruments › Experimental, next to MetaSynth and Virtual ANS, for its image-to-sound synthesis.
- Older reviews quote EUR 25 non-commercial / EUR 99 commercial prices; the current site and Steam say $59.
- Used by: searches in MusicRadar, Sound On Sound, MusicTech, Mix and Attack found nothing; a KVR forum thread about a Call of Duty trailer is not a primary source.
- Reddit and Equipboard not checked.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Audio editors: the site title is "Image-sound editor & synthesizer" and Steam calls it "a spectral audio editor and synthesizer". Facts from photosounder.com, its changelog, the Steam API and YouTube oEmbed.
