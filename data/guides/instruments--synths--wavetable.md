---
path: instruments/synths/wavetable
title: Wavetable synths
summary: >-
  A wavetable synth glides through a row of wave shapes as you play, so the tone keeps moving. It's behind the growling basses of dubstep and drum and bass, and much of modern EDM.
read_min: 7
demos:
  - id: wavetable
    caption: >-
      Hold a note and move the position slowly from one end to the other. Watch the drawn wave change shape and listen to the tone go from smooth to bright and buzzy.
key_terms:
  - term: Single-cycle wave
    plain: One repeat of a wave, a tiny slice of sound only a few thousandths of a second long. The oscillator loops it to make a steady tone.
  - term: Wavetable
    plain: A numbered row of single-cycle waves (often up to 256), arranged so that neighbours are similar.
  - term: Position (index)
    plain: Which wave in the table is playing right now. Moving it is what makes the sound change.
  - term: Interpolation
    plain: Blending between two neighbouring waves so the change is smooth instead of stepping from one to the next.
  - term: Warp
    plain: Extra ways to bend the current wave (squeeze, mirror, sync, FM) for even more variations.
  - term: Modulation
    plain: Letting an envelope or LFO move a setting automatically, here usually the position.
benefits:
  - title: Sounds that evolve
    text: One held note can travel from soft to harsh, or from hollow to vocal, without touching a knob.
  - title: Modern basses and leads
    text: Growling, talking basses and bright, cutting leads come easily, because the tone itself moves.
  - title: Turn any sound into an oscillator
    text: Many wavetable synths can slice a recording (a voice, a guitar) into a wavetable you can then play.
  - title: Still a normal synth
    text: After the oscillator come the usual filter, envelopes and LFOs, so everything you learn here carries over.
famous:
  - artist: Dubstep producers
    song: The wobble bass
    year: late 2000s
    what: >-
      Software wavetable synths, above all Native Instruments Massive (late 2006), let producers sweep through wavetables in real time with a tempo-synced LFO. MusicRadar credits Massive with helping spawn dubstep and hearing it everywhere from underground dubstep to chart EDM. Listen for basses that "talk" and wobble in time.
    source: https://www.musicradar.com/music-tech/native-instruments-massive-synth-week-repub
    search: dubstep wobble bass 2010
  - artist: EDM and bass music
    song: Growls, riddim and future-bass chords
    year: 2014 on
    what: >-
      Xfer Records' Serum (2014) added a wavetable editor anyone could draw in, and became the go-to synth for EDM and bass music, as MusicRadar puts it. Countless dubstep, riddim and future-bass preset packs are made for it: those growling, shape-shifting basses are wavetables being swept and warped.
    source: https://www.musicradar.com/music-tech/native-instruments-massive-synth-week-repub
    search: riddim dubstep growl bass
  - artist: Neurofunk drum and bass
    song: The moving Reese bass
    year: 2010s on
    what: >-
      The restless, tearing basses of neurofunk come from modulating wavetable position and warp, so every note keeps changing. MusicRadar's walkthrough builds one in Serum step by step.
    source: https://musicradar.com/how-to/how-to-create-a-tearing-neurofunk-dnb-reese-sound-in-xfer-records-serum
    search: neurofunk drum and bass reese bass
  - artist: Depeche Mode
    song: See You
    year: 1982
    what: >-
      A magazine report from the time credits the song's choir-like voices and bell sounds to the band's newly bought PPG Wave 2, one of the first wavetable synths.
    source: https://www.muzines.co.uk/articles/depeche-mode/4282
  - artist: Michael McNabb
    song: Dreamsong
    year: 1978
    what: >-
      An early computer-music piece that used wavetable synthesis, made at Stanford before any wavetable synth was on sale. Listen for the voices and tones melting into each other.
    source: https://en.wikipedia.org/wiki/Wavetable_synthesis
genres:
  - name: Dubstep and riddim
    how: Wobbling, talking, growling basses made by sweeping the wavetable position with a tempo-synced LFO or envelope. It's the defining sound of the genre.
  - name: Drum and bass (neurofunk)
    how: Reese basses that tear and shift on every note, from modulated wavetable position and warp.
  - name: Future bass
    how: Big, wide supersaw-style chords from stacked, detuned wavetables, often with the position swept as they swell.
  - name: EDM and big-room
    how: Bright, wide leads and plucks layered from several moving wavetables.
  - name: 1980s synth-pop
    how: Glassy, slightly gritty digital tones from the first hardware wavetable synths.
  - name: Ambient and film
    how: Slow, drifting pads where the position moves over many seconds.
try_this:
  - Open a wavetable synth (several free ones exist) and load its Init preset. You'll hear one plain wave.
  - Pick a wavetable with a descriptive name and move the position control by hand while holding a note.
  - Assign an envelope to the position, with a slow attack. Each note now starts on one wave and travels to another.
  - Now assign an LFO to the position instead and set it to a tempo-synced rate, such as 1/8. You'll hear a rhythmic wobble.
  - Add a low-pass filter after the oscillator and close it a little. Moving tone plus filter is the classic recipe.
choosing:
  - Look at how the wavetable is drawn. A clear picture of the current wave makes learning much faster.
  - Check whether you can import your own audio or draw your own waves, if you want to make unusual sounds.
  - Smooth interpolation gives silky sweeps; some synths also offer the stepped, gritty sound of early digital hardware.
  - Count the oscillators and modulation slots you need. Two oscillators and a few LFOs are plenty to start.
  - Wavetable synths with many voices and effects can be heavy on CPU; try the demo on your own computer.
further:
  - label: Wavetable synthesis — Wikipedia
    url: https://en.wikipedia.org/wiki/Wavetable_synthesis
    kind: article
    note: The idea, its history from the PPG Wave on, and how the name is also used for other methods.
  - label: PPG Wave — Wikipedia
    url: https://en.wikipedia.org/wiki/PPG_Wave
    kind: article
    note: The early-1980s instrument that made wavetable synthesis known, and its later successors.
  - label: Motion To Table — Sound On Sound
    url: https://www.soundonsound.com/techniques/motion-table
    kind: article
    note: A hands-on tutorial on moving through a wavetable with envelopes and LFOs, and building tables from audio.
  - label: Synth School, Part 7 — Sound On Sound
    url: https://www.soundonsound.com/techniques/synth-school-part-7
    kind: article
    note: How wavetable, vector synthesis and wave sequencing relate as ways of changing a sound over time.
  - label: Learning Synths (Ableton)
    url: https://learningsynths.ableton.com/
    kind: course
    note: A free browser course on the filter, envelope and LFO side that every wavetable synth shares.
---

## What it is

Imagine a flipbook. Each page holds a slightly different drawing, and flicking through the pages makes the picture move. A wavetable synth works the same way with sound. Instead of one fixed wave shape, its oscillator holds a whole row of shapes, called a **wavetable**, and it can move through them while a note plays.

Because the shape of a wave decides its tone, moving through the table changes the tone: from round and soft, to hollow, to bright and buzzy, or to something almost like a voice saying "ooh–aah". That movement is what gives wavetable sounds their restless, alive quality.

## How it works

Each page of the flipbook is a **single-cycle wave**: one repeat of a wave, a tiny slice of sound. Played on its own and looped very fast, it gives a steady tone. A wavetable puts many of these slices in order, often 64 or 256 of them, so that neighbours look and sound similar.

<figure class="g-fig">
<svg viewBox="0 0 640 250" role="img" aria-label="Diagram: four wave shapes in a row, from a smooth sine-like wave, to a triangle, to a saw, to a square. Below them a position bar has a marker on it, showing which wave is playing; moving the marker changes the tone.">
<text class="dim" font-size="13" x="30" y="30">One wavetable: a row of single-cycle waves</text>
<line class="dim" x1="30" y1="100" x2="150" y2="100" stroke-width="1"/>
<path class="ink" fill="none" stroke-width="2" d="M30,100 Q60,40 90,100 Q120,160 150,100"/>
<line class="dim" x1="180" y1="100" x2="300" y2="100" stroke-width="1"/>
<path class="ink" fill="none" stroke-width="2" d="M180,100 L210,60 L270,140 L300,100"/>
<line class="dim" x1="330" y1="100" x2="450" y2="100" stroke-width="1"/>
<path class="ink" fill="none" stroke-width="2" d="M330,100 L390,60 L390,140 L450,100"/>
<line class="dim" x1="480" y1="100" x2="600" y2="100" stroke-width="1"/>
<path class="ink" fill="none" stroke-width="2" d="M480,100 L480,60 L540,60 L540,140 L600,140 L600,100"/>
<text class="dim" font-size="12" x="90" y="168" text-anchor="middle">smooth</text>
<text class="dim" font-size="12" x="240" y="168" text-anchor="middle">soft edge</text>
<text class="dim" font-size="12" x="390" y="168" text-anchor="middle">bright</text>
<text class="dim" font-size="12" x="540" y="168" text-anchor="middle">hollow</text>
<line class="dim" x1="30" y1="198" x2="600" y2="198" stroke-width="2"/>
<circle class="acc" cx="300" cy="198" r="7"/>
<line class="acc" x1="250" y1="198" x2="350" y2="198" stroke-width="3"/>
<text class="acc" font-size="13" x="300" y="230" text-anchor="middle">position, moved by an envelope or LFO</text>
</svg>
<figcaption>A tiny four-wave table. Real tables hold many more waves, and the synth blends smoothly between neighbours as the position moves.</figcaption>
</figure>

The key control is the **position** (sometimes called index or frame). It says which wave is playing. You can turn it by hand, but the magic comes from letting an **envelope** or an **LFO** turn it for you. An envelope moves it once per note: a pluck can start bright and settle to a soft wave. An LFO moves it back and forth in a loop: that's the "wobble" in many bass sounds.

Between neighbouring waves, most modern synths **interpolate**, which means they blend the two so the change is smooth. After the oscillator, the sound goes through the same filter, amplifier and envelopes as any other synth.

## Main approaches

- **Classic stepped tables.** Early digital hardware jumped from wave to wave with a slightly gritty, stepped quality. Some synths copy that character on purpose.
- **Smooth modern tables.** Software synths glide continuously and often show the table as a 3D picture you can watch move.
- **Tables from audio.** Many synths can chop a recording, such as a spoken word or a guitar note, into single cycles and turn it into a table.
- **Wave sequencing and vector synthesis.** Related ideas found in this category: stepping through a sequence of waves in time, or crossfading between four sources with a joystick.
- **Warp modes.** Extra controls that squeeze, fold or sync the current wave, giving many more shapes from one table.

## A short history

German designer Wolfgang Palm developed wavetable synthesis in the late 1970s. His company PPG released the Wave 2 in 1981, and the improved Wave 2.2 and 2.3 followed; they were used by many synth-pop and electronic acts of the 1980s. Waldorf, which carried on the PPG ideas, released the Microwave in 1989, and Korg's Wavestation brought wave sequencing in the early 1990s. From the mid-2000s, software made it everyone's tool. Native Instruments' Massive (2006) could sweep wavetables in real time and became the bass synth of dubstep. Xfer Records' Serum (2014) let you see, draw and import your own wavetables, and became the go-to synth for EDM and bass music.

## Common mistakes

- **Moving everything at once.** If the position, filter and pitch all move, the sound turns to mush. Start with the position alone.
- **Harshness.** Bright waves can hurt the ears at high volume. A gentle low-pass filter takes the edge off.
- **Big presets in a busy song.** Wide, layered wavetable presets eat space. Thin them out: one oscillator, less unison, less effects.
- **Forgetting the low end.** Wobble basses lose weight if the moving wave has little low content. Add a plain sine sub-oscillator underneath.
