---
path: workstations/plugin-hosts
title: Plugin hosts
summary: >-
  A plugin host is a small, focused program for loading software instruments and effects, chaining them together and playing them live, without a full DAW.
read_min: 7
demos:
  - id: fx-chain
    caption: >-
      Switch effects on and off, then change their order. This is the core job of a plugin host: running a chain of plugins and deciding what feeds what.
  - id: layers
    caption: >-
      Toggle each layer on and off. Keyboard players often use a host to stack two or three instruments under one key like this, then save it as a preset for one song.
key_terms:
  - term: Plugin
    plain: A piece of software that adds an instrument or effect to a host program, like an app inside an app.
  - term: Plugin format
    plain: The standard a plugin is built for, such as VST3, AU (Apple), AAX (Pro Tools) or CLAP. The host must support it.
  - term: Chain
    plain: Plugins connected one after another, so the sound passes through each in order.
  - term: Split and layer
    plain: A split gives different sounds to different parts of the keyboard; a layer plays two or more sounds from the same key.
  - term: Rackspace, scene or patch
    plain: A saved setup of plugins and settings, usually one per song, that you can switch to instantly.
  - term: Buffer size
    plain: How much audio the computer processes at once. Smaller means less delay, but needs more computer power.
benefits:
  - title: Plugins on stage
    text: Play your software instruments live with a keyboard, guitar or mic, without opening a full DAW session.
  - title: Instant song changes
    text: Each song gets its own setup, and you can jump between them with one button or a foot pedal.
  - title: Light and stable
    text: A host does fewer things than a DAW, so it uses less computer power and has less to go wrong in a show.
  - title: Plugins anywhere
    text: Some hosts run inside a DAW or on another computer, so you can use plugins the DAW itself doesn't support.
famous:
  - artist: Nine Inch Nails
    song: 2008 tour
    year: 2008
    what: >-
      MainStage generated all the guitar sounds and effects, the keyboard sounds and Trent Reznor's vocal effects on stage, as their tech Mat Mitchell described to Mix.
    source: https://www.mixonline.com/technology/nine-inch-nails-mainstage-tech-mat-mitchell-interview-378158
  - artist: Kaiser Chiefs
    song: Live keyboard rig
    year: 2013
    what: >-
      Keyboardist Nick "Peanut" Baines' sounds all came from a laptop running MainStage, with two laptops running identical sets as a backup.
    source: https://www.soundonsound.com/people/roger-lyons-kaiser-chiefs-midi-tech
  - artist: Bring Me The Horizon
    song: Live keys and samples
    what: >-
      Jordan Fish built his live rig around MainStage, playing software instruments from two controller keyboards and firing studio samples from a pad controller.
    source: https://www.musicradar.com/news/bring-me-the-horizon-keys-synths-jordan-fish
  - artist: The Security Project
    song: Live front-of-house mix
    what: >-
      Engineer Robert Frazza ran his live mixing plugins in Gig Performer on tour, showing that hosts are used for mixing as well as for playing instruments.
    source: https://www.mixonline.com/the-wire/robert-frazza-at-foh-around-the-world-with-gig-performer
genres:
  - name: Touring pop and rock
    how: Keyboard players recreate studio synth and sample sounds live, one saved setup per song.
  - name: Worship and function bands
    how: Long sets with many songs, switched quickly from a laptop or tablet.
  - name: Guitar and vocal rigs
    how: Amp simulators and vocal effects running live instead of pedals and racks.
  - name: Sound design and experimentation
    how: Odd chains and parallel routings that are awkward to build inside a normal DAW.
try_this:
  - Install a free host (for example Carla on Linux, Mac or Windows, or the free tier of another host) and one free synth plugin.
  - Load the synth, connect a USB keyboard or use the on-screen keys, and play a few notes.
  - Add a free delay and a free reverb after the synth, then swap their order and listen to the difference.
  - Save the setup as "Song 1". Make a second setup with a different sound and save it as "Song 2".
  - Switch between the two setups while holding a note and notice how quickly (or slowly) the change happens.
choosing:
  - Check that it supports the plugin formats you own (VST3, AU, CLAP) and runs on your computer or tablet.
  - For live use, look at how songs and setlists are organised and how fast it switches between them.
  - Check how it handles MIDI controllers, foot switches and keyboard splits.
  - Try it with your own plugins and your normal buffer size to see how much computer power it uses.
  - Decide whether you need it as a standalone app, as a plugin inside your DAW, or both.
further:
  - label: Audio plug-in — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_plug-in
    kind: article
    note: What plugins are, and the main formats that hosts load.
  - label: Virtual Studio Technology — Wikipedia
    url: https://en.wikipedia.org/wiki/Virtual_Studio_Technology
    kind: article
    note: The history of the VST format, which made third-party plugins common.
  - label: MainStage User Guide (Apple)
    url: https://support.apple.com/guide/mainstage/welcome/mac
    kind: docs
    note: The manual for one live host; its chapters on patches, sets and splits explain ideas every host shares.
  - label: Carla (KXStudio)
    url: https://kx.studio/Applications:Carla
    kind: tool
    note: An open-source host with a patchbay view, handy for seeing how plugins connect.
  - label: Gig Performer — Wikipedia
    url: https://en.wikipedia.org/wiki/Gig_Performer
    kind: article
    note: A short overview of a live host built around rackspaces.
  - label: "Roger Lyons: Kaiser Chiefs MIDI Tech (Sound On Sound)"
    url: https://www.soundonsound.com/people/roger-lyons-kaiser-chiefs-midi-tech
    kind: article
    note: A detailed look at a touring rig built around a plugin host, including its backups.
---

## What a plugin host is

A **plugin** is a software instrument or effect, such as a synth, a piano, an amp simulator or a reverb. Plugins can't run on their own; they need a **host** program to load them. Every DAW is a host, but a DAW also records, edits and arranges songs.

A **plugin host** does only the hosting part. It loads plugins, connects them in chains, lets you play them from a keyboard or guitar, and saves the whole setup so you can recall it later. Think of it as a pedalboard and keyboard rack for software, without the recording studio around it.

## How it works

You start with an input: a MIDI keyboard for instruments, or a guitar or microphone through an audio interface. The host passes that signal into a **chain** of plugins and sends the result to your speakers.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: a keyboard sends MIDI into a plugin host. Inside the host, Song 1 is selected from three saved songs, and its chain runs from a synth to a delay to a reverb before the sound goes out to the speakers.">
<rect class="panel" x="20" y="100" width="84" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="13" x="62" y="130" text-anchor="middle">Keyboard</text>
<path class="ink" d="M104 125 H124" stroke-width="1.5" fill="none"/>
<path class="ink" d="M122 120 L130 125 L122 130 Z"/>
<text class="dim" font-size="12" x="116" y="94" text-anchor="middle">MIDI</text>
<rect class="panel" x="132" y="30" width="380" height="200" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="147" y="54">Plugin host</text>
<rect class="acc-fill" x="147" y="68" width="74" height="28" rx="4"/>
<text class="ink" font-size="12" x="184" y="87" text-anchor="middle">Song 1</text>
<rect class="panel" x="229" y="68" width="74" height="28" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="266" y="87" text-anchor="middle">Song 2</text>
<rect class="panel" x="311" y="68" width="74" height="28" rx="4" stroke-width="1.5"/>
<text class="dim" font-size="12" x="348" y="87" text-anchor="middle">Song 3</text>
<rect class="panel" x="147" y="122" width="90" height="48" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="13" x="192" y="151" text-anchor="middle">Synth</text>
<path class="acc" d="M237 146 H262" stroke-width="2" fill="none"/>
<path class="acc" d="M260 141 L268 146 L260 151 Z"/>
<rect class="panel" x="270" y="122" width="90" height="48" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="13" x="315" y="151" text-anchor="middle">Delay</text>
<path class="acc" d="M360 146 H385" stroke-width="2" fill="none"/>
<path class="acc" d="M383 141 L391 146 L383 151 Z"/>
<rect class="panel" x="393" y="122" width="100" height="48" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="13" x="443" y="151" text-anchor="middle">Reverb</text>
<text class="dim" font-size="12" x="147" y="206">Each song recalls its own plugins and settings.</text>
<path class="acc" d="M512 146 H532" stroke-width="2" fill="none"/>
<path class="acc" d="M530 141 L538 146 L530 151 Z"/>
<rect class="panel" x="540" y="121" width="84" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="13" x="582" y="151" text-anchor="middle">Speakers</text>
</svg>
<figcaption>A host loads a chain of plugins for each song and lets you switch between saved setups while you play.</figcaption>
</figure>

Order matters: a delay before a reverb sounds different from a reverb before a delay. Most hosts also let you split the signal and run chains side by side, or **layer** several instruments so one key plays a piano and a string pad together.

The setup for one song is saved as a **rackspace**, **scene** or **patch** (the name depends on the host). A list of these becomes your **setlist**. On stage you step through it with a button, a foot switch or a program change from your keyboard.

Hosts are not only for live shows. In the studio, a host can hold a favourite chain of effects that you reuse in every DAW, or let you run an old plugin that your current DAW no longer supports.

## The main kinds

- **Live performance hosts** are designed around songs, setlists, keyboard splits and quick, glitch-free switching.
- **Plugin-chainer plugins** run *inside* your DAW as a single plugin and hold a whole chain or patchbay, so you can save and move complex setups as one unit.
- **Network and remote hosts** run plugins on another computer and stream the audio back.
- **Tablet hosts** on iPad combine apps and audio plugins (AUv3) into one mixer-style setup.

## A short history

Plugins became common after Steinberg introduced the **VST** format in 1996, followed by Apple's **Audio Units** and Avid's **AAX**. At first the only hosts were DAWs, which are built for recording rather than for playing live. Musicians then wanted something simpler and safer on stage, and dedicated hosts appeared. Apple included MainStage with Logic Studio from 2007, and other live hosts followed on Windows and Mac. In 2022 the open **CLAP** format, from Bitwig and u-he, added another option that many newer hosts support.

## Common beginner mistakes

- **Trusting a new setup on stage.** Rehearse every song switch at the real volume before a show.
- **Too small a buffer.** If you hear clicks, raise the buffer size a step; a tiny delay is better than crackles.
- **Leaving Wi-Fi, updates and notifications on.** Turn them off on a performance computer.
- **No backup.** Keep a copy of your setlist, and ideally a second computer or a simple fallback sound.
