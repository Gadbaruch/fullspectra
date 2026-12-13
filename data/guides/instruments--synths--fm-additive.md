---
path: instruments/synths/fm-additive
title: FM & additive synths
summary: >-
  FM synths make one wave wobble another very fast; additive synths stack pure sine waves. Both build tone by maths, giving bells, glassy keys, punchy basses and shimmering pads.
read_min: 8
demos:
  - id: fm
    caption: >-
      Start with the bell preset, then raise the index and hear the tone get brighter and harsher. Now change the ratio: whole numbers sound musical, odd values sound metallic.
  - id: additive
    caption: >-
      Drag the harmonic bars one at a time. Only the first bar gives a pure, flute-like tone; adding the upper bars makes it brighter and buzzier, like building a saw wave by hand.
key_terms:
  - term: Operator
    plain: In FM, one sine-wave oscillator with its own envelope. FM synths combine several operators.
  - term: Carrier and modulator
    plain: The carrier is the operator you hear. The modulator wobbles the carrier's pitch so fast that it changes the tone instead.
  - term: Ratio
    plain: How the modulator's pitch relates to the carrier's. Whole-number ratios sound harmonic; others sound bell-like or metallic.
  - term: Index (amount)
    plain: How strongly the modulator wobbles the carrier. More index means a brighter, richer tone.
  - term: Algorithm
    plain: The wiring diagram of the operators, showing which ones modulate which.
  - term: Partial / harmonic
    plain: One sine-wave ingredient of a sound. Harmonics are partials at whole-number multiples of the base pitch.
benefits:
  - title: Bells, glass and metal
    text: FM makes clear, ringing tones with complex overtones that are hard to get from a filter.
  - title: Punchy basses and keys
    text: Short, bright FM envelopes give tight basses and the electric-piano sound heard on countless 1980s records.
  - title: Tone that changes inside a note
    text: Because each operator or partial has its own envelope, a sound can start bright and mellow out on its own.
  - title: Precise control of overtones
    text: Additive lets you set the level of each harmonic directly, or rebuild a recorded sound from its parts.
famous:
  - artist: 1980s pop and power ballads
    song: The DX7 electric piano
    year: 1983 on
    what: >-
      The Yamaha DX7's "E Piano 1" preset uses FM to copy the bell-like sound of a Rhodes electric piano. In 1986 it was on 40% of US number-one singles, and on 60% of R&B number ones. Listen for it in ballads by Whitney Houston, Phil Collins, Luther Vandross and Chicago.
    source: https://en.wikipedia.org/wiki/Yamaha_DX7
    search: DX7 E Piano 1 80s ballads
  - artist: Sega Mega Drive / Genesis games
    song: The FM sound chip
    year: 1988 on
    what: >-
      The console made its music with a Yamaha FM chip, the YM2612. Composers such as Yuzo Koshiro wrote for it, and Streets of Rage 2 is a well-known example. Listen for the bright, slightly gritty tone; some games even built their sound around the chip's own distortion.
    source: https://en.wikipedia.org/wiki/Yamaha_YM2612
    search: Streets of Rage 2 soundtrack YM2612
  - artist: Dubstep and bass music
    song: The FM growl bass
    year: 2010s
    what: >-
      In 2011 Skrillex said his best "monster bass sounds" came from the FM synth FM8, not from the wavetable synth many fans assumed. He also used Operator, the FM synth in Ableton Live. Listen for snarling basses whose tone keeps changing as the modulation moves.
    source: https://www.musicradar.com/news/tech/interview-skrillex-on-ableton-live-plug-ins-production-and-more-510973
    search: dubstep FM growl bass Skrillex
  - artist: Michael Jackson
    song: Beat It
    year: 1983
    what: >-
      The seven-note intro is played on a Synclavier, a digital instrument built on FM and additive synthesis; it is taken note for note from the maker's demo record.
    source: https://en.wikipedia.org/wiki/Beat_It
  - artist: Brian Eno
    song: "Apollo: Atmospheres and Soundtracks"
    year: 1983
    what: >-
      Eno used the newly released Yamaha DX7 on this ambient album; listen for its soft, glassy sustained tones.
    source: https://en.wikipedia.org/wiki/Yamaha_DX7
  - artist: a-ha
    song: Take On Me
    year: 1985
    what: >-
      The bass uses the DX7's "Bass 1" factory sound, which you also hear on Kenny Loggins' "Danger Zone".
    source: https://en.wikipedia.org/wiki/Yamaha_DX7
  - artist: Berlin
    song: Take My Breath Away
    year: 1986
    what: >-
      The main riff uses the DX7's "Bass 2" factory sound: listen to the plucky, rubbery tone of the repeated line.
    source: https://en.wikipedia.org/wiki/Yamaha_DX7
  - artist: Angelo Badalamenti
    song: Twin Peaks Theme
    year: 1990
    what: >-
      The soft, bell-edged electric piano is the DX7's "E Piano 1" preset, one of the most recorded synth sounds of its era.
    source: https://en.wikipedia.org/wiki/Yamaha_DX7
genres:
  - name: 1980s pop and ballads
    how: FM electric pianos, bells and slap-style basses carried a huge share of the decade's records.
  - name: Video game music
    how: FM sound chips in home computers and consoles gave many classic games their bright, buzzy sound.
  - name: Ambient
    how: Glassy FM pads and slowly shifting additive textures.
  - name: Techno and bass music
    how: Metallic FM percussion, plucks and gritty, aggressive basses.
try_this:
  - Load a free FM synth and choose a simple two-operator setup (one modulator into one carrier).
  - Set the ratio to 1 and slowly raise the modulation index. The pure sine turns brighter, then buzzy.
  - Set the ratio to 3.5. The tone turns bell-like, because the overtones no longer line up with the pitch.
  - "Give the modulator a short envelope that decays quickly. Each note now starts bright and settles: a classic FM pluck or e-piano."
  - In an additive synth, start from one harmonic and add others one by one, listening to each change.
choosing:
  - FM synths with a clear picture of the algorithm (which operator feeds which) are much easier to learn.
  - Four operators are plenty to start; six or more give more complex sounds but take longer to program.
  - If you like the classic 1980s sounds, check whether the synth can load DX7-style patch files.
  - For additive, look for ways to edit many partials at once (drawing curves, morphing) instead of one by one.
  - Some additive synths can analyse a recording and rebuild it; useful if you want to transform real sounds.
further:
  - label: Frequency modulation synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Frequency_modulation_synthesis
    kind: article
    note: How FM works, with the history from Stanford to Yamaha's instruments.
  - label: Additive synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Additive_synthesis
    kind: article
    note: Building sounds from sine waves, from organ drawbars to computer resynthesis.
  - label: Yamaha DX7 — Wikipedia
    url: https://en.wikipedia.org/wiki/Yamaha_DX7
    kind: article
    note: The 1983 keyboard that brought FM to everyone, and the records its presets shaped.
  - label: An Introduction To Frequency Modulation — Sound On Sound
    url: https://www.soundonsound.com/techniques/introduction-frequency-modulation
    kind: article
    note: Gordon Reid explains carriers, modulators and sidebands step by step.
  - label: An Introduction To Additive Synthesis — Sound On Sound
    url: https://www.soundonsound.com/techniques/introduction-additive-synthesis
    kind: article
    note: How any wave can be rebuilt by mixing the right sine waves.
  - label: John Chowning — Wikipedia
    url: https://en.wikipedia.org/wiki/John_Chowning
    kind: article
    note: The composer and researcher who discovered FM synthesis at Stanford.
---

## What it is

Most synths start with a rich wave and cut parts away with a filter. FM and additive synths go the other way: they **build** the tone, precisely, out of simple sine waves. A sine wave is the purest possible tone, like a soft flute or a tuning fork. Combine sines in the right way and you can make almost anything.

- **FM** (frequency modulation) uses one sine wave to wobble the pitch of another.
- **Additive** stacks many sine waves at different pitches and levels, like mixing paints.

The results tend to sound clear, bright and precise: bells, glass, electric pianos, plucked basses, metallic hits and shimmering pads.

## How FM works

Think of vibrato: a singer's pitch moving slightly up and down a few times a second. Now speed that wobble up to hundreds or thousands of times a second. You no longer hear a wobble. Instead you hear a **new tone**, with extra overtones that weren't there before. That is FM.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram in two halves. Left, FM: a modulator box feeds down into a carrier box, which goes to the output. Right, additive: eight bars of decreasing height, the harmonics, which add up to one tone.">
<text class="acc" font-size="15" x="30" y="32">FM</text>
<rect class="panel" x="30" y="50" width="120" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="90" y="80" text-anchor="middle">Modulator</text>
<line class="acc" x1="90" y1="100" x2="90" y2="142" stroke-width="2"/>
<polygon class="acc" points="90,150 85,141 95,141"/>
<text class="dim" font-size="12" x="100" y="128">wobbles its pitch</text>
<rect class="panel" x="30" y="150" width="120" height="50" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="90" y="180" text-anchor="middle">Carrier</text>
<line class="ink" x1="150" y1="175" x2="192" y2="175" stroke-width="2"/>
<polygon class="ink" points="200,175 191,170 191,180"/>
<text class="ink" font-size="14" x="208" y="180">out</text>
<text class="dim" font-size="12" x="30" y="236">ratio = which pitch, index = how much</text>
<line class="dim" x1="315" y1="20" x2="315" y2="245" stroke-width="1"/>
<text class="acc" font-size="15" x="345" y="32">Additive</text>
<rect class="acc" x="350" y="80" width="16" height="120"/>
<rect class="acc" x="380" y="140" width="16" height="60"/>
<rect class="acc" x="410" y="160" width="16" height="40"/>
<rect class="acc" x="440" y="170" width="16" height="30"/>
<rect class="acc" x="470" y="176" width="16" height="24"/>
<rect class="acc" x="500" y="180" width="16" height="20"/>
<rect class="acc" x="530" y="183" width="16" height="17"/>
<rect class="acc" x="560" y="185" width="16" height="15"/>
<line class="dim" x1="340" y1="200" x2="590" y2="200" stroke-width="1.5"/>
<text class="dim" font-size="12" x="358" y="218" text-anchor="middle">1</text>
<text class="dim" font-size="12" x="388" y="218" text-anchor="middle">2</text>
<text class="dim" font-size="12" x="418" y="218" text-anchor="middle">3</text>
<text class="dim" font-size="12" x="448" y="218" text-anchor="middle">4</text>
<text class="dim" font-size="12" x="478" y="218" text-anchor="middle">5</text>
<text class="dim" font-size="12" x="508" y="218" text-anchor="middle">6</text>
<text class="dim" font-size="12" x="538" y="218" text-anchor="middle">7</text>
<text class="dim" font-size="12" x="568" y="218" text-anchor="middle">8</text>
<text class="dim" font-size="12" x="465" y="240" text-anchor="middle">harmonics, each a sine wave</text>
</svg>
<figcaption>Two ways to build a tone. FM: one sine wobbles another. Additive: many sines at whole-number multiples of the pitch, here falling in level like a saw wave.</figcaption>
</figure>

The wave doing the wobbling is the **modulator**; the one you hear is the **carrier**. Each is an **operator**: a sine oscillator with its own envelope. Two settings matter most:

- **Ratio**: the pitch of the modulator compared with the carrier. Whole numbers (1, 2, 3) give harmonic, instrument-like tones. In-between values (1.41, 3.5) give bells, gongs and metal.
- **Index**: how hard the modulator pushes. Low index is soft and pure; high index is bright, then harsh.

FM synths usually have four to eight operators, wired in patterns called **algorithms**. Because each modulator has its own envelope, the brightness can change within every note, which is why FM plucks and electric pianos sound so lively.

## How additive works

Any steady sound can be described as a set of sine waves, called **partials**, at different pitches and levels. When the partials sit at whole-number multiples of the base pitch they are called **harmonics**, and the result sounds like a clear note. Additive synths let you set each partial directly. A Hammond organ's drawbars work on the same idea, mixing a handful of pure tones. Software can go much further, with hundreds of partials, each moving over time, or by analysing a recording and rebuilding it (**resynthesis**).

## A short history

John Chowning discovered FM synthesis at Stanford University in the late 1960s and published it in 1973. Stanford licensed it to Yamaha, which released the GS1 in 1980 and then the DX7 in 1983. The DX7's low price and presets made it one of the best-selling synths of its time, and FM chips also went into home computers and game consoles. The Synclavier, made by New England Digital from the late 1970s, combined FM and additive synthesis. Additive ideas are older still: organ stops and drawbars mix simple tones, and computer musicians used additive methods from the 1960s.

## Common mistakes

- **Index too high.** FM gets harsh fast. Small changes go a long way.
- **Random ratios.** Unless you want metal, start with whole-number ratios.
- **Editing partials one by one.** In additive, use the shaping tools, or you'll spend an hour on one note.
- **Thin low end.** Bright FM basses can lack weight. Blend in a plain sine underneath.
