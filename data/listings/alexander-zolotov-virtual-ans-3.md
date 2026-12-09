---
schema_version: 13
name: "Virtual ANS 3"
slug: alexander-zolotov-virtual-ans-3
developer: Alexander Zolotov (WarmPlace)
developer_note: "Independent developer (NightRadio) behind SunVox and PixiTracker"
category: instruments/experimental
platforms: [iOS, Android, Windows, macOS, Linux]
platforms_note: "iPhone and iPad, iOS 12 or later; also listed for Apple silicon Macs through the App Store ('Designed for iPad') · Android, Windows, macOS and Linux versions are on the developer's site (named in the App Store description; platforms per Synthtopia and Rekkerd) · AUv3 and Audiobus on iOS"
formats: [Standalone, AUv3]
price_usd: 5.99
price_model: paid
price_note: "$5.99 on the App Store (US) · Rekkerd and CDM (2019) describe the desktop versions as a free download with donations welcome; current desktop and Android terms not checked"
difficulty: intermediate
difficulty_reason: "Drawing a sound on the sonogram works at once, but composing with brushes, pure tones and spectral images takes practice, and the manual is written for desktop shortcuts."
first_release: "2013-09"
first_release_confidence: low
last_update: "2025-10"
last_update_note: "iOS v3.0.4, 3 Oct 2025 (App Store version history): better 32-bit WAV export, JPEG orientation, new example files. Version 3.0 came out in June 2019 (CDM, Synthtopia). First release is the earliest dated article seen (Synthtopia, Sep 2013); older versions existed."
added: 2026-12-09
tags: [emulation]
differentiators:
  - text: "Recreates the ANS, Evgeny Murzin's 1938–1958 Soviet photoelectronic synthesizer, on which music is drawn as a spectrogram played by banks of pure tones."
    vs: &peers [audiothing-noises, magenta-ddsp-vst, neutone-morpho, semilla-ai, sonic-charge-synplant-2, spitfire-audio-artist-collaborations, spitfire-audio-mercury, spitfire-audio-resonate, spitfire-audio-tenebra, tensorpunk-mace, tensorpunk-vaelis, u-and-i-software-metasynth, u-he-triple-cheese, newfangled-audio-generate, raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren, sfxengine, jsm-digital-engineering-rippusion]
  - text: "Runs on iPhone and iPad as an AUv3 instrument and in Audiobus, and also on Android, Windows, macOS and Linux."
    vs: *peers
  - text: "Turns a WAV file or live microphone input into an editable sonogram and back, and plays PNG, JPEG or GIF pictures as sound."
    vs: *peers
keywords:
  - k: visual
    why: "You paint the sound itself: pitch runs up the screen, time across it, and brushes set the tones."
  - k: experimental
    why: "The developer pitches it at 'everyone who loves experiments', for microtonal and spectral music."
  - k: spacey
    why: "Known for deep, drifting atmospheres like the original ANS heard in Tarkovsky's Solaris and Stalker."
  - k: vintage
    why: "Simulates a photoelectronic instrument built in the Soviet Union between 1938 and 1958."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://warmplace.ru/soft/ans
stores:
  - label: "App Store (iOS)"
    url: https://apps.apple.com/us/app/virtual-ans-3/id1465860248
links:
  - label: "Developer (homepage, manual, other systems)"
    url: https://warmplace.ru/soft/ans
  - label: "Changelog"
    url: https://warmplace.ru/soft/ans/changelog.txt
images:
  - src: /images/tools/alexander-zolotov-virtual-ans-3/ui-1.webp
    alt: "Virtual ANS 3 on iPad: a sonogram of red, orange and yellow brush strokes against a piano-key pitch ruler, with editing buttons along the bottom"
    source: "Image: Alexander Zolotov"
    permission: "official store page, https://apps.apple.com/us/app/virtual-ans-3/id1465860248 (iPad screenshot), downloaded 2026-12-09; not cropped"
  - src: /images/tools/alexander-zolotov-virtual-ans-3/ui-2.webp
    alt: "Virtual ANS 3 brush panel open over a green spectrogram, with opacity, scale and spacing settings and brush shapes"
    source: "Image: Alexander Zolotov"
    permission: "official store page, https://apps.apple.com/us/app/virtual-ans-3/id1465860248 (iPad screenshot), downloaded 2026-12-09; not cropped"
  - src: /images/tools/alexander-zolotov-virtual-ans-3/ui-3.webp
    alt: "Virtual ANS 3 polyphonic synth mode: frequency lines and an ADSR envelope panel over a coloured spectrogram"
    source: "Image: Alexander Zolotov"
    permission: "official store page, https://apps.apple.com/us/app/virtual-ans-3/id1465860248 (iPad screenshot), downloaded 2026-12-09; not cropped"
demos:
  - title: "Virtual ANS 3 Demo"
    youtube_id: "w6oWWiw7zTc"
    source: "Alexander Zolotov (YouTube)"
    official: true
  - title: "Virtual ANS: Intro"
    youtube_id: "TR6lwvBuZnM"
    source: "Alexander Zolotov (YouTube)"
    official: true
  - title: "Virtual ANS: Making a Brush from the Voice"
    youtube_id: "Ss6arb_RV4I"
    source: "Alexander Zolotov (YouTube)"
    official: true
  - title: "Virtual ANS 3 spectral synthesis music demo #2 by Roikat"
    youtube_id: "1Xgjy_PkVgU"
    source: "Roikat (YouTube)"
    official: false
  - title: "Creative Sound Design Tutorial: How to Make Evolving Soundscapes with VirtualANS"
    youtube_id: "YSzr5skHcJw"
    source: "Critical Vibrations (YouTube)"
    official: false
  - title: "Virtual ANS! Holy Crap You Can Draw Sound"
    youtube_id: "WpZADSCKa3Y"
    source: "Mark DeSimone (YouTube)"
    official: false
mentions:
  - outlet: CDM
    title: "Jam like you're in a Tarkovsky film with this major app update"
    url: https://cdm.link/2019/06/virtual-ans-3-spectral-synthesis/
    date: "2019-06"
    note: "News on version 3: MIDI control, a polyphonic synth mode and AUv3 on iOS."
  - outlet: Synthtopia
    title: "Virtual ANS 3 Recreates Unusual Russian Photoelectronic Synthesizer"
    url: https://www.synthtopia.com/content/2019/06/05/virtual-ans-3-recreates-unusual-russian-photoelectronic-synthesizer/
    date: "2019-06"
    note: "Launch news for version 3 and background on the original ANS."
  - outlet: Rekkerd
    title: "Virtual ANS free spectral synthesizer updated to v3.0 incl. AUv3"
    url: https://rekkerd.org/virtual-ans-free-spectral-synthesizer-updated-to-v3-0-incl-auv3/
    note: "Update news listing the v3 features and the platforms."
  - outlet: CDM
    title: "Three free spectral synths to try after the new Serum spectral oscillator"
    url: https://cdm.link/three-free-spectral-synths/
    note: "Picks Virtual ANS as one of three free spectral synths to try."
  - outlet: Synthtopia
    title: "Virtual ANS Synthesizer For iOS, Mac, Windows, Linux & Android For People Searching For Something New"
    url: https://www.synthtopia.com/content/2013/09/19/virtual-ans-synthesizer-for-ios-mac-windows-linux-android-for-people-searching-for-something-new/
    date: "2013-09"
    note: "Early news on the cross-platform version."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube (Alexander Zolotov)"
      url: https://www.youtube.com/@AlexanderZolotov
used_by: []
---

## Summary
A software simulator of the ANS, a Soviet photoelectronic synthesizer on which composers drew music as a spectrogram. You paint on a sonogram with brushes (pitch up the screen, time across it) and an unlimited bank of pure tone generators plays it back; you can also load pictures or turn recordings into images and edit them. Version 3 adds MIDI control and a polyphonic synth mode. It's for sound designers and experimental composers who want drawn, spectral and microtonal sound.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- spectral / microtonal → suggest: new (method words, probably not Feels)

## Missing / to check
- warmplace.ru (homepage, changelog, desktop and Android downloads) was not reachable from this session; the URLs come from the App Store description. Desktop and Android prices and the current version number outside iOS are unchecked; the desktop versions were free in 2019 (Rekkerd, CDM).
- First release: the earliest dated coverage found is Synthtopia, Sep 2013; Rekkerd's older "Image To Sound Converter" post suggests earlier versions (date not seen).
- Famous use: the original ANS was used by Artemiev, Schnittke and Kreichi and in Tarkovsky films (App Store text), but that's the hardware, not this app. No sourced use of Virtual ANS found.
- Mentions: summaries from search results; pages not read in full.
- Reddit, Instagram and TikTok: nothing specific found.

## History
- 2026-12-09 created and published by agent (batch 13b, thin shelves), requested by Gad. Replaces Krotos Reformer Pro, whose site now redirects to a host not reachable here. Filed under Instruments › Experimental: the App Store page calls it a "graphics editor for drawing music and sound" and a "software simulator of the unique Russian synthesizer ANS"; tagged emulation. Facts from the US App Store page, CDM, Synthtopia and Rekkerd (search results) and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (tensorpunk-mace, tensorpunk-vaelis); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `newfangled-audio-generate` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): sfxengine joined the shelf; differentiators still hold, added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peer(s) jsm-digital-engineering-rippusion (Steam round): still hold, `vs` updated (Claude).
