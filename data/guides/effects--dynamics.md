---
path: effects/dynamics
title: Dynamics
summary: >-
  Dynamics tools control how loud and quiet a sound gets over time: compressors even it out, limiters stop peaks, gates cut the quiet parts and transient shapers change the punch.
read_min: 8
demos:
  - id: compressor
    caption: >-
      Lower the threshold until the meter shows a few decibels of gain reduction, then raise the ratio. Listen to the loud hits come down and the drums feel tighter. Try a slow attack to let the hits punch through, and a fast one to flatten them.
  - id: loudness
    caption: >-
      Push the limiter until the loop gets louder, then use the loudness-matched A/B. At equal volume, listen for what was lost: the snap of the drums and the sense of space.
key_terms:
  - term: Dynamic range
    plain: The difference between the loudest and quietest moments of a sound.
  - term: Threshold
    plain: The level above which a compressor starts working. Anything quieter passes through unchanged.
  - term: Ratio
    plain: How strongly it turns things down. At 4:1, a sound 4 dB over the threshold comes out only 1 dB over.
  - term: Attack / release
    plain: How fast the compressor reacts once the sound crosses the threshold, and how fast it lets go afterwards.
  - term: Gain reduction (GR)
    plain: How much the compressor is turning the sound down right now, shown on a meter in decibels (dB).
  - term: Make-up gain
    plain: Volume added back after compression, so the evened-out sound is as loud as before.
  - term: Sidechain
    plain: Letting one sound control the compressor on another, for example the kick drum ducking the bass.
benefits:
  - title: Evens out a performance
    text: A singer who moves near and far from the mic stays steady, so every word can be heard.
  - title: Adds punch
    text: With a slower attack, the start of each drum hit slips through before the compressor clamps down, so hits feel sharper.
  - title: Makes room in a mix
    text: Sidechain ducking lets the bass step aside for the kick, or music dip under a voice.
  - title: Controls the loudest peaks
    text: A limiter stops sudden peaks from clipping, so a track can be louder overall without distorting.
famous:
  - artist: French house
    song: The pump
    year: 1990s to now
    what: >-
      In French house the kick drum leads. A compressor set to extreme settings pushes the rest of the track down every time the kick hits, so the music breathes in and out with the beat. Ableton notes that Daft Punk's albums Homework and Discovery got their pump from a cheap Alesis 3630 compressor, and that the style led to pop hits like Eric Prydz's "Call On Me".
    source: https://www.ableton.com/en/blog/sidechain-compression-part-1/
    search: daft punk homework sidechain pumping
  - artist: Electronic dance music
    song: Sidechain on the bass
    year: 2000s to now
    what: >-
      In dance music the bassline is often sidechained to the kick drum. Each kick briefly lowers the bass, so the two don't clash and the track gets a pulsing, rhythmic feel. Listen for bass and pads that swell back up between kicks.
    source: https://en.wikipedia.org/wiki/Dynamic_range_compression
    search: edm sidechain pumping bass example
  - artist: The Beatles
    song: Tomorrow Never Knows
    year: 1966
    what: >-
      Ringo Starr's heavily compressed drums: listen to how dense and thick the repeating drum pattern sounds from the first bar.
    source: https://en.wikipedia.org/wiki/Tomorrow_Never_Knows
  - artist: Peter Gabriel
    song: Intruder
    year: 1980
    what: >-
      Phil Collins's drums through a very aggressive room-mic compressor, then a noise gate that slams shut after each hit. Hear the huge, then suddenly silent, drums in the intro.
    source: https://www.musicradar.com/features/how-genesis-peter-gabriel-and-phil-collins-stumbled-upon-the-80s-gated-reverb-drum-sound
  - artist: Eric Prydz
    song: Call on Me
    year: 2004
    what: >-
      The track that popularised sidechain "pumping": the music ducks on every kick and swells back up in between, so the whole song breathes in time.
    source: https://en.wikipedia.org/wiki/Pumping_(audio)
  - artist: Metallica
    song: Death Magnetic (album)
    year: 2008
    what: >-
      A well-known case of the "loudness war": the album was criticised for heavy compression and limiting that caused audible distortion.
    source: https://en.wikipedia.org/wiki/Death_Magnetic
genres:
  - name: House and EDM
    how: Sidechain compression keyed from the kick makes pads and basses pump in time.
  - name: Rock
    how: Heavy compression on drums and room mics for weight and sustain.
  - name: Pop and hip-hop vocals
    how: Several compressors in a row keep every word up front and steady.
  - name: Broadcast and podcasts
    how: Compressors and limiters keep speech at an even level for listeners.
  - name: Mastering (all genres)
    how: Gentle bus compression and a final limiter set the overall loudness.
try_this:
  - Put your DAW's compressor on a drum loop or a vocal. Start with ratio 4:1, attack around 10 ms, release around 100 ms.
  - Lower the threshold until the gain-reduction meter moves by about 3–6 dB on the loudest parts.
  - Raise make-up gain until bypassing the compressor doesn't change the volume. Now compare honestly.
  - Change the attack from very fast to slow and listen to the start of each hit get softer, then punchier.
  - For sidechain ducking, put a compressor on a pad or bass and set its sidechain input to the kick drum.
choosing:
  - "Know which job you need first: compressor (even out), limiter (catch peaks), gate or expander (cut quiet parts), transient shaper (change attack and sustain)."
  - A clear gain-reduction meter and a sidechain input are the two features you'll use most.
  - Many compressors model a classic design (tube, optical, FET, VCA), each reacting differently; clean digital ones are the easiest to learn on.
  - A mix (dry/wet) knob makes parallel compression a one-plugin job.
  - Multiband compressors work on lows, mids and highs separately; powerful, but easy to overdo as a beginner.
further:
  - label: Dynamic range compression — Wikipedia
    url: https://en.wikipedia.org/wiki/Dynamic_range_compression
    kind: article
    note: All the controls explained, plus sidechaining, limiting and the loudness war.
  - label: Compression made easy — Sound on Sound
    url: https://www.soundonsound.com/techniques/compression-made-easy
    kind: article
    note: A step-by-step beginner's explanation of how compressors behave.
  - label: Introduction to compression — FabFilter Learn
    url: https://www.fabfilter.com/learn/compression/introduction-to-compression
    kind: course
    note: A free illustrated lesson on threshold, ratio, attack and release.
  - label: "Sidechain compression, part 1: concepts and history — Ableton"
    url: https://www.ableton.com/en/blog/sidechain-compression-part-1/
    kind: article
    note: Where ducking came from and how the pumping dance-music sound works.
  - label: Noise gate — Wikipedia
    url: https://en.wikipedia.org/wiki/Noise_gate
    kind: article
    note: How gates cut quiet sounds, and their part in the gated drum sound.
  - label: Loudness war — Wikipedia
    url: https://en.wikipedia.org/wiki/Loudness_war
    kind: article
    note: Why records got louder and what was lost along the way.
  - label: Dan Worrall on YouTube
    url: https://www.youtube.com/@DanWorrall
    kind: video
    note: Calm, detailed videos on compression, limiting and other mixing basics.
---

## What it is

Imagine listening to someone talk on a train. When they whisper you lean in; when they shout you lean back. Dynamics tools do that leaning for you, automatically. They watch how loud a sound is and turn it up or down, many times a second.

This category covers several related tools:

- **Compressors** turn down the loud parts, so the sound is more even.
- **Limiters** are extreme compressors that stop anything going above a set level.
- **Gates and expanders** turn down the quiet parts, for example the hiss or spill between drum hits.
- **Transient shapers** make the start of each sound (the transient) sharper or softer, and the sustain longer or shorter.

## How a compressor works

A compressor has a **threshold**. Below it, nothing happens. When the sound goes above it, the compressor turns it down by the **ratio**. At 4:1, every 4 dB that goes over the threshold comes out as just 1 dB over. Then you add **make-up gain** to bring the whole thing back up.

<figure class="g-fig">
<svg viewBox="0 0 640 300" role="img" aria-label="Diagram: left, a compressor's input-to-output graph. Below the threshold the line rises one to one; above the threshold it bends and rises only a quarter as fast, which is a 4 to 1 ratio. Right, eight drum hits of uneven loudness before compression, and the same hits after: the loud ones are pulled down and everything is lifted, so the levels are more even.">
<line class="dim" x1="60" y1="270" x2="300" y2="270" stroke-width="1.5"/>
<line class="dim" x1="60" y1="270" x2="60" y2="30" stroke-width="1.5"/>
<line class="dim" x1="200" y1="130" x2="290" y2="40" stroke-width="1.5" stroke-dasharray="5 5"/>
<line class="dim" x1="200" y1="130" x2="200" y2="270" stroke-width="1.5" stroke-dasharray="5 5"/>
<polyline class="acc" fill="none" stroke-width="2.5" points="60,270 200,130 300,105"/>
<text class="dim" x="60" y="20" font-size="12" text-anchor="start">output ↑</text>
<text class="dim" x="300" y="289" font-size="12" text-anchor="end">input →</text>
<text class="dim" x="200" y="289" font-size="12" text-anchor="middle">threshold</text>
<text class="dim" x="130" y="160" font-size="13" text-anchor="end">1:1</text>
<text class="acc" x="300" y="145" font-size="13" text-anchor="end">4:1 above it</text>
<text class="dim" x="245" y="52" font-size="12" text-anchor="end">no compressor</text>
<text class="ink" x="355" y="40" font-size="13" text-anchor="start">before</text>
<text class="ink" x="355" y="175" font-size="13" text-anchor="start">after (4:1, plus make-up gain)</text>
<rect class="dim" x="360" y="60" width="14" height="60"/>
<rect class="acc" x="360" y="195.0" width="14" height="55.0"/>
<rect class="dim" x="390" y="100" width="14" height="20"/>
<rect class="acc" x="390" y="220.0" width="14" height="30.0"/>
<rect class="dim" x="420" y="65" width="14" height="55"/>
<rect class="acc" x="420" y="196.2" width="14" height="53.8"/>
<rect class="dim" x="450" y="95" width="14" height="25"/>
<rect class="acc" x="450" y="215.0" width="14" height="35.0"/>
<rect class="dim" x="480" y="50" width="14" height="70"/>
<rect class="acc" x="480" y="192.5" width="14" height="57.5"/>
<rect class="dim" x="510" y="102" width="14" height="18"/>
<rect class="acc" x="510" y="222.0" width="14" height="28.0"/>
<rect class="dim" x="540" y="70" width="14" height="50"/>
<rect class="acc" x="540" y="197.5" width="14" height="52.5"/>
<rect class="dim" x="570" y="98" width="14" height="22"/>
<rect class="acc" x="570" y="218.0" width="14" height="32.0"/>
<line class="ink" x1="352" y1="80" x2="600" y2="80" stroke-width="1.5" stroke-dasharray="5 5"/>
<text class="dim" x="620" y="72" font-size="12" text-anchor="end">threshold</text>
<line class="dim" x1="352" y1="120" x2="600" y2="120" stroke-width="1"/>
<line class="dim" x1="352" y1="250" x2="600" y2="250" stroke-width="1"/>
</svg>
<figcaption>Left: below the threshold the level passes unchanged; above it, a 4:1 compressor lets it rise only a quarter as fast. Right: uneven drum hits before, and more even hits after compression and make-up gain.</figcaption>
</figure>

**Attack** sets how quickly it clamps down once the threshold is crossed. **Release** sets how quickly it lets go. These two shape the feel more than anything else. A slow attack lets the first crack of a snare through, so it sounds punchier. A fast attack flattens it. A release that is too short can make the sound flutter; too long, and the compressor never lets go.

A **sidechain** lets a different sound control the compressor. Feed the kick drum into a compressor on the bass, and the bass ducks out of the way on every kick. Push it hard and the whole track "pumps" in time, a sound that became a signature of dance music.

## The main kinds

Classic hardware compressors each reacted differently, and plugins often model them:

- **Optical**: smooth and slow, popular on vocals and bass.
- **FET**: very fast and aggressive, popular on drums and rock vocals.
- **VCA**: clean and precise, common on drum and mix buses.
- **Tube (variable-mu)**: gentle and thick, often on whole mixes.
- **Digital and multiband**: transparent, flexible and able to work on separate frequency bands.

## A short history

Compressors and limiters were first built for radio and film, to stop loud sounds overloading transmitters and recordings. Studios adopted them in the 1950s and 60s, and some designs from that era are still in daily use as hardware and as software copies. Engineers then began using compression as a sound, not just protection: the Beatles' 1966 recordings feature very compressed drums. Eventide's Omnipressor (1974) was an early effects unit with sidechain features. Solid State Logic (SSL) consoles put a compressor and gate on every channel, and while recording Peter Gabriel's third album (1980) engineer Hugh Padgham combined an SSL desk's talkback compressor and a channel gate to create the gated drum sound. From the 1990s, digital limiters made it possible to make records ever louder, a trend known as the loudness war.

## Common mistakes

- **Compressing because you can.** If a sound is already even, a compressor may only dull it. Listen first.
- **Fooled by loudness.** Without matched make-up gain, the compressed version sounds better simply because it's louder.
- **Too much gain reduction.** Constant heavy squashing removes life and punch. A few dB is often enough.
- **Attack too fast on drums.** The hits lose their snap. Slow it down until the crack comes back.
- **Limiting for loudness alone.** Louder isn't better on most streaming services, which turn loud tracks down to a common level anyway.
