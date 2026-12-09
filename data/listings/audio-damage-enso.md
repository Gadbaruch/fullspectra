---
schema_version: 13
name: "Enso"
slug: audio-damage-enso
developer: Audio Damage
developer_note: "Maker of plug-ins, iOS apps and Eurorack modules; also makes Quanta 2 and Axon 3"
category: workstations/live-looping
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "Desktop: macOS 10.13 or later (Apple Silicon supported), Windows, Linux (VST, VST3) per search results · iOS: separate Enso Looper app for iPhone and iPad, iOS 16 or later, AUv3 plug-in plus a standalone mode · presets (with the audio buffer) are shared between desktop and iOS"
formats: [VST3, AU, AAX, AUv3, Standalone]
price_usd: 79
price_model: paid
price_note: "Desktop $79 (search results: launch price $59 until 4 Apr 2019, normally $79) · iOS $7.99 on the App Store (8 Dec 2026), no subscription, free updates · audiodamage.com was not reachable to confirm current desktop price"
difficulty: intermediate
difficulty_reason: "One button records and loops; sectors, independent head speeds and feedback-path effects take practice, and reviewers found sector setup fiddly."
first_release: "2019-03"
first_release_confidence: medium
last_update: "2026-09"
last_update_note: "iOS 1.4.1 on 1 Sep 2026 after 1.4.0 (11 Aug), a de-clicking and sound-quality update (App Store version history) · desktop version history not read"
added: 2026-12-08
differentiators:
  - text: Its record and play heads are separate, each with its own through-zero speed from −4x to +4x, so you can overdub forwards while playing backwards.
    vs: [circular-labs-mobius, dublive, expert-sleepers-augustus-loop, jambl, korg-ikaossilator, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, sooperlooper]
  - text: Tape-style saturation and hiss, filters and chorus can sit in the feedback path, so a loop wears down with every pass.
    vs: [circular-labs-mobius, dublive, expert-sleepers-augustus-loop, jambl, korg-ikaossilator, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, sooperlooper]
  - text: Sold as a desktop plug-in for Mac, Windows and Linux and as a separate iPhone and iPad AUv3, with one preset format that can carry the audio buffer.
    vs: [circular-labs-mobius, dublive, expert-sleepers-augustus-loop, jambl, korg-ikaossilator, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, sooperlooper]
  - text: MIDI Slice mode cuts the loop into 4 to 16 equal pieces to play from a MIDI controller.
    vs: [circular-labs-mobius, dublive, expert-sleepers-augustus-loop, jambl, korg-ikaossilator, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, sooperlooper]
keywords:
  - k: live
    why: "One-button record and overdub with a MIDI CC page laid out for foot control."
  - k: lo-fi
    why: "Tape-style saturation and hiss in the feedback path age the loop like tape."
  - k: experimental
    why: "Decoupled heads at odd and reversed speeds make 'things get strange', as Audio Damage puts it."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.audiodamage.com/
stores:
  - label: "App Store (iOS: Enso Looper)"
    url: https://apps.apple.com/us/app/enso-looper/id1449640589
links:
  - label: "Developer"
    url: https://www.audiodamage.com/
images:
  - src: /images/tools/audio-damage-enso/ui-1.webp
    alt: "Enso interface: transport and length controls, a circular loop display with play and record heads, sector and speed controls, and tape, filter, chorus and level sections"
    source: "Image: Audio Damage"
    permission: "App Store, https://apps.apple.com/us/app/enso-looper/id1449640589 (iPad screenshot 1), downloaded 2026-12-08; cropped to the interface, removing a headline banner; shows v1.0.0"
  - src: /images/tools/audio-damage-enso/ui-2.webp
    alt: "Several Enso windows open at once, including the preset browser and MIDI settings pages"
    source: "Image: Audio Damage"
    permission: "App Store, https://apps.apple.com/us/app/enso-looper/id1449640589 (iPad screenshot 2), downloaded 2026-12-08; not cropped"
demos:
  - title: "Audio Damage Enso - Introduction"
    youtube_id: "sbOn6qdb0ZQ"
    source: "Audio Damage, Inc. (YouTube)"
    official: true
  - title: "Sectors and Loop Windowing with Enso"
    youtube_id: "g8ZF_veKvy0"
    source: "Andre LaFosse (YouTube)"
    official: false
  - title: "ENSO Real Time Audio Looper by Audio Damage - AUv3 - Tutorial for the iPad"
    youtube_id: "_RRkTOT4sg4"
    source: "The Sound Test Room (YouTube)"
    official: false
  - title: "Enso Looper | plug-in looping with tape effects"
    youtube_id: "5IkUtOBkbBo"
    source: "Implied Music (YouTube)"
    official: false
  - title: "Ambient Live looping with Enso and Waldorf Iridium / M"
    youtube_id: "5omxG2ESzi4"
    source: "Martin Stürtzer (YouTube)"
    official: false
mentions:
  - outlet: Sound On Sound
    title: "Audio Damage Enso"
    url: https://www.soundonsound.com/reviews/audio-damage-enso
    date: "2020-06"
    note: "Nick Rothwell likes the feedback textures but flags sync and quantising limits when switching sectors and modes."
  - outlet: MusicRadar
    title: "Audio Damage Enso review"
    url: https://www.musicradar.com/reviews/audio-damage-enso
    date: "2019"
    note: "Computer Music review, 4/5: tape-style sound and reversing and retiming loops are the highlights; sector setup is fiddly."
  - outlet: MusicRadar
    title: "Audio Damage's Enso will let you live your best looping life"
    url: https://www.musicradar.com/news/audio-damages-enso-will-let-you-live-your-best-looping-life
    date: "2019"
    note: "Launch news for the desktop plug-in and iOS AUv3."
community:
  places:
    - type: Forum
      status: none-found
      note: "audiodamage.com not reachable (verification page), so the site's community links were not checked"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@AudioDamageInc
used_by: []
---

## Summary
A looper plug-in modelled on pedal loopers and reel-to-reel tape loops: press one button to record, again to loop, with up to five minutes of stereo audio, host-synced or free-running. The play and record heads move independently at their own speeds, four sectors let you crossfade between loop regions, and tape-style saturation, hiss, filters and chorus can sit in the feedback path. It runs in a DAW on Mac, Windows and Linux and as an AUv3 on iPhone and iPad, and suits live loopers and sound designers who want loops that change as they repeat.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- tape → suggest: vintage or lo-fi

## Missing / to check
- audiodamage.com shows a "Verifying your connection" page to this session, so the desktop product page (exact URL, current price, formats, CLAP, version) was not read. Desktop facts come from the App Store text ("also available for Mac, Windows, and Linux at audiodamage.com") and search results (Plugin Boutique, MusicRadar). The url points to the home page until the product path is confirmed.
- Linux formats (VST, VST3) and macOS minimum from search results only.
- Standalone: the iOS app has a standalone mode; a desktop standalone was not confirmed.
- The interface image shows v1.0.0; the current version may look different.
- No sourced famous use found.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Workstations › Live looping: the App Store text says "Enso is a looper. Not a phrase sampler, not a beat slicer: a real looper". Facts from the US App Store page (description, version history, screenshots), search results (desktop launch, price, reviews) and YouTube oEmbed. Existing differentiators on circular-labs-mobius and sooperlooper reworded because Enso also loads as a VST3 on Windows and macOS and runs on Linux.
- 2026-12-08 differentiators re-checked against new shelf peer(s) Augustus Loop (batch 11); still hold, slug(s) added to vs (Claude).
