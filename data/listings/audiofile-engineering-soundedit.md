---
schema_version: 14
name: "SoundEdit"
slug: audiofile-engineering-soundedit
developer: "Audiofile Engineering"
category: utilities/audio-editors
platforms: [macOS, iOS]
platforms_note: "macOS 14 or later, Apple silicon and Intel · iPhone and iPad, iOS 17 or later · the Audio Unit comes with the app"
formats: [AU, AUv3, Standalone]
prices:
  - { label: "Mac", platforms: [macOS], usd: 99.99, note: "one-time" }
  - { label: "iPhone and iPad", platforms: [iOS], usd: 29.99, note: "one-time" }
price_model: paid
price_note: "US prices from the maker’s page, 27 Dec 2026. The Mac and iPhone/iPad apps are bought separately, each with a 14-day trial. The Pro add-on is $49.99 on Mac and $14.99 on iPhone and iPad."
difficulty: intermediate
difficulty_reason: "Playing, trimming and chopping a sound is quick; the knob pages, layers and batch tools take a read of the help pages."
first_release: "2026-09"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "1.5.1 on Mac, 24 Dec 2026 (Mac App Store version history)"
added: 2026-12-27
peers_checked: 2027-01-02
keywords:
  - k: hands-on
    why: "Any open sound plays from a MIDI keyboard, pads or the computer keys."
  - k: detailed
    why: "A spectrogram lets you brush out a whistle or a hum, and a file can have up to 64 separate channels."
  - k: visual
    why: "Waveform, scope, goniometer and live spectrum share one window."
differentiators:
  - text: "Plays the open file as an instrument: polyphonic across the keys, with an envelope and filter per voice, or chopped into slices on pads."
  - text: "Edit history stays with the file after you quit, so you can step back through changes made days earlier."
  - text: "Also an Audio Unit: put it on a DAW track to play a sound from MIDI, or among a track’s effects to sample that track."
  - text: "The Pro add-on tags sounds by type, tempo and key, and builds kits for hardware samplers such as the MPC, OP-XY and EP-133."
tags: []
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://audiofile.engineering/soundedit/
stores:
  - {"label": "Mac App Store", "url": "https://apps.apple.com/us/app/soundedit-audio-loop-editor/id6761598947?mt=12"}
  - {"label": "App Store (iPhone, iPad)", "url": "https://apps.apple.com/us/app/soundedit-recorder-sampler/id6761598762"}
links:
  - {"label": "Developer", "url": "https://audiofile.engineering/soundedit/"}
  - {"label": "Help", "url": "https://soundedit.audiofile.engineering/help/"}
  - {"label": "Press kit", "url": "https://audiofile.engineering/soundedit/press/"}
images:
  - {"src": "/images/tools/audiofile-engineering-soundedit/editor.webp", "alt": "SoundEdit window with a loop cut into 17 numbered slices, and a scope, goniometer and EQ over a live spectrum below", "source": "Image: Audiofile Engineering", "permission": "press kit, https://audiofile.engineering/soundedit/press/, downloaded 2026-12-27, cropped to the app window"}
  - {"src": "/images/tools/audiofile-engineering-soundedit/library.webp", "alt": "SoundEdit Library listing a sample folder with name, waveform, length, format and folder columns", "source": "Image: Audiofile Engineering", "permission": "press kit, https://audiofile.engineering/soundedit/press/, downloaded 2026-12-27"}
  - {"src": "/images/tools/audiofile-engineering-soundedit/plugin.webp", "alt": "SoundEdit running as an Audio Unit on a track in Logic Pro, playing a four-bar groove", "source": "Image: Audiofile Engineering", "permission": "press kit, https://audiofile.engineering/soundedit/press/, downloaded 2026-12-27"}
demos: []
mentions:
  - {"outlet": "Synthtopia", "title": "Audiofile Engineering SoundEdit 1.5 Adds AUv3 Plugin, Denoise & DAW Sync", "url": "https://www.synthtopia.com/content/2026/12/25/audiofile-engineering-soundedit-1-5-adds-auv3-plugin-denoise-daw-sync/", "date": "2026-12", "note": "News of version 1.5: the plug-in for DAW tracks, a denoiser and new time displays."}
  - {"outlet": "Synthtopia", "title": "SoundEdit 1.4 Adds Sampler-Focused Loop Editing And Batch Conversion", "url": "https://www.synthtopia.com/content/2026/12/07/soundedit-1-4-adds-sampler-focused-loop-editing-and-batch-conversion/", "date": "2026-12", "note": "News of version 1.4: loop points that stay with the sound and a window for converting whole folders."}
community:
  channels:
    - { label: "Instagram", url: "https://www.instagram.com/weareaudiofile/" }
    - { label: "X", url: "https://x.com/weareaudiofile" }
used_by: []
---

## Summary
An audio editor for Mac, iPhone and iPad that treats every file as something to play. You record or open a sound, trim, repair and layer it, then play it from keys or as slices on pads. For producers and sound designers who prepare samples for a DAW or a hardware sampler.
