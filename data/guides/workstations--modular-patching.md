---
path: workstations/modular-patching
title: Modular & patching
summary: >-
  Modular and patching environments let you build your own instruments and effects by connecting small building blocks with virtual cables.
read_min: 8
demos:
  - id: modular
    caption: >-
      Switch the cables on one at a time. Hear the LFO make the pitch wobble, then the filter sweep, then the envelope shape each note: the same oscillator, changed only by how it is patched.
key_terms:
  - term: Module (or object)
    plain: One building block that does one job, such as making a tone, filtering it or counting beats.
  - term: Patch
    plain: A set of modules and the cables connecting them. Also the act of connecting them ("to patch").
  - term: Oscillator
    plain: A module that makes a repeating wave, which you hear as a tone.
  - term: Control voltage (CV)
    plain: A signal that controls a setting instead of being heard, such as turning a filter up and down automatically.
  - term: LFO
    plain: Low-frequency oscillator. A wave too slow to hear as a tone, used to make things wobble or sweep.
  - term: Envelope
    plain: A shape (attack, decay, sustain, release) that opens and closes a sound each time a note is played.
  - term: Gate and trigger
    plain: On/off signals that say when a note starts and how long it is held.
benefits:
  - title: Sounds no preset has
    text: You design the instrument itself, so the result can be truly your own.
  - title: Learn how sound works
    text: Patching oscillators, filters and envelopes by hand shows exactly what each part of a synth does.
  - title: Build custom tools
    text: Visual programming environments let you make sequencers, effects, installations or controllers that don't exist anywhere else.
  - title: Happy accidents
    text: Odd connections and feedback can lead to sounds you would never have planned.
famous:
  - artist: Wendy Carlos
    song: Switched-On Bach
    year: 1968
    what: >-
      Bach played on a Moog modular synthesizer, patched by hand with cables. Listen to how each line of the counterpoint has its own synthetic tone.
    source: https://en.wikipedia.org/wiki/Switched-On_Bach
  - artist: Radiohead
    song: Go to Sleep
    year: 2003
    what: >-
      Jonny Greenwood used the patching language Max to create the stuttering guitar effect, and on Hail to the Thief to sample and manipulate the band's playing.
    source: https://en.wikipedia.org/wiki/Jonny_Greenwood
  - artist: Philippe Manoury
    song: Pluton
    year: 1988
    what: >-
      An early piece for piano and computer using Max, then being developed at IRCAM in Paris, to transform the live piano in real time.
    source: https://en.wikipedia.org/wiki/Max_(software)
  - artist: Amon Tobin
    song: ISAM
    year: 2011
    what: >-
      Listed among records made with Kyma, a visual sound-design environment. Listen for the heavily transformed field recordings that replace ordinary instruments.
    source: https://en.wikipedia.org/wiki/Kyma_(sound_design_language)
  - artist: Electronic Arts
    song: Spore (game audio)
    year: 2008
    what: >-
      The game embedded a version of Pure Data to generate and control its music and sound as you play.
    source: https://en.wikipedia.org/wiki/Pure_Data
genres:
  - name: Experimental and academic electronic music
    how: Custom patches that transform live instruments or generate whole pieces by rules.
  - name: Ambient and generative music
    how: Slow modulations and random sources that keep a patch evolving for hours.
  - name: Techno and live electronics
    how: Modular sequencers and drum voices played and repatched during a set.
  - name: Sound design for film and games
    how: Purpose-built patches for creatures, machines and interactive soundscapes.
  - name: Installations and interactive art
    how: Patches reading sensors, cameras or game engines and turning them into sound.
try_this:
  - Install a free modular or patching environment (for example VCV Rack or Pure Data) and open an empty patch.
  - Connect an oscillator straight to the audio output and listen. Change its pitch knob.
  - Put a filter between the oscillator and the output, and turn the cutoff knob slowly.
  - Add an LFO and patch it to the filter's cutoff input. Listen to the filter sweep on its own.
  - Add an envelope and a VCA (amplifier), trigger the envelope from a clock or keyboard gate, and hear the steady drone turn into separate notes.
choosing:
  - Decide whether you want a virtual modular rack (knobs, jacks, cables) or a visual programming language (boxes and wires, closer to coding).
  - Check whether it runs standalone, as a plugin in your DAW, or both.
  - Look at the library of modules or objects, and whether there is a community sharing patches and tutorials.
  - Free and open-source options are deep; start there before paying for anything.
  - If you also own hardware, check whether it can send and receive control voltage through a DC-coupled audio interface.
further:
  - label: Modular synthesizer — Wikipedia
    url: https://en.wikipedia.org/wiki/Modular_synthesizer
    kind: article
    note: The history of modular synths, from early studio systems to Eurorack.
  - label: Learning Synths (Ableton)
    url: https://learningsynths.ableton.com/
    kind: course
    note: A free interactive course on oscillators, filters, envelopes and LFOs, the parts you patch together.
  - label: VCV Rack manual
    url: https://vcvrack.com/manual
    kind: docs
    note: How to use a free virtual Eurorack, with a beginner's tour of patching.
  - label: Pure Data
    url: https://puredata.info/
    kind: tool
    note: Home of the free, open-source visual patching language, with documentation and community links.
  - label: "The Theory and Technique of Electronic Music (Miller Puckette)"
    url: http://msp.ucsd.edu/techniques.htm
    kind: book
    note: A free online textbook by the creator of Max and Pure Data; detailed, for when you want depth.
  - label: Max documentation (Cycling '74)
    url: https://docs.cycling74.com/
    kind: docs
    note: Reference and tutorials for Max, including the Max for Live devices that run inside Ableton Live.
---

## What it is

A normal synth or effect comes pre-wired: the designer decided what goes where. A **modular** or **patching** environment hands you the parts instead. Each part, called a **module** or **object**, does one small job: make a tone, filter it, shape its volume, count beats, pick random numbers. You connect them with virtual cables, and the connections you choose make the instrument.

It is like building with LEGO instead of buying a finished toy. The pieces are simple; what you build from them is up to you.

## How it works

Two kinds of signal travel along the cables. **Audio** is the sound itself. **Control** signals (in hardware, *control voltage* or **CV**) are not heard; they turn other modules' knobs for you.

<figure class="g-fig">
<svg viewBox="0 0 640 280" role="img" aria-label="Diagram: audio flows from an oscillator through a filter and an amplifier to the output. An LFO sends a control signal to the filter's cutoff, and an envelope, triggered by a gate, sends a control signal to the amplifier.">
<path class="ink" d="M30 26 H70" stroke-width="2" fill="none"/>
<text class="ink" font-size="12" x="78" y="30">audio</text>
<path class="acc" d="M150 26 H190" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
<text class="acc" font-size="12" x="198" y="30">control (CV)</text>
<rect class="panel" x="30" y="60" width="120" height="60" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="90" y="95" text-anchor="middle">Oscillator</text>
<rect class="panel" x="200" y="60" width="120" height="60" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="260" y="95" text-anchor="middle">Filter</text>
<rect class="panel" x="370" y="60" width="120" height="60" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="430" y="95" text-anchor="middle">Amp (VCA)</text>
<rect class="panel" x="530" y="60" width="90" height="60" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="575" y="95" text-anchor="middle">Out</text>
<path class="ink" d="M150 90 H192 M320 90 H362 M490 90 H522" stroke-width="2" fill="none"/>
<path class="ink" d="M192 85 L200 90 L192 95 Z M362 85 L370 90 L362 95 Z M522 85 L530 90 L522 95 Z"/>
<rect class="panel" x="30" y="190" width="120" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="90" y="220" text-anchor="middle">LFO</text>
<rect class="panel" x="370" y="190" width="120" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="430" y="220" text-anchor="middle">Envelope</text>
<rect class="panel" x="530" y="190" width="90" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="575" y="220" text-anchor="middle">Gate</text>
<path class="acc" d="M150 215 C 220 215 260 175 260 130" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
<path class="acc" d="M255 132 L260 122 L265 132 Z"/>
<path class="acc" d="M430 190 V130" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
<path class="acc" d="M425 132 L430 122 L435 132 Z"/>
<path class="acc" d="M530 215 H500" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
<path class="acc" d="M502 210 L492 215 L502 220 Z"/>
<text class="dim" font-size="12" x="268" y="168">sweeps cutoff</text>
<text class="dim" font-size="12" x="438" y="162">opens per note</text>
<text class="dim" font-size="12" x="30" y="266">Same parts, different cables: a different instrument.</text>
</svg>
<figcaption>Audio (solid) flows left to right; control signals (dashed) move the filter and the volume automatically.</figcaption>
</figure>

This simple patch is the classic synth voice: an oscillator makes a tone, a filter shapes its brightness, and an amplifier (**VCA**) shapes its volume. An **LFO** slowly sweeps the filter, and an **envelope**, fired by a **gate** each time a note starts, opens the amplifier so you hear separate notes rather than a constant drone. Move one cable and the instrument changes: send the LFO to the oscillator's pitch instead, and you get vibrato.

Because control signals are just numbers changing over time, almost anything can drive anything else. A random source can pick notes, a sequencer can open a filter on certain steps, and in visual programming environments a camera, a game controller or a weather feed can become a control signal too.

## The main kinds

- **Virtual modular racks** imitate hardware modular synths, often the Eurorack format, with panels, knobs, jacks and wobbly cables. Many hardware modules have faithful software versions.
- **Visual programming languages** such as Max and Pure Data use boxes and lines on a blank canvas. They can make sound, but also process MIDI, video, sensors and network data.
- **Instrument-building toolkits** let you design synths and effects from blocks and then play them like normal plugins.
- **Modular hosts and plugin patchers** connect whole plugins or apps together with cables.
- **VR and tablet patching** environments let you patch with your hands in space or on a touchscreen.

## A short history

Modular synthesizers appeared in the 1960s, from Robert Moog and Don Buchla, as cabinets of modules connected with patch cables; Wendy Carlos's *Switched-On Bach* (1968) brought the sound to a wide audience. In 1985 Miller Puckette began the program that became **Max** at IRCAM in Paris, and in 1996 he released the open-source **Pure Data**. Native Instruments' first product, Generator (1996), grew into Reaktor. Doepfer's Eurorack format (1996) later revived hardware modular, and VCV Rack (2017) made a free virtual Eurorack widely available.

## Common beginner mistakes

- **Starting with a huge patch.** Begin with oscillator → filter → amp → output and grow from there.
- **No VCA, constant drone.** If your patch never stops sounding, add an envelope and amplifier.
- **Too loud.** Feedback and self-oscillating filters can get very loud; keep a limiter on the output and your volume low.
- **Not saving versions.** A patch can change beyond recognition in minutes. Save often under new names.
