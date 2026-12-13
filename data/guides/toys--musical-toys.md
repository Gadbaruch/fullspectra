---
path: toys/musical-toys
title: Musical toys
summary: >-
  Musical toys are small instruments made for play: you click, draw or tap and music comes out, usually with no wrong notes and no manual needed.
read_min: 6
demos:
  - id: tone-grid
    caption: >-
      Click a few cells to light them, then let the playhead sweep across. Every row is a note from the same five-note scale, so any pattern you draw sounds pleasant.
  - id: vowel
    caption: >-
      A synthesised voice sliding through a–e–i–o–u. Many singing toys work this way: they shape a simple tone into vowels rather than playing back recordings.
key_terms:
  - term: Step sequencer
    plain: A grid that plays a pattern in a loop. Each column is a moment in time; a lit cell means "play a note here".
  - term: Playhead
    plain: The moving line or highlight that shows which moment of the loop is playing right now.
  - term: Pentatonic scale
    plain: A five-note scale (for example C, D, E, G, A). Any of its notes sound fine together, which is why so many toys use it.
  - term: Loop
    plain: A short piece of music that repeats over and over, so you can add to it a little at a time.
  - term: Generative
    plain: Music produced partly by rules or chance, so it changes on its own instead of being fixed.
  - term: Web Audio
    plain: The sound engine built into modern web browsers. It is why many toys run in a browser tab with nothing to install.
benefits:
  - title: Music with no entry exam
    text: You can make something that sounds good in your first minute, without knowing notes, keys or software.
  - title: Ideas you can steal
    text: A five-second pattern from a toy can become the hook, the rhythm or the sound you build a real track around.
  - title: Ear training in disguise
    text: Moving dots up and down teaches you how pitch, rhythm and repetition feel before you learn their names.
  - title: Good for sharing
    text: Toys are made for children, classrooms, parties and people who say they are "not musical".
famous:
  - artist: Toshio Iwai
    song: Electroplankton
    year: 2005
    what: >-
      A Nintendo DS "game" with no score or goal: you poke tiny animated creatures and each kind makes a different musical pattern. A landmark for play-first music software.
    source: https://en.wikipedia.org/wiki/Electroplankton
  - artist: Toshio Iwai and Yamaha
    song: Tenori-on
    year: 2007
    what: >-
      A handheld 16×16 grid of light-up buttons: press them and the lights become a looping melody. Its grid-and-playhead idea is copied by countless on-screen toys.
    source: https://en.wikipedia.org/wiki/Tenori-on
  - artist: Little Boots
    song: Tenori-on in her live sets
    year: 2009
    what: >-
      Around her 2009 debut the British pop artist played a Tenori-on on stage and in videos, one of the most visible uses of a grid music toy in pop.
    source: https://en.wikipedia.org/wiki/Little_Boots
  - artist: Björk
    song: Biophilia
    year: 2011
    what: >-
      Billed as the first "app album": each song came with an interactive app that let you play with its musical ideas, such as rhythm or arpeggios.
    source: https://en.wikipedia.org/wiki/Biophilia_(album)
  - artist: Nintendo
    song: Mario Paint (music composer)
    year: 1992
    what: >-
      A painting game for the Super Nintendo with a small note composer using cartoon sounds. Years later people still use it, or copies of it, to make covers and remixes online.
    source: https://en.wikipedia.org/wiki/Mario_Paint
genres:
  - name: Chiptune and game music
    how: Toy-like grids and cartoon sounds sit naturally next to 8-bit game sounds.
  - name: Ambient
    how: Slow, self-playing toys make drifting textures that can be recorded and layered.
  - name: Music education
    how: Teachers use toys to show rhythm, pitch and loops before any notation.
  - name: Indie pop
    how: Artists use toy sounds and grid instruments for bright, playful hooks.
try_this:
  - Open a free browser toy with a grid and draw a simple pattern of four to six notes.
  - Change only one cell at a time and listen to how the whole loop changes.
  - Record the result with your computer's audio recorder or a phone.
  - Drop the recording into any DAW and loop it under a drum beat.
  - Add one sound of your own on top (a hum, a clap, a single synth note).
choosing:
  - Check whether it runs in the browser, on a phone or on a tablet; touch screens make many toys more fun.
  - See if you can record or export what you make. Some toys are play-only.
  - Look for MIDI or audio export if you want to use the results in a DAW later.
  - For children and classes, check that it is free of ads and accounts.
further:
  - label: Toshio Iwai — Wikipedia
    url: https://en.wikipedia.org/wiki/Toshio_Iwai
    kind: article
    note: The artist behind Electroplankton and Tenori-on, and his earlier interactive works.
  - label: Pentatonic scale — Wikipedia
    url: https://en.wikipedia.org/wiki/Pentatonic_scale
    kind: article
    note: Why five-note scales are so forgiving, with examples from many musical traditions.
  - label: Music sequencer — Wikipedia
    url: https://en.wikipedia.org/wiki/Music_sequencer
    kind: article
    note: The idea behind every grid toy, from early hardware to software.
  - label: Tenori-on — Wikipedia
    url: https://en.wikipedia.org/wiki/Tenori-on
    kind: article
    note: How the light-up grid instrument works and who played it.
  - label: Chrome Music Lab source code
    url: https://github.com/googlecreativelab/chrome-music-lab
    kind: docs
    note: Open-source browser music experiments, useful if you want to see how a toy is built.
---

## What a musical toy is

A musical toy is a small piece of software whose main job is to be fun to play. You click squares on a grid, drag shapes, paint lines or tap animals, and music comes out. There is usually no manual, no menu of settings and no "right" way to use it.

Think of a wind chime or a xylophone for children. Nobody expects a symphony, but every sound is pleasant, and within a minute you are making something that feels like music. Software toys work the same way, and because many of them run in a web browser, they are often free and need nothing installed.

## How they keep everything sounding good

Most toys rely on a few tricks so that beginners cannot sound "wrong".

<figure class="g-fig">
<svg viewBox="0 0 640 270" role="img" aria-label="Diagram: a grid of eight columns and five rows. Rows are labelled with the notes C, D, E, G and A from bottom to top. Some cells are lit. A highlighted column shows the playhead moving from left to right through time.">
<text class="dim" font-size="13" x="100" y="25" text-anchor="end">pitch ↑</text>
<text class="ink" font-size="14" x="100" y="57" text-anchor="end">A</text>
<text class="ink" font-size="14" x="100" y="97" text-anchor="end">G</text>
<text class="ink" font-size="14" x="100" y="137" text-anchor="end">E</text>
<text class="ink" font-size="14" x="100" y="177" text-anchor="end">D</text>
<text class="ink" font-size="14" x="100" y="217" text-anchor="end">C</text>
<rect class="panel" x="120" y="30" width="320" height="200" stroke-width="1.5"/>
<path class="dim" fill="none" stroke-width="1" d="M160 30 V230 M200 30 V230 M240 30 V230 M280 30 V230 M320 30 V230 M360 30 V230 M400 30 V230 M120 70 H440 M120 110 H440 M120 150 H440 M120 190 H440"/>
<rect class="acc-fill" x="123" y="193" width="34" height="34"/>
<rect class="acc-fill" x="163" y="113" width="34" height="34"/>
<rect class="acc-fill" x="203" y="73" width="34" height="34"/>
<rect class="acc-fill" x="243" y="153" width="34" height="34"/>
<rect class="acc-fill" x="283" y="33" width="34" height="34"/>
<rect class="acc-fill" x="323" y="113" width="34" height="34"/>
<rect class="acc-fill" x="363" y="193" width="34" height="34"/>
<rect class="acc-fill" x="403" y="73" width="34" height="34"/>
<rect class="acc" fill="none" stroke-width="2" x="240" y="28" width="40" height="204"/>
<text class="acc" font-size="13" x="260" y="248" text-anchor="middle">playhead</text>
<text class="dim" font-size="13" x="420" y="248" text-anchor="end">time →</text>
<text class="ink" font-size="14" x="465" y="70">The playhead sweeps</text>
<text class="ink" font-size="14" x="465" y="90">left to right.</text>
<text class="ink" font-size="14" x="465" y="125">Lit cells sound</text>
<text class="ink" font-size="14" x="465" y="145">as it passes.</text>
<text class="ink" font-size="14" x="465" y="180">Five notes only:</text>
<text class="ink" font-size="14" x="465" y="200">nothing clashes.</text>
</svg>
<figcaption>A grid toy: columns are moments in time, rows are notes from one five-note scale, and the loop repeats forever.</figcaption>
</figure>

- **A fixed scale.** The notes on offer all come from one scale, often the five-note pentatonic scale, so any combination fits.
- **A loop.** The music repeats, so you can listen, change one thing and hear the difference straight away.
- **Quantised timing.** Notes snap to a steady grid, so even clumsy clicks land in time.
- **Ready-made sounds.** Pleasant tones, gentle reverb and cheerful drum kits are built in, so there is nothing to tune.

## The main kinds

- **Grid toys**: a matrix of cells you switch on and off, with a playhead sweeping across.
- **Drawing and painting toys**: lines or colours become melodies, the height of a stroke usually setting the pitch.
- **Character toys**: creatures, blobs or faces that sing or play when you touch them.
- **Keyboard and typing toys**: each key or letter triggers a sound and an animation.
- **Physics toys**: balls bounce, planets orbit or marbles roll, and each collision plays a note.

## A short history

Playful music software is older than most people think. Nintendo's *Mario Paint* (1992) hid a small composer inside a painting game. The Japanese artist Toshio Iwai spent years making interactive pieces where images and sound were the same thing; his Nintendo DS title *Electroplankton* (2005) had no goal at all, and his Tenori-on (2007), made with Yamaha, put a grid of light-up buttons in your hands. Björk's *Biophilia* (2011) turned an album into a set of apps you could play with. Once browsers gained a proper sound engine (the Web Audio API, from around 2011), grid and drawing toys moved onto ordinary web pages, which is where most of this category lives today.

## How to get the most out of them

The common mistake is to treat toys as either "just for kids" or as a full studio. They are neither. A toy is a sketchpad: quick to start, limited on purpose. Those limits are useful, because a small set of notes and a short loop push you to focus on rhythm and shape instead of endless options.

Do not expect a toy to export a finished song. Expect a spark: a pattern, a texture or a sound you record and take somewhere else. And if a toy makes you want more control, that is a good sign. The step sequencers, drum machines and synths elsewhere in this library work on the same ideas, with more knobs.
