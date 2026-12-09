---
schema_version: 13
name: "Ripchord"
slug: trackbout-ripchord
developer: Trackbout
developer_note: "Small developer behind Ripchord; says it doesn't sell expansion packs or take a cut of third-party ones"
category: utilities/midi-tools
platforms: [macOS, Windows]
platforms_note: "Mac: VST3 and AU · Windows: VST3 · Apple Silicon native since 2.6.0 · your DAW must support VST3 MIDI fully (no VST2 version)"
formats: [VST3, AU]
price_usd: 0
price_model: open-source
price_note: "Free (\"it will always be free\"); source code GPL v3 on GitHub; free community presets, and third parties are free to sell expansion packs"
licence: "GPL-3.0"
difficulty: beginner
difficulty_reason: "Load a preset and play single keys to get full chords; building your own presets takes a few minutes in edit mode."
first_release: "2019-07"
first_release_confidence: high
last_update: "2022-05"
last_update_note: "2.7.0 (May 2022, per search results): import of MPC chord progression files; 2.7.0 is still the download offered on trackbout.com"
added: 2026-12-08
keywords:
  - k: high-level
    why: "One key plays a whole chord from a preset, so you write progressions without voicing chords."
  - k: real-time
    why: "Works live from a MIDI keyboard, with strum, humanise and latch transpose while you play."
  - k: lightweight
    why: "A small free MIDI plugin with low CPU use, according to KVR user reviews."
differentiators:
  - text: "Imports any MIDI file, or an MPC chord progression file, and turns the chords it finds into a playable preset."
    vs: &peers [audiomodern-riffer, feelyoursound-chordpotion, fugue-machine-rubato, landr-composer, mixed-in-key-captain-plugins, omg-instruments-bluearp, scaler-music-scaler-3, stochas, w-a-production-instachord-2, xfer-cthulhu, dystopian-waves-krusis, pitch-innovations-fluid-chords-2, almamplayer, skynr-midi, hand-link, auxdemux-kollatz, melodizer, midinous, pocketdial, zaneh-piano-trainer, armonymaker, imitone, tram-sequencer, signls, tranczmeq-melody-explorer, oz-chord-player, mpe-keys, koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music]
  - text: "Presets are key-to-chord maps you can edit, tag and share, with free community presets and third-party expansion packs to load."
    vs: *peers
  - text: "Free and open source (GPL v3); a built-in recorder captures what you play as MIDI to drag into your DAW."
    vs: *peers
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://trackbout.com/
stores: []
links:
  - label: "Developer (download and manual)"
    url: https://trackbout.com/
  - label: "Source code"
    url: https://github.com/trackbout/ripchord
images:
  - src: /images/tools/trackbout-ripchord/ui-1.webp
    alt: "Ripchord in play mode: an output keyboard above an input keyboard, with strum, humanise and transpose controls (numbered manual callouts)"
    source: "Image: Trackbout"
    permission: "official site, https://trackbout.com/ (manual image manual-play.jpg), downloaded 2026-12-08"
  - src: /images/tools/trackbout-ripchord/ui-2.webp
    alt: "Ripchord preset browser: tag buttons, favourites and a grid of major and minor key presets (numbered manual callouts)"
    source: "Image: Trackbout"
    permission: "official site, https://trackbout.com/ (manual image manual-browser.jpg), downloaded 2026-12-08"
demos:
  - title: "Ripchord Overview and DAW Setups"
    youtube_id: "7e3TJkv6qMA"
    source: "trackbout (YouTube)"
    official: true
  - title: "Use This FREE Chord Generator Plugin to Make ANY Genre of Music!"
    youtube_id: "hyUVB1NRzSc"
    source: "Astral Music & Tutorials (YouTube)"
    official: false
  - title: "How to Use Ripchord in FL Studio (Free Chord Plugin)"
    youtube_id: "m0_NvnO86I8"
    source: "prod864Sweezy (YouTube)"
    official: false
  - title: "STOP Spending Money!! Ripchord's Best Kept SECRET"
    youtube_id: "ZtNJM96CBeg"
    source: "The Loop Source (YouTube)"
    official: false
  - title: "Making A Beat With RIPCHORD in Cakewalk by Bandlab (Free Presets)"
    youtube_id: "qUkTiPhxyHM"
    source: "Bongonzo (YouTube)"
    official: false
  - title: "Free R&B Chord Progressions For Ripchord #Shorts"
    youtube_id: "pdN-2nSJZG0"
    source: "Musician Paradise (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: MusicRadar
    title: "Remix the chord progressions behind your favourite songs for free with Ripchord"
    url: https://www.musicradar.com/news/trackbouts-ripchord-lets-you-remix-the-chord-progressions-behind-your-favourite-songs-for-free
    note: "News on the MIDI-file import that builds presets from existing songs."
  - outlet: "KVR Audio"
    title: "Trackbout releases free Ripchord for creating and remixing MIDI chord progressions"
    url: https://www.kvraudio.com/news/trackbout-releases-free-ripchord-for-creating-and-remixing-midi-chord-progressions-45844
    date: "2019-07"
    note: "Launch news."
  - outlet: rekkerd.org
    title: "Trackbout updates Ripchord free MIDI plugin to v2.0"
    url: https://rekkerd.org/trackbout-updates-ripchord-free-midi-plugin-to-v2-0/
    date: "2020-02"
    note: "Version 2 rewrite: strumming, transposition and multiple chords."
  - outlet: "KVR Audio"
    title: "Trackbout updates Ripchord to v2.6.0 with Preset Tagging and Apple Silicon support"
    url: https://www.kvraudio.com/news/trackbout-updates-ripchord-to-v2-6-0-with-preset-tagging-and-apple-silicon-support-54331
    note: "Adds tagging and Apple Silicon, and the code goes open source."
  - outlet: rekkerd.org
    title: "Ripchord chord plugin gets MIDI recorder and drag & drop in v2.4.0 update"
    url: https://rekkerd.org/ripchord-chord-plugin-gets-midi-recorder-and-drag-drop-in-v2-4-0-update/
    note: "Adds the MIDI recorder and drag-and-drop export."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
    - type: GitHub
      status: official
      url: https://github.com/trackbout/ripchord
      note: "Source code and issues (not opened; github.com refuses this session)"
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@trackbout
  sentiment: "A common free recommendation in beat-making tutorials; KVR users like the low CPU use and quick preset browsing, and ask for preset folders."
---

## Summary
A free MIDI plugin that turns single notes into chords. Each key on the input keyboard is mapped to a chord you choose, or Ripchord builds the mappings from a MIDI file, and you play progressions with strum, humanise and transpose controls, recording the result as MIDI. It's for producers and songwriters who want chord progressions without playing or voicing every chord.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- chord trigger / chord memory → suggest: high-level
- strum → suggest: real-time

## Missing / to check
- trackbout.com/ripchord now redirects (by script) to trackbout.com, which holds the download, manual and 2.7.0 file; used the home page as url.
- last_update: 2.7.0 date (May 2022) from search-result text; no later version found.
- "Low CPU" comes from KVR user reviews (search result), not a measurement.
- Images: manual screenshots with numbered callouts; no clean screenshots on the site.
- Famous use: none found. Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 7, thin shelves); filed under MIDI tools: "a free MIDI plugin for creating and remixing chord progressions" (trackbout.com)
- 2026-12-08 differentiators re-checked against new shelf peers (scaler-music-scaler-3) after merging main; still hold (Claude).
- 2026-12-08 differentiators re-checked against new shelf peer `w-a-production-instachord-2` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (dystopian-waves-krusis) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `landr-composer` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (pitch-innovations-fluid-chords-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (almamplayer, skynr-midi, hand-link, auxdemux-kollatz, melodizer, midinous, pocketdial, zaneh-piano-trainer, armonymaker, imitone, tram-sequencer, signls); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) mpe-keys, oz-chord-player, tranczmeq-melody-explorer (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) koding-nights-mugen, wholetone-games-i-cant-believe-its-not-music (Steam round): still hold, `vs` updated (Claude).
