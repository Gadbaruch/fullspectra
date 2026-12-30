---
schema_version: 14
name: "Liquidsoap"
slug: liquidsoap
developer: Savonet team
developer_note: "Open-source project (savonet on GitHub), developed since 2004; core developers include Samuel Mimram, Romain Beauxis and David Baelde"
category: code/audio-languages
platforms: [Linux, macOS, Windows]
platforms_note: "Installed with opam, Docker images or native packages for Debian, Ubuntu, Fedora and Alpine (Linux); other platforms build from source or use Docker · runs as a server-side script, no GUI · browser playground at liquidsoap.info/try"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-2.0)"
licence: "GPL-2.0"
difficulty: expert
difficulty_reason: "A typed functional scripting language run from the command line on a server; a basic radio takes a few lines, but real setups need programming and streaming know-how."
first_release: "2005"
first_release_confidence: low
last_update: "2026"
last_update_note: "liquidsoap.info lists 2.4.6 as the current stable release (Dec 2026); the CHANGELOG dates 2.4.5 to 15 Jun 2026 and lists 2.5.0 as unreleased"
added: 2026-12-10
differentiators:
  - text: "Built for running audio and video streams rather than synthesis: scripts output to Icecast, Shoutcast, RTMP, SRT and HLS."
  - text: "FFmpeg's encoders, decoders and filters are callable from the language, so a script can transcode or pass video through as well as audio."
  - text: "The playout engine inside the AzuraCast and LibreTime radio-automation systems."
peers_checked: 2026-12-30
keywords:
  - k: live
    why: "Made for 24/7 streams and live shows: it switches to a live DJ input automatically when someone connects."
  - k: high-level
    why: "Whole radio stations (playlists, jingles, crossfades, fallbacks) are described with ready-made operators in a few lines."
  - k: audiovisual
    why: "Handles video streams as well as audio, e.g. from OBS over RTMP to YouTube Live."
  - k: automatic
    why: "Once running it schedules tracks, rotates jingles and falls back to playlists without anyone at the controls."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://www.liquidsoap.info/
stores: []
links:
  - label: "Developer"
    url: https://www.liquidsoap.info/
  - label: "Quick start"
    url: https://www.liquidsoap.info/doc-2.4.6/quick_start
  - label: "The Liquidsoap book"
    url: https://www.liquidsoap.info/doc-2.4.6/book
  - label: "Playground (in the browser)"
    url: https://www.liquidsoap.info/try
  - label: "Liquidshop workshops"
    url: https://www.liquidsoap.info/liquidshop/
  - label: "Source code (GitHub)"
    url: https://github.com/savonet/liquidsoap
  - label: "Paper: Liquidsoap, a high-level programming language for multimedia streaming (arXiv)"
    url: https://arxiv.org/abs/1104.2681
images:
  - src: /images/tools/liquidsoap/logo.webp
    alt: "Liquidsoap logo"
    source: "Image: Liquidsoap"
    permission: "official site, https://www.liquidsoap.info/assets/img/logo.svg (site logo, converted to WebP), downloaded 2026-12-10"
demos:
  - title: "Liquidshop / Youenn Piolet / Streaming at Radio France"
    youtube_id: "UnHfgDmi9_w"
    source: "Samuel Mimram (YouTube)"
    official: true
  - title: "Liquidshop3 / Youenn Piolet / Building an open source production ready stack for radio broadcasting"
    youtube_id: "Lyj4YLj2evY"
    source: "Samuel Mimram (YouTube)"
    official: true
  - title: "Liquidshop / Gilles Pietri / Actual radio work with Liquidsoap (2/2)"
    youtube_id: "B8l8uqBS6-c"
    source: "Samuel Mimram (YouTube)"
    official: true
  - title: "How to setup Icecast on Linux and make a Web Radio (Part 3) - LiquidSoap"
    youtube_id: "wZM-_mEXl3k"
    source: "Just Some Tech (YouTube)"
    official: false
  - title: "Делаем радио на liquidsoap! Урок 1 - установка скелета."
    youtube_id: "ecowhwn2ykI"
    source: "Егор Корнышов (YouTube)"
    official: false
mentions:
  - outlet: arXiv
    title: "Liquidsoap: a High-Level Programming Language for Multimedia Streaming"
    url: https://arxiv.org/abs/1104.2681
    date: "2011-04"
    note: "Paper by the developers describing the language's design; says it has been developed since 2004."
  - outlet: Icecast mailing list
    title: "[ANN] Liquidsoap 0.3.0"
    url: https://lists.xiph.org/pipermail/icecast/2006-September/010667.html
    date: "2006-09"
    note: "Release announcement of an early version."
community:
  places:
    - type: Discord
      status: official
      url: https://chat.liquidsoap.info
      note: "Linked from liquidsoap.info and the README (10 Dec 2026)"
    - type: GitHub Discussions
      status: official
      url: https://github.com/savonet/liquidsoap/discussions
    - type: GitHub Issues
      status: official
      url: https://github.com/savonet/liquidsoap/issues
  channels:
    - label: Blog
      url: https://www.liquidsoap.info/blog/
used_by:
  - who: "Radio France"
    what: "Publishes the Liquidsoap scripts it uses in production to produce HLS and Icecast streams for its 77 radio stations."
    source_url: https://github.com/radiofrance/rf-liquidsoap
used_by_note: "A broadcaster rather than a producer or engineer, so industry_use stays \"none found\"; Radio France's own repository is the source. The developer site also names AzuraCast, LibreTime, Live365 and Centova Cast."
---

## Summary
A scripting language for building audio and video streams: internet radio, live shows, restreaming to YouTube and transcoding. You describe a station in a few lines (playlists, jingles, crossfades, a live input with a fallback) and Liquidsoap runs it as a server process, sending the result to Icecast, RTMP, SRT or HLS. It's a language for streams, not for sound synthesis. It's for radio stations, streamers and developers who run 24/7 broadcasts.
