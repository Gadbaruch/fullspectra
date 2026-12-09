---
schema_version: 13
name: "LSDj (Little Sound Dj)"
slug: lsdj
developer: Johan Kotlinski
developer_note: "Developer who started LSDj around 2000 and still updates it; has also written software for Teenage Engineering's OP-1 and KO-II"
category: workstations/trackers
platforms: [Windows, macOS, Linux]
platforms_note: "A Game Boy ROM: runs in a Game Boy emulator (the site recommends BGB on Windows, or on Mac/Linux through Wine, and SameBoy), on handheld emulators such as the RG300, or on an original Game Boy from a flash cartridge · builds for the Arduinoboy MIDI adapter and for GBA/NDS cartridges (Goomba)"
formats: [Standalone]
price_usd: 0
price_model: donation
price_note: "Free ROM download for personal and educational use; donations through PayPal keep it free · copying, publishing or selling the ROM is not allowed"
difficulty: advanced
difficulty_reason: "A keyboard-free tracker driven by the Game Boy's buttons, with song, chain, phrase, instrument and table screens to learn; the manual is essential."
first_release: "2000"
first_release_confidence: medium
last_update: "2025-06"
last_update_note: "v9.4.2 (official changelog, 4 Jun 2025): bug fixes"
added: 2026-12-08
differentiators:
  - text: "Runs on a Game Boy itself, from a flash cartridge, or in a Game Boy emulator, rather than as a desktop program."
    vs: &peers [8bitbubsy-ft2-clone, bassoontracker, deflemask, dn-famitracker, furnace, klystrack, milkytracker, openmpt, radium, renoise, schism-tracker, sunvox, 1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker, poketrack]
  - text: "Limited to the Game Boy's own 4-bit sound chip, with two pulse, one wave and one noise channel, plus sample playback and speech."
    vs: *peers
  - text: "Played entirely with the handheld's D-pad and buttons, so a whole song can be written on the Game Boy away from a computer."
    vs: *peers
  - text: "Syncs to other Game Boys, analog gear and MIDI, with a separate build for the Arduinoboy MIDI adapter."
    vs: *peers
keywords:
  - k: chiptune
    why: "Made for the Game Boy's sound chip and central to the chiptune scene."
  - k: lo-fi
    why: "4-bit Game Boy sound, with crunchy samples and noise."
  - k: hardware-like
    why: "Runs on real Game Boy hardware and is played with its buttons."
  - k: vintage
    why: "Turns a 1989 handheld console into a music instrument."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.littlesounddj.com/lsd/index.php
links:
  - label: "Developer (free ROM)"
    url: https://www.littlesounddj.com/lsd/index.php
  - label: "Downloads and manual"
    url: https://www.littlesounddj.com/lsd/latest/
  - label: "Changelog"
    url: https://www.littlesounddj.com/lsd/latest/CHANGELOG.rss
  - label: "LSDj Wiki"
    url: https://littlesounddj.fandom.com/wiki/Little_Sound_Dj
images:
  - src: /images/tools/lsdj/ui-1.webp
    alt: "LSDj phrase screen: a column of drum notes such as BD, SD and hi-hats with instrument and command columns"
    source: "Image: Little Sound Dj"
    permission: "official site, https://www.littlesounddj.com/lsd/index.php (shots/phrase.png), downloaded 2026-12-08; enlarged 4× without smoothing"
  - src: /images/tools/lsdj/ui-2.webp
    alt: "LSDj wave screen: a hand-drawn waveform on the wave channel's editing grid"
    source: "Image: Little Sound Dj"
    permission: "official site, https://www.littlesounddj.com/lsd/index.php (shots/wave.png), downloaded 2026-12-08; enlarged 4× without smoothing"
demos:
  - title: "Making music on Game Boy with LSDJ and Chipzel!"
    youtube_id: "h3A97N0sfks"
    source: "chipzel (YouTube)"
    official: false
  - title: "I Fight Dragons - Little Sound DJ (LSDJ) 101 - Chiptune Creation Tutorial"
    youtube_id: "edKVmtY6S3E"
    source: "I Fight Dragons (YouTube)"
    official: false
  - title: "Little Sound DJ Tutorial v9 3 9"
    youtube_id: "Y8N0fG-VGoA"
    source: "Erratrix (YouTube)"
    official: false
  - title: "How To Make Music With A Gameboy: Learn LSDJ"
    youtube_id: "8r8pcUQmB8Q"
    source: "Chippopotamus (YouTube)"
    official: false
  - title: "LSDJ: An Introduction"
    youtube_id: "Oodkwr6Wb4U"
    source: "Magic Hammer Music (YouTube)"
    official: false
  - title: "The Ultimate Beginner's Guide to Making Game Boy Chiptune"
    youtube_id: "UZLVooAeOjc"
    source: "Zerabosk (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "The history of making music with video games consoles"
    url: https://www.musicradar.com/music-tech/its-rumoured-to-have-been-used-by-everyone-from-bjork-to-aphex-twin-the-history-of-making-music-with-video-games-consoles
    date: "2024-11"
    note: "Feature on console music-making with Johan Kotlinski on why he wrote LSDj for the Game Boy Color, and that he still releases free updates."
  - outlet: "Synthtopia"
    title: "Making Music On A Game Boy With LSDj"
    url: https://www.synthtopia.com/content/2016/05/06/making-music-on-a-game-boy-with-lsdj/
    date: "2016-05"
    note: "Introduction to the tracker layout and the Game Boy's four channels."
  - outlet: "MusicRadar"
    title: "The ultimate chiptune producers' gear guide"
    url: https://www.musicradar.com/tuition/tech/the-ultimate-chiptune-producers-gear-guide-252821
    note: "Gear guide placing LSDj and Nanoloop at the centre of Game Boy chiptune."
  - outlet: "CDM"
    title: "Windows 93 OS in Your Browser Comes with LSDJ, Pd, Nanoloop Music Apps"
    url: https://cdm.link/2014/10/windows-93-os-browser-comes-lsdj-pd-nanoloop-music-apps
    date: "2014-10"
    note: "A browser art project that bundled LSDj in an emulator."
community:
  places:
    - type: Facebook group
      status: official
      url: https://www.facebook.com/groups/LittleSoundDJ/
      note: "linked from littlesounddj.com"
    - type: Wiki
      status: official
      url: https://littlesounddj.fandom.com/wiki/Little_Sound_Dj
      note: "LSDj Wiki and wishlist, linked from littlesounddj.com"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: Facebook page
      url: https://www.facebook.com/Little-Sound-Dj-LSDj-31401464208/
  sentiment: "Chiptune musicians and press treat it as one of the two classic Game Boy music tools (with Nanoloop); the learning curve of its button-driven screens is the common hurdle, which many video tutorials address."
used_by:
  - who: "Chipzel (chiptune musician and game composer)"
    what: "Makes music on Game Boy with LSDj, shown in her own tutorial video"
    source_url: https://www.youtube.com/watch?v=h3A97N0sfks
used_by_note: "MusicRadar repeats rumours of use by Björk, Aphex Twin and Kraftwerk; unsourced, so not listed. The developer's 'used by Grammy winners' line names no one."
---

## Summary
A music tracker that runs on the Nintendo Game Boy. You write songs on the handheld's buttons across song, chain and phrase screens, using the Game Boy's four sound channels plus samples, a wave synth and speech. It runs on original hardware from a flash cartridge or in a Game Boy emulator, and is for chiptune musicians and anyone who wants Game Boy sound from the source.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Platforms: the platform list has no "Game Boy"; Windows, macOS and Linux stand for emulators (BGB through Wine on Mac/Linux, SameBoy). Original hardware and handheld emulators are in platforms_note.
- First release "around 2000": MusicRadar (Nov 2024) quotes Kotlinski about the 25th anniversary "next year"; exact date not found.
- Chipzel: the video is on her own channel; Synthtopia (search result) also says she started out on LSDj.
- Synthtopia and CDM pages couldn't be opened; notes from search results.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 11, thin shelves), requested by Gad; filed under Trackers: the developer calls it "a Game Boy music sequencer" and it uses a tracker layout (song, chain, phrase).
- 2026-12-09 differentiators re-checked against new shelf peer `deflemask` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `dn-famitracker` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (1oogames-lovely-composer, wavetracker, pata-tracker, famistudio, plynth, oxide-tracker); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) poketrack (Steam round): still hold, `vs` updated (Claude).
