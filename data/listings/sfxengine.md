---
schema_version: 13
name: "SFXEngine"
slug: sfxengine
developer: Cornutopia Software
developer_note: "Sold under the IndieSFX name (indiesfx.co.uk); the developer also makes games such as Flatspace"
category: instruments/experimental
platforms: [Windows]
platforms_note: "Windows 10 and 11, 64-bit (Steam only)"
formats: [Standalone]
price_usd: 19.99
price_model: paid
price_note: "$19.99 on Steam (9 Dec 2026), with 13 engines · more engines sold as Bolt-on DLC, and sound packs in SFXEngine format · free SFXEngine Demo on Steam"
difficulty: intermediate
difficulty_reason: "Chaining engines is simple, but modulating parameters with wav-file modulators and managing environments and libraries takes some learning."
first_release: "2023-06"
first_release_confidence: medium
last_update: "2026"
last_update_note: "Steam release 23 Jun 2023; the developer says it was written in 2004 and used professionally since. Latest Steam news is a Retro sound pack, 25 Feb 2026; last program update date not found."
added: 2026-12-09
differentiators:
  - text: "Builds game sound effects from up to twelve engines in series, from oscillators and samples to custom effects such as Oxyverb and Tuned Flange."
    vs: &peers [alexander-zolotov-virtual-ans-3, audiothing-noises, jsm-digital-engineering-rippusion, magenta-ddsp-vst, neutone-morpho, newfangled-audio-generate, nu-cat, raylib-rfxgen, semilla-ai, sonic-charge-synplant-2, spitfire-audio-artist-collaborations, spitfire-audio-mercury, spitfire-audio-resonate, spitfire-audio-tenebra, tekit-audio-dubsiren, tensorpunk-mace, tensorpunk-vaelis, u-and-i-software-metasynth, u-he-triple-cheese, vendaval, vesperplatte]
  - text: "Any parameter can be modulated, and the modulators are wav files you can import, draw or edit."
    vs: *peers
  - text: "Library tools for whole projects: shared Environments (a cavern, a tunnel) and batch rendering of every sound to wav."
    vs: *peers
  - text: "More engines are sold separately as Bolt-on DLC on Steam."
    vs: *peers
keywords:
  - k: modular
    why: "Sounds are built by chaining plug-in engines and modulating any parameter."
  - k: cinematic
    why: "Made for designing effects for games and picture: explosions, doors, blasters."
  - k: detailed
    why: "Render at 8 kHz to 192 kHz in 16-bit or 32-bit float, with auto-trimming."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://store.steampowered.com/app/2438590/SFXEngine/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/2438590/SFXEngine/
links:
  - label: "Developer (IndieSFX)"
    url: https://www.indiesfx.co.uk
  - label: "SFXEngine Demo (Steam)"
    url: https://store.steampowered.com/app/2443490/
images:
  - src: /images/tools/sfxengine/ui-1.webp
    alt: "SFXEngine: sound list, engine chain, a red modulator graph and a green waveform of the rendered sound"
    source: "Image: Cornutopia Software"
    permission: "official store page, https://store.steampowered.com/app/2438590/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/sfxengine/ui-2.webp
    alt: "SFXEngine: a project with a sine-shaped modulator and the list of available engines"
    source: "Image: Cornutopia Software"
    permission: "official store page, https://store.steampowered.com/app/2438590/ (screenshot), downloaded 2026-12-09"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board"
  channels:
    - label: "Bluesky"
      url: https://bsky.app/profile/indiesfx.bsky.social
    - label: "Facebook"
      url: https://www.facebook.com/cornutopiasoftware/
used_by: []
---

## Summary
A Windows program for building sound effects in a modular way. Each sound is a program of up to twelve engines in series, plug-ins that generate sound (oscillators, samples) or change it (filters, distortions, reverbs), and every parameter can be driven by a modulator stored as a wav file. Environments apply shared processing to a whole set of sounds, and a renderer saves the lot as wav files at any sample rate. It's for game developers and sound designers who need lots of effects quickly.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- The developer site (indiesfx.co.uk) only links to Steam; Steam is the `url`.
- Filed in Experimental next to rfxgen (sound-effect generators). Alternative: Workstations › Modular & patching, or Effects, since it also processes existing sounds.
- SFXEngine's own trailers are hosted on Steam; YouTube videos by the developer (SFXEngine Samples, Creation Speed, An Exploding Chicken) failed the oEmbed check, so none are listed. Don't confuse it with "sfxengine", an unrelated AI web tool.
- Bolt-on DLC prices not read. No press mentions found. Reddit not checked. Used by: none found.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Experimental: the developer calls it "sound creation software ... for the creation of sound effects in a modular way", closest to rfxgen on that shelf. Facts from the Steam API, store page and Steam news.
