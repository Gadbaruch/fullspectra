---
path: instruments/synths
title: Synths
summary: >-
  A synth makes sound from scratch instead of playing back a recording. Here is how the basic recipe works, and how the five families in this category differ.
read_min: 8
demos:
  - id: synth
    caption: >-
      Play a few notes, then drag the filter cutoff slowly down and back up. That one move, from dull to bright, is the heart of most synth sounds. Then try each waveform.
    params: { wave: saw }
key_terms:
  - term: Oscillator
    plain: The part that makes the raw tone, a fast repeating wave. Its shape (saw, square, sine) sets the basic colour.
  - term: Filter and cutoff
    plain: A filter removes some frequencies. The cutoff is where it starts cutting; lower it and the sound gets darker.
  - term: Envelope (ADSR)
    plain: "A shape that changes something over the length of a note: Attack, Decay, Sustain, Release."
  - term: LFO
    plain: Low-frequency oscillator. A slow wave you don't hear directly; it moves another setting up and down, like a hand on a knob.
  - term: Patch / preset
    plain: One saved sound, with all its settings. "Patch" comes from the cables of early modular synths.
  - term: Polyphony
    plain: How many notes can sound at once. A monophonic synth plays one note at a time; a polyphonic one can play chords.
benefits:
  - title: Sounds that don't exist in nature
    text: Basses, pads, leads and textures that no acoustic instrument can make.
  - title: Sounds that move
    text: Envelopes and LFOs make a held note change over time, so one chord can breathe, swell or wobble.
  - title: Total control of tone
    text: You can make a sound brighter, softer, shorter or wider until it sits exactly where the track needs it.
  - title: Small files, endless sounds
    text: A synth stores recipes, not recordings, so a few settings can give thousands of different sounds.
famous:
  - artist: Donna Summer
    song: I Feel Love
    year: 1977
    what: >-
      The pulsing bassline from the very first second is a Moog modular synthesizer, with each note doubled by a delay. Only the kick drum and the vocal are not machines.
    source: https://en.wikipedia.org/wiki/I_Feel_Love
  - artist: Parliament
    song: Flash Light
    year: 1978
    what: >-
      Bernie Worrell's bassline is not a bass guitar: it is played on several Minimoog synthesizers linked together. Listen for the fat, sliding low notes under the chant.
    source: https://en.wikipedia.org/wiki/Flash_Light_(song)
  - artist: Gary Numan
    song: Cars
    year: 1979
    what: >-
      The Minimoog doubles the riff that runs through the whole song, while a Polymoog plays the string-like chords above it.
    source: https://en.wikipedia.org/wiki/Cars_(song)
  - artist: Vangelis
    song: Blade Runner (film score)
    year: 1982
    what: >-
      The Yamaha CS-80 is the main synth of the score; you hear its slow, glowing brass-like swells in the opening scenes.
    source: https://en.wikipedia.org/wiki/Blade_Runner_(soundtrack)
  - artist: Van Halen
    song: Jump
    year: 1983
    what: >-
      The bright stabbed chords that open the song are an Oberheim OB-Xa, an analog polyphonic synth.
    source: https://en.wikipedia.org/wiki/Jump_(Van_Halen_song)
  - artist: a-ha
    song: Take On Me
    year: 1985
    what: >-
      The bass uses the "Bass 1" factory sound of the Yamaha DX7, an FM synth. It is a good contrast with the warmer analog basses above.
    source: https://en.wikipedia.org/wiki/Yamaha_DX7
genres:
  - name: Synth-pop
    how: Synths carry the chords, basses and hooks that guitars would carry in rock.
  - name: Techno and house
    how: Short repeating synth lines, with the filter slowly opened and closed to build tension.
  - name: Ambient
    how: Long, slowly changing pads, often with soft attacks and long releases.
  - name: Film and game scores
    how: Synth pads and pulses sit under or replace the orchestra to set a mood.
  - name: Hip hop and trap
    how: Deep synth basses, bell-like melodies and dark pads under the drums.
try_this:
  - Load the synth that comes free with your DAW and look for an "Init" or "Default" preset. That is a blank sound, usually one plain wave.
  - Choose a saw wave, hold a low note and slowly turn the filter cutoff down until the sound gets dark and soft.
  - Raise the filter's resonance a little and sweep the cutoff again. Hear the whistling peak that follows the knob.
  - Set the amp envelope's attack to about one second and play a chord. It now fades in like a string section.
  - Route an LFO to the cutoff at a slow rate. The sound now opens and closes by itself. Save it as your first patch.
choosing:
  - Decide which family you're after first. The subcategories (wavetable, analog-style, FM and additive, physical modelling, modular) each have their own character.
  - If you're new, look for a clear layout where the oscillator, filter and envelopes are visible on one screen.
  - Check the presets. A good spread of categories (bass, pad, lead, keys) teaches you how sounds are built.
  - Check polyphony if you want chords, and CPU use if your computer is older; some synths are heavy.
  - Free synths are a fine place to start. The ideas you learn carry over to every other synth.
further:
  - label: Learning Synths (Ableton)
    url: https://learningsynths.ableton.com/
    kind: course
    note: A free, interactive browser course that walks through oscillators, filters, envelopes and LFOs one at a time.
  - label: Synthesizer — Wikipedia
    url: https://en.wikipedia.org/wiki/Synthesizer
    kind: article
    note: The history of the instrument from early electronic machines to software, with all the main methods.
  - label: Subtractive synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Subtractive_synthesis
    kind: article
    note: A short explanation of the "rich wave, then filter" recipe that most synths still use.
  - label: Synth Secrets — Sound On Sound
    url: https://www.soundonsound.com/series/synth-secrets-sound-sound
    kind: article
    note: Gordon Reid's long series on how synth sounds are built, from the basics to imitating real instruments.
  - label: Moog synthesizer — Wikipedia
    url: https://en.wikipedia.org/wiki/Moog_synthesizer
    kind: article
    note: How Robert Moog's modular synths of the 1960s set the layout most synths still follow.
---

## What a synth is

A synthesizer, or synth, is an instrument that makes its sound from scratch. A piano hits strings; a sampler plays back recordings; a synth builds the sound electronically, from waves and numbers. Because nothing physical limits it, a synth can sound like a deep bass, a soft cloud, a buzzing lead or a bell, all from the same instrument.

Think of a synth as a kitchen rather than a single dish. Every synth has a few basic ingredients, and the settings you choose decide what comes out. A saved set of settings is called a **patch** or **preset**.

## The basic recipe

Most synths, whatever their type, follow the same path. Something makes a raw tone, something shapes it, and something decides how loud it is from moment to moment.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: the sound path of a basic synth. An oscillator feeds a filter, which feeds an amplifier, which goes to the output. Below, an LFO sends a slow wobble up into the filter, and an envelope sends a shape over time up into the amplifier.">
<text class="dim" font-size="13" x="20" y="32">Sound path</text>
<rect class="panel" x="20" y="50" width="140" height="60" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="15" x="90" y="77" text-anchor="middle">Oscillator</text>
<text class="dim" font-size="12" x="90" y="97" text-anchor="middle">makes the tone</text>
<line class="ink" x1="160" y1="80" x2="194" y2="80" stroke-width="2"/>
<polygon class="ink" points="200,80 191,75 191,85"/>
<rect class="panel" x="200" y="50" width="140" height="60" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="15" x="270" y="77" text-anchor="middle">Filter</text>
<text class="dim" font-size="12" x="270" y="97" text-anchor="middle">shapes brightness</text>
<line class="ink" x1="340" y1="80" x2="374" y2="80" stroke-width="2"/>
<polygon class="ink" points="380,80 371,75 371,85"/>
<rect class="panel" x="380" y="50" width="140" height="60" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="15" x="450" y="77" text-anchor="middle">Amplifier</text>
<text class="dim" font-size="12" x="450" y="97" text-anchor="middle">sets loudness</text>
<line class="ink" x1="520" y1="80" x2="568" y2="80" stroke-width="2"/>
<polygon class="ink" points="574,80 565,75 565,85"/>
<text class="ink" font-size="15" x="584" y="85">Out</text>
<text class="dim" font-size="13" x="20" y="212">Modulators</text>
<rect class="acc-fill" x="200" y="180" width="140" height="56" rx="8"/>
<text class="acc" font-size="15" x="270" y="204" text-anchor="middle">LFO</text>
<text class="dim" font-size="12" x="270" y="224" text-anchor="middle">slow wobble</text>
<line class="acc" x1="270" y1="180" x2="270" y2="120" stroke-width="2"/>
<polygon class="acc" points="270,112 265,121 275,121"/>
<rect class="acc-fill" x="380" y="180" width="140" height="56" rx="8"/>
<text class="acc" font-size="15" x="450" y="204" text-anchor="middle">Envelope</text>
<text class="dim" font-size="12" x="450" y="224" text-anchor="middle">shape over time</text>
<line class="acc" x1="450" y1="180" x2="450" y2="120" stroke-width="2"/>
<polygon class="acc" points="450,112 445,121 455,121"/>
</svg>
<figcaption>The classic synth layout: the sound flows left to right, while modulators underneath keep moving the settings.</figcaption>
</figure>

- The **oscillator** makes a steady, buzzing tone. Its wave shape matters: a sine wave is pure and round, a saw wave is bright and buzzy, a square wave is hollow.
- The **filter** removes part of that tone. A low-pass filter lets the low frequencies through and cuts the highs, so turning down its **cutoff** makes the sound darker. **Resonance** adds a ringing peak at the cutoff point.
- The **amplifier** sets the volume. An **envelope** tells it how each note starts and ends: a fast attack sounds like a pluck, a slow one like a swell.
- An **LFO** (low-frequency oscillator) is a wave too slow to hear. It moves another setting up and down, giving vibrato, wobble or slow sweeps.

This "rich wave, then filter" method is called **subtractive synthesis**, because you start with a lot and take away. Almost every synth includes some version of it, even when its oscillators work very differently.

## The families in this category

The difference between synth types is mostly in the first box: how the raw tone is made.

- **Wavetable** synths hold a set of different single waves and glide through them, so the tone changes shape as you play.
- **Analog-style** synths copy, or are modelled on, the classic hardware of the 1970s and 80s: a few simple waves and a warm, rich filter.
- **FM and additive** synths build tone by maths. FM makes one wave wobble the pitch of another very fast, giving bells and glassy keys; additive stacks many pure sine waves.
- **Physical modelling** synths simulate a vibrating object, such as a string, a tube or a plate, and let you invent ones that don't exist.
- **Modular** synths come as separate modules you connect with virtual cables, so you design the signal path yourself.

## A short history

Electronic instruments go back to the early twentieth century, but the synth as we know it took shape in the 1960s. Robert Moog in New York and Don Buchla in California built large modular systems patched with cables. The Minimoog (1970) put the main parts into one portable keyboard, and polyphonic synths such as the Prophet-5 followed in the late 1970s. In 1983 the Yamaha DX7 brought digital FM synthesis to a mass market. From the late 1990s, software synths running inside a computer made all of these methods cheap and widely available.

## Common mistakes

- **Scrolling presets forever.** Presets are a great start, but learning the four parts above lets you fix a sound instead of hunting for a new one.
- **Too much at once.** Big, wide, layered presets fill a whole mix. In a song, a simpler sound often works better.
- **Ignoring the envelope.** Many sounds that feel "wrong" just have the wrong attack or release.
- **Lots of low end in every part.** If the pad, lead and bass all have deep lows, the mix turns muddy. Filter the lows out of parts that aren't the bass.
