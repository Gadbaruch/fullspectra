---
path: code/audio-languages
title: Audio languages
summary: >-
  Audio languages are programming languages made for sound: instead of wiring a synth with cables or clicking a plugin, you describe oscillators, filters and rhythms in text.
read_min: 8
demos:
  - id: modular
    caption: >-
      Switch the patch cables on and off. Each cable is one connection; an audio language writes the same connections as words, such as "this LFO controls that filter".
  - id: synth
    caption: >-
      A sawtooth through a low-pass filter, the same patch as the code example below. Sweep the cutoff and imagine changing one number in a line of code instead.
    params: { wave: saw }
key_terms:
  - term: Programming language
    plain: A precise written language for giving a computer instructions. Audio languages have words built in for sound.
  - term: Unit generator (UGen)
    plain: A ready-made sound building block, such as an oscillator, filter or envelope, that you connect in code.
  - term: Sample rate
    plain: How many numbers per second describe the sound, often 44,100 or 48,000. The language computes each one.
  - term: Real time
    plain: Making sound as you listen, fast enough that there are no gaps, rather than rendering a file to play later.
  - term: Score and orchestra
    plain: An older way of splitting a program in two. The "orchestra" defines the instruments and the "score" lists the notes.
  - term: Server and client
    plain: In some languages, one program makes the sound (the server) and another sends it instructions (the client).
benefits:
  - title: Sounds no product offers
    text: You are not limited to someone else's knobs. If you can describe a process, you can hear it.
  - title: Precise and repeatable
    text: A patch written as text can be saved, shared, compared and reused exactly.
  - title: Music made of rules
    text: Algorithmic and generative pieces, where rules choose the notes, are natural in code.
  - title: Free, long-lived tools
    text: Most audio languages are open source and some have been maintained for decades, so your work stays playable.
famous:
  - artist: Max Mathews and colleagues at Bell Labs
    song: Daisy Bell (Bicycle Built for Two)
    year: 1961
    what: >-
      A computer sang the old song with a synthesised voice (developed by John Kelly, Carol Lochbaum and others) and an accompaniment arranged by Max Mathews, whose MUSIC programs (from 1957) are the ancestors of today's audio languages.
    source: https://en.wikipedia.org/wiki/Max_Mathews
  - artist: Autechre
    song: Confield
    year: 2001
    what: >-
      Sean Booth has said much of the album grew out of experiments in Max, a visual audio-programming environment. Listen for rhythms that seem to bend and rearrange themselves.
    source: https://en.wikipedia.org/wiki/Autechre
  - artist: Radiohead (Jonny Greenwood)
    song: Hail to the Thief
    year: 2003
    what: >-
      For this album Greenwood began using Max to sample and transform the band's playing as they performed.
    source: https://en.wikipedia.org/wiki/Jonny_Greenwood
  - artist: Princeton Laptop Orchestra (PLOrk)
    song: Laptop orchestra performances
    what: >-
      An ensemble of laptops and speakers that has used the ChucK language, created by Ge Wang and Perry Cook, to build instruments and play with code.
    source: https://en.wikipedia.org/wiki/Laptop_orchestra
genres:
  - name: Experimental and electroacoustic
    how: Composers build sounds and processes that no off-the-category instrument provides.
  - name: IDM and glitch
    how: Custom patches generate rhythms and textures that shift in ways hand-programming can't easily match.
  - name: Algorithmic and generative music
    how: Rules and chance written in code decide the notes, sometimes for hours.
  - name: Sound design for games and installations
    how: Languages run inside apps or galleries, making sound that reacts to people and data.
try_this:
  - Install a free audio language that comes with its own editor and run its "hello world" example (usually a sine tone).
  - Change one number, such as the frequency, and run it again.
  - Swap the sine for a sawtooth and add a low-pass filter, like the example above.
  - Ask the language to record a few seconds to a WAV file.
  - Import the file into any DAW and use it as a sound in a track.
choosing:
  - Look at the learning material first; a friendly tutorial series matters more than features.
  - Decide whether you want to perform live (real-time languages) or render sounds to files.
  - Check whether it can export plugins or run on small boards, if you want to build your own instruments.
  - A visual patching environment may suit you better if you think in cables rather than text.
further:
  - label: MUSIC-N — Wikipedia
    url: https://en.wikipedia.org/wiki/MUSIC-N
    kind: article
    note: The family of early Bell Labs programs that most audio languages descend from.
  - label: SuperCollider
    url: https://supercollider.github.io/
    kind: docs
    note: The project's home, with downloads, tutorials and links to the community forum.
  - label: Csound
    url: https://csound.com/
    kind: docs
    note: One of the oldest living audio languages, with a large manual and teaching material.
  - label: ChucK
    url: https://chuck.stanford.edu/
    kind: docs
    note: A language designed for precise, on-the-fly timing, with examples and course material.
  - label: Faust
    url: https://faust.grame.fr/
    kind: docs
    note: A language for describing signal processing that can be turned into plugins and apps.
  - label: Julius O. Smith's online books (CCRMA)
    url: https://ccrma.stanford.edu/~jos/
    kind: book
    note: Free, in-depth books on digital filters and synthesis for when you want the maths.
---

## What an audio language is

An audio language is a programming language made for sound. Instead of plugging cables into a modular synth or turning knobs on a plugin, you describe what you want in text: "a sawtooth wave at 110 Hz, through a low-pass filter at 800 Hz, quietly". The language turns that description into sound, either live while you listen or as a file.

If you make music but have never programmed, think of it as a recipe. A recipe lists ingredients and steps; an audio language lists sound building blocks and how they connect. The computer follows the recipe exactly, tens of thousands of times a second.

## How it works

Digital sound is a long list of numbers, often 48,000 per second. An audio language gives you ready-made building blocks (often called unit generators, or UGens) that produce or change those numbers: oscillators, noise, filters, envelopes, delays. Your code connects them, just like cables on a synth.

<figure class="g-fig">
<svg viewBox="0 0 640 250" role="img" aria-label="Diagram: one line of SuperCollider code at the top, with an arrow down to three connected boxes, a sawtooth oscillator at 110 hertz, a low-pass filter at 800 hertz, and the speakers.">
<rect class="panel" x="110" y="18" width="420" height="40" stroke-width="1.5"/>
<text class="ink" font-size="15" x="320" y="44" text-anchor="middle">{ LPF.ar(Saw.ar(110, 0.2), 800) }.play;</text>
<path class="dim" fill="none" stroke-width="1.5" d="M320 58 V96 M315 88 L320 96 L325 88"/>
<text class="dim" font-size="13" x="332" y="82">means</text>
<rect class="panel" x="30" y="110" width="170" height="60" stroke-width="1.5"/>
<text class="ink" font-size="14" x="115" y="136" text-anchor="middle">Saw oscillator</text>
<text class="dim" font-size="13" x="115" y="156" text-anchor="middle">110 Hz, quiet (0.2)</text>
<rect class="acc-fill" x="235" y="110" width="170" height="60"/>
<text class="ink" font-size="14" x="320" y="136" text-anchor="middle">Low-pass filter</text>
<text class="ink" font-size="13" x="320" y="156" text-anchor="middle">cutoff 800 Hz</text>
<rect class="panel" x="440" y="110" width="170" height="60" stroke-width="1.5"/>
<text class="ink" font-size="14" x="525" y="136" text-anchor="middle">.play</text>
<text class="dim" font-size="13" x="525" y="156" text-anchor="middle">to your speakers</text>
<path class="ink" fill="none" stroke-width="1.5" d="M200 140 H233 M225 135 L233 140 L225 145"/>
<path class="ink" fill="none" stroke-width="1.5" d="M405 140 H438 M430 135 L438 140 L430 145"/>
<text class="dim" font-size="13" x="320" y="215" text-anchor="middle">The same patch you would wire on a synth, written as one line.</text>
</svg>
<figcaption>Code read inside out: the sawtooth is made first, the filter wraps around it, and .play sends the result to the speakers.</figcaption>
</figure>

Here are two tiny, real examples. In SuperCollider, this plays the patch from the diagram until you stop it:

```text
{ LPF.ar(Saw.ar(110, 0.2), 800) }.play;
```

In ChucK, time is written into the code itself. This plays a sine tone at 440 Hz for one second:

```text
SinOsc s => dac;
440 => s.freq;
1::second => now;
```

The `=>` arrow means "connect to", and `dac` is your sound output. Advancing `now` by one second is how ChucK lets the sound play.

## The main kinds

- **Real-time languages**: make sound as you listen and are built for performance and live changes (SuperCollider, ChucK).
- **Score-based languages**: describe instruments and a list of notes, then render the result; the oldest style (Csound and its MUSIC ancestors).
- **Signal-processing languages**: describe a single effect or instrument precisely and compile it into a plugin or app (Faust and similar).
- **Notation-style languages**: write melodies and parts as text, closer to sheet music than to synthesis.
- **Visual cousins**: Max and Pure Data do the same job with boxes and cables on screen; many musicians move between both.

## A short history

In 1957 Max Mathews at Bell Labs wrote MUSIC, the first program to generate digital audio on a computer. In 1961 a Bell Labs computer famously sang "Daisy Bell", with an accompaniment arranged by Mathews. His MUSIC programs led to a family of successors, including Csound, written by Barry Vercoe at MIT and released in 1986. In the 1980s Miller Puckette created Max at IRCAM in Paris, the visual environment later used by artists such as Autechre and Jonny Greenwood. James McCartney released SuperCollider in 1996 for real-time synthesis, and Ge Wang and Perry Cook created ChucK at Princeton in the early 2000s, where laptop orchestras used it to build new instruments.

## Common mistakes

- **Starting too loud.** A mistake in code can produce a sudden, very loud sound. Keep your speakers low and amplitudes small (like the 0.2 above).
- **Learning everything first.** Copy a working example and change it. Most people learn audio languages by tweaking, not by reading the whole manual.
- **Ignoring the help files.** Audio languages usually document every building block with a runnable example. They are the fastest teacher.
- **Building a whole studio.** Start with one sound or one effect. A small finished patch teaches more than a huge unfinished one.
