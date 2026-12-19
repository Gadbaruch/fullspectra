---
title: "Loud without breaking it: limiting, clipping and metering"
status: approved
group: fix
premise: "For getting a master up to level while keeping the punch, the low end and the peaks under control."
how_picked: "Meters first, so you know where you stand; then clipping and saturation that add level before the limiter; then limiters, including multiband and mid/side ones that treat parts of the mix separately."
updated: 2026-12-19
sections:
  - heading: Measure first
    picks:
      - tool: waves-wlm-plus
        why: "A loudness meter with presets for music, broadcast, games and trailers, plus true-peak limiting and correction tools."
      - tool: adptr-metric-ab
        why: "Loudness-matches reference tracks to your master, so you compare the sound rather than the volume, with LUFS, spectrum and stereo image side by side."
      - tool: nugen-audio-mastercheck-2
        why: "Shows how far a streaming service would turn your master down, matches that level, and lets you hear what its codec does before you upload."
  - heading: Before the limiter
    picks:
      - tool: brainworx-bx-clipper
        why: "Cuts peaks above a ceiling instead of compressing, so a track plays louder at the same peak level without pumping. Made to sit before or after a limiter."
      - tool: arturia-bus-peak
        why: "A limiter, a flexible clipper and a tone control in one plugin, with precision loudness metering. For the master or busses."
      - tool: black-box-hg-2
        why: "Four tube stages add saturation and density, so tracks sound fuller and louder at the same peak level. On the master bus of the KPop Demon Hunters soundtrack, per Sound On Sound."
      - tool: migamo-clipper
        why: "Blends three clip curves (converter-style, soft and 'inflate') to a true-peak ceiling, and can split into three bands so the kick's clipping doesn't pull down the hats."
  - heading: The limiter
    picks:
      - tool: fabfilter-pro-l
        why: "Eight limiting algorithms, up to 32x oversampling and full loudness metering. Unity-gain monitoring lets you hear the limiting without the jump in level."
      - tool: naturl-audio-al-1
        why: "Limits without look-ahead or a clipper, so peaks keep their shape; a separate true-peak stage catches the overs and an optimizer lifts quiet parts."
      - tool: waves-l4-ultramaximizer
        why: "Adaptive clipping and release aim to keep low end, punch and dynamics as it gets louder, with true-peak limiting and LUFS metering built in."
      - tool: brainworx-bx-limiter-true-peak
        why: "Built around true-peak limiting, so inter-sample peaks stay under the ceiling after conversion. Loudness, correlation and mid/side monitoring included."
      - tool: mastering-the-mix-limiter
        why: "Pick a destination such as Spotify or Club, click Analyze on the loudest section, and it suggests gain, attack, link and ceiling while meters show loudness and true peak."
  - heading: Limiting in parts
    picks:
      - tool: brainworx-bx-xl
        why: "A mid/side limiter that splits the mid into low and high bands, so the low end, the top of the centre and the sides are limited separately."
      - tool: waves-l3-multimaximizer
        why: "A five-band peak limiter with linear-phase crossovers that balances the bands automatically as it limits."
---
