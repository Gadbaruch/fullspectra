---
path: effects/channel-strips
title: Channel strips
summary: >-
  A channel strip puts one channel of a mixing desk in a single plugin: preamp, filters, EQ, compressor and gate in a row, so you can shape a whole track in one place.
read_min: 6
demos:
  - id: channel-strip
    caption: >-
      Switch each section on one at a time: first the gain, then the EQ, then the compressor. Listen to how each step changes the sound, and how the order builds a finished track from a raw one.
key_terms:
  - term: Channel
    plain: One vertical strip on a mixing desk, handling one input such as a vocal mic or a snare.
  - term: Preamp (gain / drive)
    plain: The first stage, which brings a quiet signal up to a working level. Pushed harder, it adds colour or grit.
  - term: Filters
    plain: High-pass and low-pass controls that trim the extreme lows and highs before the EQ.
  - term: EQ section
    plain: A few bands (often low, mid, high) for shaping the tone.
  - term: Dynamics section
    plain: A compressor to even out the level and often a gate or expander to cut noise between notes.
  - term: Signal order
    plain: The order of the sections. EQ before compression sounds different from compression before EQ.
  - term: Console emulation
    plain: Software that copies the circuits of a specific hardware desk, including its small colourations.
benefits:
  - title: Everything in one window
    text: Gain, tone and level control on a track without hunting through several plugins.
  - title: A consistent sound
    text: Using the same strip on every track gives a mix a shared character, like recording on one desk.
  - title: A fast workflow
    text: A familiar layout lets you work quickly and focus on listening rather than menus.
  - title: Learn the classic chain
    text: The fixed order teaches you the standard way a track is shaped, one stage after another.
famous:
  - artist: The Beatles
    song: Abbey Road (album)
    year: 1969
    what: >-
      Recorded and mixed on EMI's TG12345, Abbey Road Studios' first solid-state desk, which had EQ and a compressor built into each channel.
    source: https://en.wikipedia.org/wiki/EMI_TG12345
  - artist: Pink Floyd
    song: The Dark Side of the Moon (album)
    year: 1973
    what: >-
      Also recorded at Abbey Road on the TG12345 console.
    source: https://en.wikipedia.org/wiki/EMI_TG12345
  - artist: Peter Gabriel
    song: Intruder
    year: 1980
    what: >-
      Engineer Hugh Padgham used the compressor and noise gate built into each channel of an SSL desk to make the huge, abruptly cut-off drum sound in the intro.
    source: https://www.musicradar.com/features/how-genesis-peter-gabriel-and-phil-collins-stumbled-upon-the-80s-gated-reverb-drum-sound
  - artist: Michael Jackson
    song: Thriller (album)
    year: 1982
    what: >-
      Mixed by Bruce Swedien on a Harrison console.
    source: https://en.wikipedia.org/wiki/Harrison_Audio_Consoles
genres:
  - name: Rock and band recordings
    how: A strip on every channel, like tracking through a large studio console.
  - name: Pop
    how: Quick per-track cleanup and level control before more detailed processing.
  - name: Hip-hop and electronic
    how: Console-style strips add subtle drive and colour to clean, in-the-box sounds.
  - name: Podcasts and broadcast
    how: Filter, EQ, compressor and gate on each voice to keep speech clear and even.
  - name: Live sound
    how: Every desk channel already is a strip; plugins bring the same layout to laptops.
try_this:
  - Put a channel strip on a vocal or drum track. Set everything flat or off.
  - Set the input gain so the meters sit comfortably, not near the top.
  - Turn on the high-pass filter and raise it until the low rumble is gone but the body stays.
  - Use the EQ for one change only, such as a small cut in boxy low mids or a little lift on top.
  - Turn on the compressor and aim for a few dB of gain reduction on the loudest parts. Compare with it bypassed at the same volume.
  - If the strip allows it, swap EQ and compressor order and listen for the difference.
choosing:
  - Decide whether you want a model of a specific console (with its colour) or a clean modern strip.
  - Check that the sections can be bypassed and, ideally, reordered.
  - A sidechain filter on the compressor (so bass doesn't over-trigger it) is very useful.
  - Look at the CPU cost if you plan to use one on every track.
  - A clear input and output meter, and an output trim, make level matching easy.
further:
  - label: Channel strip — Wikipedia
    url: https://en.wikipedia.org/wiki/Channel_strip
    kind: article
    note: What a channel strip is, in hardware and in software.
  - label: Mixing console — Wikipedia
    url: https://en.wikipedia.org/wiki/Mixing_console
    kind: article
    note: How a desk is laid out and what each section of a channel does.
  - label: Choosing channel strip plug-ins — Sound on Sound
    url: https://www.soundonsound.com/techniques/choosing-channel-strip-plug-ins
    kind: article
    note: What counts as a channel strip and why people use them in a DAW.
  - label: 9 benefits of using a channel strip plugin — Native Instruments blog
    url: https://www.native-instruments.com/blogs/blog/channel-strip-plugin
    kind: article
    note: A practical look at the workflow and when a strip helps.
  - label: EMI TG12345 — Wikipedia
    url: https://en.wikipedia.org/wiki/EMI_TG12345
    kind: article
    note: The Abbey Road desk with EQ and compression on every channel, and the records made on it.
  - label: Solid State Logic — Wikipedia
    url: https://en.wikipedia.org/wiki/Solid_State_Logic
    kind: article
    note: The console maker whose 4000 E series put a compressor and gate on every channel.
  - label: Dan Worrall on YouTube
    url: https://www.youtube.com/@DanWorrall
    kind: video
    note: Calm, practical videos on EQ, compression and mixing basics.
---

## What it is

Picture a big studio mixing desk: rows of identical vertical strips covered in knobs, one for each microphone or instrument. Each of those strips is a **channel**, and it contains everything needed to shape one sound: a preamp to set the level, filters and EQ to shape the tone, often a compressor and gate, then a fader to set the volume in the mix.

A channel strip plugin puts one of those channels on a track in your DAW. Instead of loading a separate EQ, compressor and gate, you get them all in one window, in a sensible order.

## How it works

Sound flows through the strip from left to right (or top to bottom), one section after another.

<figure class="g-fig">
<svg viewBox="0 0 640 195" role="img" aria-label="Diagram: a channel strip as a chain of five boxes, left to right: preamp for gain and drive, filters, EQ, dynamics with compressor and gate, and the fader for level and pan. A bracket over EQ and dynamics notes that their order can often be swapped.">
<rect class="panel" x="20" y="70" width="100" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="70" y="100" font-size="14" text-anchor="middle">Preamp</text>
<text class="dim" x="70" y="145" font-size="12" text-anchor="middle">gain, drive</text>
<line class="ink" x1="120" y1="95" x2="143" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="137,90 145,95 137,100"/>
<rect class="panel" x="145" y="70" width="100" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="195" y="100" font-size="14" text-anchor="middle">Filters</text>
<text class="dim" x="195" y="145" font-size="12" text-anchor="middle">high/low-pass</text>
<line class="ink" x1="245" y1="95" x2="268" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="262,90 270,95 262,100"/>
<rect class="panel" x="270" y="70" width="100" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="320" y="100" font-size="14" text-anchor="middle">EQ</text>
<text class="dim" x="320" y="145" font-size="12" text-anchor="middle">bass/mid/treble</text>
<line class="ink" x1="370" y1="95" x2="393" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="387,90 395,95 387,100"/>
<rect class="panel" x="395" y="70" width="100" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="445" y="100" font-size="14" text-anchor="middle">Dynamics</text>
<text class="dim" x="445" y="145" font-size="12" text-anchor="middle">comp + gate</text>
<line class="ink" x1="495" y1="95" x2="518" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="512,90 520,95 512,100"/>
<rect class="panel" x="520" y="70" width="100" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="570" y="100" font-size="14" text-anchor="middle">Fader</text>
<text class="dim" x="570" y="145" font-size="12" text-anchor="middle">level, pan</text>
<path class="acc" fill="none" stroke-width="2" d="M270 55 V45 H495 V55"/>
<text class="acc" x="382" y="35" font-size="13" text-anchor="middle">order often switchable</text>
<text class="dim" x="320" y="178" font-size="13" text-anchor="middle">one strip per track: the whole channel of a mixing desk</text>
</svg>
<figcaption>The usual chain in a channel strip. Each section can be switched on or off, and many strips let you swap the EQ and dynamics.</figcaption>
</figure>

- **Preamp**: sets the level going in. On console models, driving it harder adds a little warmth or grit.
- **Filters**: high-pass and low-pass trim the extremes, such as rumble and hiss.
- **EQ**: a few bands to shape the tone, often low, low-mid, high-mid and high.
- **Dynamics**: a compressor to even out the level, and often a gate or expander to cut noise between notes.
- **Output or fader**: sets the final level, sometimes with pan.

Order matters. If the EQ comes first, boosting the bass makes the compressor work harder on the low end. If the compressor comes first, it reacts to the raw sound and the EQ then shapes the controlled result. Many strips let you switch.

## The main kinds

- **Console models**: copies of famous desks (British and American consoles of the 1960s to 80s), including their subtle colour and their EQ curves.
- **Modern strips**: clean designs built from scratch, often with extra features like sidechain filters, saturation and spectrum displays.
- **Desk-style mixers**: plugins that add console-style colour across many tracks at once, imitating summing through a real desk.

## A short history

Early mixing desks were simple, and tone shaping and compression often came from separate boxes in racks. Over the 1960s desks gained EQ on every channel. EMI's TG12345, Abbey Road Studios' first solid-state desk, went further, with EQ and a compressor built into each channel; the Beatles' Abbey Road was recorded and mixed on it. In 1979 Solid State Logic's 4000 E series became the first desk with a compressor and gate on every channel plus a compressor on the master bus. Large-format consoles from makers such as SSL, Neve, API and Harrison shaped the sound of decades of records, and today their channels are modelled in software so a laptop can have one on every track.

## Common mistakes

- **Turning everything on.** A strip has many sections, but a track may need only one or two. Leave the rest off.
- **Pushing the drive on every track.** A little colour is pleasant; on every channel it stacks up into a muddy, harsh mix.
- **Forgetting gain staging.** If the input is too hot, every section reacts differently from how it was designed. Keep levels moderate.
- **Copying settings between tracks.** A preset is a starting point. Every source needs its own listening.
