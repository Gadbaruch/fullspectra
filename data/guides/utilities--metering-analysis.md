---
path: utilities/metering-analysis
title: Metering & analysis
summary: >-
  Meters show what your ears can miss: how loud a track really is, which frequencies fill it, and whether
  the left and right sides work together.
read_min: 7
demos:
  - id: analyzer
    caption: >-
      Press play and switch between kick, bass, voice, hats and the full mix. Watch where each sound sits
      on the spectrum: the kick and bass on the left, the hats far to the right.
  - id: loudness
    caption: >-
      Push the limiter harder and the loop gets louder, then use the loudness-matched A/B. At equal volume
      you can hear what the extra loudness cost: flatter drums and less punch.
key_terms:
  - term: dBFS
    plain: >-
      Decibels below "full scale", the loudest a digital file can go. 0 dBFS is the ceiling; everything
      else is a negative number.
  - term: Peak
    plain: The single highest point of the waveform. Peaks above 0 dBFS get cut off (clipped) and distort.
  - term: LUFS
    plain: >-
      Loudness Units relative to Full Scale: a measure of how loud music feels to people, averaged over
      time. Streaming services use it to even out volume.
  - term: True peak
    plain: >-
      An estimate of the peaks that appear after the file is converted back to sound, which can be a little
      higher than the sample peaks you see.
  - term: Spectrum analyser
    plain: A graph of how much energy there is at each frequency, from deep bass on the left to air on the right.
  - term: Correlation (phase) meter
    plain: >-
      Shows whether left and right channels agree. Near +1 is safe; heading towards −1 means parts may vanish
      when the track is played in mono.
benefits:
  - title: Checks what tired ears miss
    text: >-
      After an hour of listening, your ears adapt. A meter doesn't: it tells you if the low end has quietly
      grown or a vocal has crept up.
  - title: Makes rooms and headphones less of a problem
    text: >-
      Most home rooms boom in the bass. A spectrum view and a reference track help you see what your speakers
      may be hiding.
  - title: Prepares music for where it will be played
    text: >-
      Streaming services, radio and film each have loudness targets. A loudness meter tells you how your
      track will be turned up or down.
  - title: Catches technical faults
    text: Clipping, a stray mono-incompatible stereo effect or a DC offset show up on a meter before a listener hears them.
famous:
  - artist: Oasis
    song: (What's the Story) Morning Glory?
    year: 1995
    what: >-
      Often cited as an early landmark of the "loudness war": many tracks average around −8 dBFS RMS, which
      was very loud for 1995. Listen to how the whole band sits at one level, with little rise and fall.
    source: https://en.wikipedia.org/wiki/Loudness_war
  - artist: The Stooges
    song: Raw Power (1997 remix and remaster)
    year: 1997
    what: >-
      The 1997 reissue is regularly named as one of the loudest rock masters ever released. Compare it with
      an earlier pressing and notice how the newer one is louder but flatter.
    source: https://en.wikipedia.org/wiki/Loudness_war
  - artist: Red Hot Chili Peppers
    song: Californication
    year: 1999
    what: >-
      An often-quoted example of audible digital clipping on a major album: the drums and guitars crackle
      on loud passages, and even casual listeners complained.
    source: https://en.wikipedia.org/wiki/Loudness_war
  - artist: Rush
    song: Vapor Trails
    year: 2002
    what: >-
      The original album was heavily criticised for its loudness and distortion; the band released a
      remixed and remastered version in 2013. Comparing the two is a lesson in what a meter would have flagged.
    source: https://en.wikipedia.org/wiki/Loudness_war
genres:
  - name: Broadcast and podcasts
    how: Programmes must hit a loudness target (for example EBU R 128 in Europe), so a LUFS meter is part of every delivery.
  - name: Electronic and club music
    how: Producers watch the low end on a spectrum analyser, because kick and bass carry most of the energy and are hard to judge on small speakers.
  - name: Film and game audio
    how: Dialogue, music and effects are balanced to strict loudness and true-peak limits for cinemas, TV and consoles.
  - name: Mastering
    how: Mastering engineers keep loudness, true-peak and correlation meters on screen for every decision.
try_this:
  - Put a free loudness meter on your DAW's master (main output) channel.
  - Play a finished commercial song you know well and note its integrated loudness (in LUFS) and its peak.
  - Play your own track through the same meter and compare. Don't chase the number; just notice the gap.
  - Add a spectrum analyser after the meter and solo your kick, then your bass. See where each one lives.
  - Switch your monitoring to mono for a moment and watch the correlation meter. If anything disappears, find out which track it is.
choosing:
  - Look for a meter that shows integrated, short-term and momentary LUFS plus true peak; those are the numbers delivery specs ask for.
  - A spectrum analyser should let you change its speed (how fast the curve moves) and smoothing, so it's readable instead of jittery.
  - If you mix for stereo, a correlation meter or goniometer (a stereo "scope") is worth having on the master.
  - Some tools compare your track with a reference song side by side; useful if you're unsure how your mix balances.
  - Check that the readings follow a published standard (ITU-R BS.1770, EBU R 128), so numbers match what services measure.
further:
  - label: Loudness war — Wikipedia
    url: https://en.wikipedia.org/wiki/Loudness_war
    kind: article
    note: How records got louder from the 1990s on, with examples and the move to streaming normalisation.
  - label: LKFS / LUFS — Wikipedia
    url: https://en.wikipedia.org/wiki/LKFS
    kind: article
    note: What the loudness unit measures and the broadcast standards that use it.
  - label: EBU R 128 — European Broadcasting Union
    url: https://tech.ebu.ch/publications/r128
    kind: docs
    note: The European loudness recommendation for broadcast, with its target and true-peak limit.
  - label: Loudness normalization — Spotify for Artists
    url: https://support.spotify.com/us/artists/article/loudness-normalization/
    kind: docs
    note: How one streaming service turns tracks up or down, and what that means when you master.
  - label: VU meter — Wikipedia
    url: https://en.wikipedia.org/wiki/VU_meter
    kind: article
    note: The classic needle meter, why it moves slowly, and how it differs from a peak meter.
  - label: Production Advice (Ian Shepherd)
    url: https://productionadvice.co.uk
    kind: article
    note: A mastering engineer's long-running site on loudness, dynamics and how to measure them.
---

## What it is

Metering and analysis tools are measuring instruments for sound. A meter turns what you hear into numbers and pictures: how loud something is, how high its peaks go, which frequencies it contains and how wide it is in stereo. Think of it like the speedometer and fuel gauge in a car. You still drive by looking at the road, but the gauges tell you things you can't feel.

These tools don't change your audio. They sit on a channel or on the master output and simply report.

## The main kinds of meter

- **Peak meters** show the highest point of the signal, sample by sample. In digital audio nothing can go above 0 dBFS; if you push past it, the tops of the waveform are cut flat. That is called clipping and it sounds like crackle or harsh distortion.
- **Loudness meters (LUFS)** estimate how loud music *feels*. Two songs can have the same peak and sound very different in volume, because one is packed with sound and the other has space. LUFS readings come in three speeds: momentary (the last 0.4 seconds), short-term (3 seconds) and integrated (the whole song).
- **Spectrum analysers** draw a curve from low frequencies (bass, on the left) to high (cymbals and air, on the right). They help you spot a build-up of mud, a whistling resonance or missing top end.
- **Stereo and phase meters** show whether left and right channels work together. If they cancel each other out, parts of your mix can disappear when a phone or a club plays it in mono.
- **Other analysis**: tuners, key and tempo detectors, and sound-level meters for your room all live in this category too.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: two waveforms side by side. On the left, a dynamic master whose peaks sometimes reach the ceiling while most of the wave stays lower. On the right, a squashed master where almost every peak touches the ceiling.">
<text class="ink" font-size="14" x="165" y="28" text-anchor="middle">Dynamic master</text>
<text class="ink" font-size="14" x="475" y="28" text-anchor="middle">Squashed master</text>
<rect class="panel" x="20" y="40" width="290" height="170" rx="8" stroke-width="1.5"/>
<rect class="panel" x="330" y="40" width="290" height="170" rx="8" stroke-width="1.5"/>
<line class="acc" x1="30" y1="60" x2="300" y2="60" stroke-width="1.5" stroke-dasharray="5 4"/>
<line class="acc" x1="30" y1="190" x2="300" y2="190" stroke-width="1.5" stroke-dasharray="5 4"/>
<line class="acc" x1="340" y1="60" x2="610" y2="60" stroke-width="1.5" stroke-dasharray="5 4"/>
<line class="acc" x1="340" y1="190" x2="610" y2="190" stroke-width="1.5" stroke-dasharray="5 4"/>
<text class="acc" font-size="12" x="300" y="54" text-anchor="end">0 dBFS ceiling</text>
<path class="ink" fill="none" stroke-width="1.5" d="M40,125 L50,98 L60,150 L70,110 L80,140 L90,64 L100,186 L110,102 L120,146 L130,118 L140,132 L150,88 L160,162 L170,106 L180,146 L190,64 L200,186 L210,112 L220,138 L230,98 L240,152 L250,120 L260,130 L270,92 L280,158 L290,125"/>
<path class="ink" fill="none" stroke-width="1.5" d="M350,125 L358,62 L366,188 L374,64 L382,186 L390,62 L398,188 L406,66 L414,184 L422,62 L430,188 L438,64 L446,186 L454,62 L462,188 L470,66 L478,184 L486,62 L494,188 L502,64 L510,186 L518,62 L526,188 L534,64 L542,186 L550,62 L558,188 L566,66 L574,184 L582,62 L590,188 L600,125"/>
<text class="dim" font-size="13" x="165" y="236" text-anchor="middle">Peaks stand out from the average</text>
<text class="dim" font-size="13" x="475" y="236" text-anchor="middle">Average pushed up to the peaks</text>
</svg>
<figcaption>Both versions peak at the same ceiling, but the squashed one has a much higher average level, so a loudness meter reads it as louder.</figcaption>
</figure>

## Why loudness became a measurement

From the 1990s onwards, many records were mastered louder and louder, because a louder song seems more exciting for the first few seconds. This became known as the "loudness war". The cost was dynamics: the difference between quiet and loud moments shrank, and some albums ended up audibly clipped.

Broadcasters solved a similar problem first. In Europe, the EBU R 128 recommendation (2010) asked TV and radio to measure programmes in LUFS and play them at the same loudness, so adverts stopped jumping out. Streaming services later did something similar for music: most now measure each track and turn loud ones down. That means an over-squashed master doesn't win anything; it just gets turned down and sounds flatter than its neighbours.

## How to read a meter without being ruled by it

Meters answer questions; they don't make decisions. A good habit is to ask your ears first, then use the meter to confirm. If the bass feels heavy, the analyser can show you whether it really is. If a song feels quieter than a reference, the loudness meter tells you by how much.

Compare like with like. A spectrum curve for a full mix will always slope downwards to the right, because music naturally has more energy in the low end. That slope is normal, not a fault.

## Common mistakes

- **Mixing with your eyes.** Staring at the analyser and "fixing" every bump can make a mix sound thin and odd.
- **Chasing a number.** There is no single correct LUFS value for music; it depends on the genre and where it will be played.
- **Ignoring true peak.** A file that peaks just under 0 dBFS can still distort after conversion to MP3 or AAC. Leaving a little headroom (often around −1 dBTP) is common practice.
- **Forgetting mono.** Check the phase meter now and then; wide stereo tricks can cancel out on a phone speaker.
