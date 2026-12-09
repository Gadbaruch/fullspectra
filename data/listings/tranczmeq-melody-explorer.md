---
schema_version: 13
name: "Melody Explorer"
slug: tranczmeq-melody-explorer
developer: TranczMeq
developer_note: "Credited as developer and publisher on Steam; runs a mostly Japanese-language gaming YouTube channel with one Melody Explorer tutorial"
category: utilities/midi-tools
platforms: [Windows]
platforms_note: "Steam (Windows 10); the developer says SteamOS and macOS versions are in preparation, date TBD"
formats: [Standalone]
price_usd: 5.99
price_model: paid
price_note: "$5.99 on Steam, Early Access (9 Dec 2026); a free demo with limited features is on Steam"
difficulty: beginner
difficulty_reason: "Pick a scale and a chord and the computer keyboard is remapped so every key fits; no piano or theory skills needed."
first_release: "2026-07"
first_release_confidence: high
last_update: "2026-07"
last_update_note: "Steam Early Access release 28 Jul 2026; no update notes found on Steam"
added: 2026-12-09
keywords:
  - k: scale-locked
    why: "The developer promises you 'will never play a wrong note': keys are remapped to the chosen scale and chord."
  - k: hands-on
    why: "Played live from the QWERTY keyboard, with chord changes and modifiers on hotkeys."
  - k: real-time
    why: "A performance tool: it sends MIDI as you play and names the current chord in real time."
  - k: educational
    why: "Shows chord degrees and note names on every key across 46 scales, from modes to Hirajoshi."
differentiators:
  - text: "Turns the computer keyboard into a scale-mapped instrument: pick a triad in a scale and each row lays out root, third, fifth and tension notes."
    vs: &peers [almamplayer, armonymaker, audiomodern-riffer, auxdemux-kollatz, dystopian-waves-krusis, feelyoursound-chordpotion, fugue-machine-rubato, hand-link, imitone, landr-composer, melodizer, midinous, mixed-in-key-captain-plugins, omg-instruments-bluearp, pitch-innovations-fluid-chords-2, pocketdial, scaler-music-scaler-3, signls, skynr-midi, stochas, trackbout-ripchord, tram-sequencer, w-a-production-instachord-2, xfer-cthulhu, zaneh-piano-trainer, oz-chord-player, mpe-keys, koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music]
  - text: "Hotkey chord modifiers (sus, b9, #11, 13 and more) change the voicing as you play, with alternative chromatic and piano layouts on Shift and Alt."
    vs: *peers
  - text: "A standalone Windows app that plays the system's General MIDI synth or sends MIDI to a DAW; no plug-in."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://store.steampowered.com/app/4939510/Melody_Explorer/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/4939510/Melody_Explorer/
links:
  - label: "Steam page (no developer site)"
    url: https://store.steampowered.com/app/4939510/Melody_Explorer/
images:
  - src: /images/tools/tranczmeq-melody-explorer/ui-1.webp
    alt: "Melody Explorer: a C major triad row above chord modifier buttons, and a QWERTY keyboard layout labelled with root, third, fifth and tension degrees"
    source: "Image: TranczMeq"
    permission: "official store page, https://store.steampowered.com/app/4939510/Melody_Explorer/ (screenshot 1), downloaded 2026-12-09"
  - src: /images/tools/tranczmeq-melody-explorer/ui-2.webp
    alt: "Melody Explorer in D Dorian with the Em triad and sus4 modifier selected, showing Esus4 as the current chord"
    source: "Image: TranczMeq"
    permission: "official store page, https://store.steampowered.com/app/4939510/Melody_Explorer/ (screenshot 2), downloaded 2026-12-09"
demos:
  - title: "Melody Explorer Short Tutorial — Play Music on QWERTY (Zero Wrong Notes)"
    youtube_id: "J_Ovju27Ne0"
    source: "TranczMeq (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@tranczmeq
  sentiment: "No Steam user reviews yet (9 Dec 2026)."
used_by: []
---

## Summary
A Windows app that turns the computer keyboard into a scale-aware instrument. You choose a root and one of 46 scales, pick a chord from the scale's triads, and the keys are remapped so rows run root, third, fifth and tension notes; hotkeys add sus, flat-nine, sharp-eleven and other modifiers while the screen names the chord. It plays the system's General MIDI synth or sends MIDI to a DAW or software synth. It's for beginners, game developers and composers sketching chord changes on a laptop without a MIDI controller.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- QWERTY / no hardware → suggest: hands-on (used)

## Missing / to check
- Shelf: the developer calls it "a standalone music creation and performance tool" that "sends robust MIDI outputs directly to any DAW"; filed under MIDI tools as a chord and scale helper. Alternative: Toys › Musical toys (it's aimed at casual hobbyists too).
- The screenshots show an MPE checkbox and a MIDI channel field; MPE output not described in the text.
- Early Access, 1 tutorial video, no reviews, no press, no developer site: reality confidence medium.
- The Steam demo is a separate app (store.steampowered.com/app/4947600, per search result); not linked.
- Reddit, Equipboard not checked; used by: none found.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad; filed under MIDI tools: Steam describes "a standalone music creation and performance tool designed specifically for QWERTY keyboards" that maps keys by scale and sends MIDI to a DAW. Facts from the Steam store API and page, the developer's YouTube tutorial (oEmbed) and search results.
- 2026-12-09 differentiators checked against all 25 live listings on the shelf plus the two added in the same Steam round (Claude).
- 2026-12-09 differentiators re-checked against peers added the same day (koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music): still hold, `vs` updated (Claude).
