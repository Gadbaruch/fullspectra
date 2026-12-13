---
path: instruments/synths/modular-synths
title: Modular synths
summary: >-
  A modular synth comes in separate pieces, called modules, that you connect with cables. You decide where every signal goes, so the instrument becomes whatever you patch.
read_min: 8
demos:
  - id: modular
    caption: >-
      Switch the cables on one at a time. LFO to pitch gives vibrato, LFO to filter gives a slow sweep, envelope to filter gives a pluck. Same modules, different patch, different instrument.
key_terms:
  - term: Module
    plain: One building block with a single job, such as an oscillator, a filter or an envelope.
  - term: Patch cable
    plain: A virtual or real cable that sends a signal from one module's output to another's input. A finished set of connections is a "patch".
  - term: Control voltage (CV)
    plain: A signal used to control a setting rather than to be heard, such as pitch, cutoff or volume.
  - term: Gate and trigger
    plain: On/off signals that say when a note starts and stops (gate) or mark a single moment (trigger).
  - term: VCO, VCF, VCA
    plain: Voltage-controlled oscillator, filter and amplifier. The core modules of most patches.
  - term: Semi-modular
    plain: A synth that works without cables thanks to a built-in default patch, but lets you re-route it with cables.
benefits:
  - title: You see how sound is made
    text: Every connection is visible, so modular is the clearest way to understand synthesis.
  - title: Unusual, moving sounds
    text: Anything can control anything, so you can build sounds that evolve, stutter and surprise.
  - title: Generative music
    text: Clocks, random sources and sequencers can make a patch play itself, changing slowly over time.
  - title: An instrument that grows
    text: Add modules as you learn. Software modular lets you try thousands of modules before buying any hardware.
famous:
  - artist: West Coast experimental music
    song: The Buchla sound
    year: 1960s on
    what: >-
      Don Buchla's modular instruments shape sound mostly inside the oscillators, with frequency modulation, amplitude modulation and waveshaping, rather than mainly with a filter as Moog systems do. Early ones had touch plates in place of a keyboard. Morton Subotnick and Buffy Sainte-Marie both made 1960s albums with them.
    source: https://en.wikipedia.org/wiki/Buchla_Electronic_Musical_Instruments
    search: Buchla west coast synthesis
  - artist: Kaitlyn Aurelia Smith
    song: Euclid
    year: 2015
    what: >-
      Like her 2014 album Tides, it was made only on a Buchla Music Easel, the instrument at the heart of all her live and studio work. A good way to hear what a single West Coast instrument can do on its own.
    source: https://www.soundonsound.com/people/kaitlyn-aurelia-smith
  - artist: Morton Subotnick
    song: Silver Apples of the Moon
    year: 1967
    what: >-
      The first electronic album commissioned by a major record label, made on a Buchla 100 modular synthesizer. Listen for burbling, bouncing sequenced patterns.
    source: https://en.wikipedia.org/wiki/Silver_Apples_of_the_Moon_(Morton_Subotnick_album)
  - artist: Wendy Carlos
    song: Switched-On Bach
    year: 1968
    what: >-
      Bach played on a Moog synthesizer, assembled one note and one line at a time on multitrack tape. It brought the synthesizer to a mass audience.
    source: https://en.wikipedia.org/wiki/Switched-On_Bach
  - artist: Tangerine Dream
    song: Phaedra
    year: 1974
    what: >-
      The band's first use of a Moog sequencer: the driving, repeating bass notes on the title track come from it, in place of a bass guitar.
    source: https://en.wikipedia.org/wiki/Phaedra_(album)
  - artist: Donna Summer
    song: I Feel Love
    year: 1977
    what: >-
      Giorgio Moroder's team built the track on a borrowed Moog modular, which went out of tune so quickly it was recorded in short bursts. Listen to the pulsing bass and the hi-hat made from filtered noise.
    source: https://en.wikipedia.org/wiki/I_Feel_Love
genres:
  - name: Ambient and generative
    how: Self-playing patches with random and slow modulation that never repeat exactly.
  - name: Berlin school and kosmische
    how: Long sequenced patterns evolving slowly over many minutes.
  - name: Experimental and academic electronic music
    how: Unusual signal paths, west-coast style complex tones and live patching.
  - name: Techno
    how: Sequenced basslines, drums from modules and live performance by turning knobs and moving cables.
try_this:
  - Open a free software modular and start from an empty rack.
  - Add an oscillator and connect its output to the audio output. You'll hear a steady tone.
  - Put a filter between them and an LFO into the filter's cutoff input. The tone now sweeps by itself.
  - Add a VCA before the output, and an envelope into the VCA's control input. Trigger the envelope from a clock or keyboard. Now you have notes.
  - Swap one cable at a time and listen. You've just rebuilt a basic synth, and changed it into something else.
choosing:
  - Decide between a recreation of a classic system, a semi-modular that works straight away, or an open virtual rack.
  - Semi-modular instruments are an easier start; fully open racks give more freedom but start silent.
  - Check that modules can be saved as presets and that the interface is readable at your screen size.
  - If you're thinking of hardware later, software racks in the Eurorack format let you try modules first.
  - Look for a good set of utility modules (mixers, attenuators, clocks); they matter more than you'd think.
further:
  - label: Modular synthesizer — Wikipedia
    url: https://en.wikipedia.org/wiki/Modular_synthesizer
    kind: article
    note: The history and concepts of modular systems, from the 1960s to Eurorack.
  - label: Eurorack — Wikipedia
    url: https://en.wikipedia.org/wiki/Eurorack
    kind: article
    note: The small-format standard that most modern hardware modules (and many software ones) follow.
  - label: Buchla Electronic Musical Instruments — Wikipedia
    url: https://en.wikipedia.org/wiki/Buchla_Electronic_Musical_Instruments
    kind: article
    note: Don Buchla's company and the "west coast" approach to modular design.
  - label: VCV Rack manual
    url: https://vcvrack.com/manual
    kind: docs
    note: The manual for a free, open-source virtual Eurorack, with a clear introduction to cables and voltages.
  - label: Learning Synths (Ableton)
    url: https://learningsynths.ableton.com/
    kind: course
    note: A free interactive course on the building blocks every modular patch uses.
  - label: Synth Secrets — Sound On Sound
    url: https://www.soundonsound.com/series/synth-secrets-sound-sound
    kind: article
    note: A deep series that often explains synthesis in terms of modular patches.
---

## What it is

Most synths come with their parts already connected: oscillator into filter into amplifier. A **modular synth** comes in pieces. Each piece, called a **module**, does one job, and you connect them yourself with **patch cables**. It's a bit like a box of building bricks: the same set can become a bass synth, a drum machine, a strange drone or a patch that plays itself.

On this category you'll find software modular environments, recreations of famous modular and semi-modular instruments, and patchable synths built from modules.

## How it works

There are two kinds of signal running through the cables. **Audio** is the sound itself. **Control voltage (CV)** is a slower signal that moves a setting: pitch, cutoff, volume. Any output can usually go to any input, and that freedom is the whole point.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: five modules side by side, LFO, VCO, VCF, VCA and envelope, each with jacks at the bottom. Audio cables connect the oscillator to the filter and the filter to the amplifier, whose output goes to the speakers. Modulation cables connect the LFO to the oscillator's pitch input and the envelope to the amplifier's control input.">
<rect class="panel" x="20" y="40" width="110" height="140" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="15" x="75" y="66" text-anchor="middle">LFO</text>
<text class="dim" font-size="12" x="75" y="86" text-anchor="middle">slow wave</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="75" cy="118" r="14"/>
<text class="dim" font-size="12" x="110" y="150" text-anchor="middle">out</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="110" cy="165" r="7"/>
<rect class="panel" x="140" y="40" width="110" height="140" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="15" x="195" y="66" text-anchor="middle">VCO</text>
<text class="dim" font-size="12" x="195" y="86" text-anchor="middle">makes tone</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="195" cy="118" r="14"/>
<text class="dim" font-size="12" x="195" y="150" text-anchor="middle">pitch</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="195" cy="165" r="7"/>
<text class="dim" font-size="12" x="232" y="150" text-anchor="middle">out</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="230" cy="165" r="7"/>
<rect class="panel" x="260" y="40" width="110" height="140" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="15" x="315" y="66" text-anchor="middle">VCF</text>
<text class="dim" font-size="12" x="315" y="86" text-anchor="middle">filter</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="315" cy="118" r="14"/>
<text class="dim" font-size="12" x="280" y="150" text-anchor="middle">in</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="280" cy="165" r="7"/>
<text class="dim" font-size="12" x="350" y="150" text-anchor="middle">out</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="350" cy="165" r="7"/>
<rect class="panel" x="380" y="40" width="110" height="140" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="15" x="435" y="66" text-anchor="middle">VCA</text>
<text class="dim" font-size="12" x="435" y="86" text-anchor="middle">volume</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="435" cy="118" r="14"/>
<text class="dim" font-size="12" x="400" y="150" text-anchor="middle">in</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="400" cy="165" r="7"/>
<text class="dim" font-size="12" x="435" y="150" text-anchor="middle">cv</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="435" cy="165" r="7"/>
<text class="dim" font-size="12" x="470" y="150" text-anchor="middle">out</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="470" cy="165" r="7"/>
<rect class="panel" x="500" y="40" width="110" height="140" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="15" x="555" y="66" text-anchor="middle">ENV</text>
<text class="dim" font-size="12" x="555" y="86" text-anchor="middle">envelope</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="555" cy="118" r="14"/>
<text class="dim" font-size="12" x="590" y="150" text-anchor="middle">out</text>
<circle class="dim" fill="none" stroke-width="1.5" cx="590" cy="165" r="7"/>
<line class="acc" x1="110" y1="172" x2="152" y2="205" stroke-width="2"/>
<line class="acc" x1="152" y1="205" x2="195" y2="172" stroke-width="2"/>
<line class="ink" x1="230" y1="172" x2="255" y2="205" stroke-width="2"/>
<line class="ink" x1="255" y1="205" x2="280" y2="172" stroke-width="2"/>
<line class="ink" x1="350" y1="172" x2="375" y2="205" stroke-width="2"/>
<line class="ink" x1="375" y1="205" x2="400" y2="172" stroke-width="2"/>
<line class="acc" x1="590" y1="172" x2="512" y2="200" stroke-width="2"/>
<line class="acc" x1="512" y1="200" x2="435" y2="172" stroke-width="2"/>
<line class="ink" x1="470" y1="172" x2="470" y2="212" stroke-width="2"/>
<text class="ink" font-size="12" x="470" y="230" text-anchor="middle">to speakers</text>
<line class="ink" x1="20" y1="240" x2="50" y2="240" stroke-width="2"/>
<text class="dim" font-size="12" x="58" y="244">audio</text>
<line class="acc" x1="110" y1="240" x2="140" y2="240" stroke-width="2"/>
<text class="dim" font-size="12" x="148" y="244">modulation (CV)</text>
</svg>
<figcaption>A small patch: audio runs VCO → VCF → VCA, while the LFO wobbles the pitch and the envelope opens the VCA for each note.</figcaption>
</figure>

A basic patch looks like this. An **oscillator** (VCO) makes the tone and sends it through a **filter** (VCF) and an **amplifier** (VCA). On its own, the VCA stays closed and you hear nothing, so you connect an **envelope** to its control input: when a **gate** signal arrives (a key press, or a step from a sequencer), the envelope opens the VCA and you hear a note. Add an **LFO** to the oscillator's pitch input and you get vibrato.

From there you add whatever you like: a second oscillator, a sequencer to play patterns, a random source, a clock to keep time, effects.

It's worth knowing that modular patching works the same way in software and in hardware. The cables, voltages and module types are identical in principle, so ideas you learn in a free virtual rack carry over to physical modules, and the other way round.

## Main kinds

- **Recreations of classic systems.** Software models of famous modular and semi-modular instruments, with their original layout.
- **Semi-modular synths.** Pre-wired so they make sound without cables, with patch points to change the routing.
- **Open virtual racks.** Environments with hundreds of modules, often in the Eurorack format, where you start from an empty case.
- **"East coast" and "west coast".** Two traditions: the east coast (Moog) style of oscillator-filter-amplifier, and the west coast (Buchla) style built around complex oscillators, wave folding and "low-pass gates".

## A short history

In the mid-1960s, Robert Moog in New York and Don Buchla in California independently built modular synthesizers: large cabinets of modules connected with cables. Recordings such as Morton Subotnick's *Silver Apples of the Moon* (1967) and Wendy Carlos's *Switched-On Bach* (1968) made them famous. Compact, pre-wired synths took over in the 1970s. In 1996 the Doepfer A-100 started the small Eurorack format, which grew into a large modular revival in the 2000s and 2010s. Free and paid software racks have since made modular patching available on any computer.

## Common mistakes

- **No sound at all.** Usually the VCA is closed or nothing reaches the output. Follow the signal from oscillator to output.
- **Too many modules at once.** Start with five and learn them well.
- **Forgetting to attenuate.** Many control signals are too strong; use an attenuator to turn the amount down.
- **Endless noodling.** Patching is fun, but set a goal (a bass, a pad, a beat) to finish something.
