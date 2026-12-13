---
path: utilities/routing
title: Routing
summary: >-
  Routing tools are the cables inside your computer: they carry audio and MIDI from one app or device to
  another, so programs that were never designed to talk can work together.
read_min: 7
demos:
  - id: send
    caption: >-
      This is routing inside one program: several parts share a single reverb through sends. Raise each
      part's send and listen to it move into the shared space. Routing utilities do the same between apps.
key_terms:
  - term: Signal flow
    plain: The path a sound takes from where it starts (a mic, a synth, an app) to where you hear it.
  - term: Virtual audio device
    plain: >-
      A pretend sound card made of software. Apps see it as a normal input or output, but it just passes
      audio to another app.
  - term: Bus
    plain: A shared path that several sounds are sent into, so they can be processed or recorded together.
  - term: MIDI
    plain: >-
      A standard (1983) for sending note and control messages between instruments and computers. It carries
      instructions, not sound.
  - term: Latency
    plain: The small delay added as audio passes through software and hardware. Too much and playing live feels sluggish.
  - term: Clock / sync
    plain: >-
      A shared timing signal so that devices play at the same tempo and digital audio devices sample at the
      same moment.
benefits:
  - title: Record anything your computer plays
    text: >-
      Capture a browser tab, a video call or an app that has no export button, straight into your DAW.
  - title: Make apps work as one setup
    text: >-
      Send MIDI from one program to a synth in another, or feed one app's output into another's effects.
  - title: Fix "it doesn't see my device" problems
    text: >-
      Routers can merge, split, rename and filter MIDI and audio ports, so awkward hardware shows up where
      you need it.
  - title: Streaming and remote sessions
    text: >-
      Build separate mixes for your stream, your headphones and a call, without changing cables.
famous:
  - artist: The Beatles
    song: Tomorrow Never Knows
    year: 1966
    what: >-
      Eight tape loops played on machines in different rooms at EMI's studios were routed to the Studio Three
      desk and "played" live on the faders. The swooping seagull-like sounds throughout are those loops.
    source: https://en.wikipedia.org/wiki/Tomorrow_Never_Knows
  - artist: Fripp & Eno
    song: The Heavenly Music Corporation
    year: 1973
    what: >-
      Two reel-to-reel tape recorders side by side: the second played back what the first recorded and fed
      it back in, turning Robert Fripp's guitar into slowly building layers. Listen to the long, overlapping drones.
    source: https://en.wikipedia.org/wiki/(No_Pussyfooting)
  - artist: Brian Eno
    song: Discreet Music
    year: 1975
    what: >-
      A synthesiser's two looping phrases were routed through a graphic equaliser and an echo unit, then into
      a tape loop between two machines. The piece is the sound of that routing left to run.
    source: https://en.wikipedia.org/wiki/Discreet_Music
  - artist: New Order
    song: Blue Monday
    year: 1983
    what: >-
      Made just before MIDI was common, so engineer Martin Usher built a circuit to keep the synths and the
      Oberheim DMX drum machine in sync. The steady sequenced bass and drums are the result.
    source: https://en.wikipedia.org/wiki/Blue_Monday_(New_Order_song)
genres:
  - name: Live streaming and podcasting
    how: Virtual devices split a DAW, music, guests and system sounds into separate mixes for the stream and the host.
  - name: Electronic live sets
    how: MIDI routing connects controllers, hardware synths and software so one clock drives the whole rig.
  - name: Experimental and ambient
    how: Feedback loops and unusual chains between apps are part of the sound, as in the tape systems of the 1970s.
  - name: Broadcast, theatre and installations
    how: Audio-over-network systems carry many channels between rooms and buildings over ordinary network cable.
try_this:
  - Open your DAW and find its audio input and output settings; note which device it uses.
  - Install a free virtual audio device for your operating system and choose it as the output of a browser or media player.
  - In your DAW, choose the same virtual device as an input on a new audio track and arm it to record.
  - Play something in the browser and record a few seconds. Lower the browser's volume and watch the level change in the DAW.
  - For MIDI, create a virtual MIDI port, send notes into it from one app and pick it as the input of a synth in another.
choosing:
  - Check your operating system first; routing tools are often specific to macOS, Windows or Linux.
  - Decide whether you need audio, MIDI or both; many tools do only one.
  - Look at how many channels you need (a stereo pair, or many separate tracks).
  - For live playing, look for low added latency and a clear way to set buffer size.
  - Simple "virtual cable" tools are easier to learn than full routing matrices; start small.
further:
  - label: MIDI — Wikipedia
    url: https://en.wikipedia.org/wiki/MIDI
    kind: article
    note: The history of the 1983 standard, what its messages carry and how devices are chained.
  - label: JACK Audio Connection Kit — Wikipedia
    url: https://en.wikipedia.org/wiki/JACK_Audio_Connection_Kit
    kind: article
    note: A long-standing open-source system for routing audio and MIDI between programs.
  - label: PipeWire
    url: https://pipewire.org
    kind: docs
    note: The modern Linux audio and video server, with notes on how it routes streams between apps.
  - label: Aux-send — Wikipedia
    url: https://en.wikipedia.org/wiki/Aux-send
    kind: article
    note: How sends and buses work on a mixing desk, the same idea DAWs and routers copy.
  - label: Patch cable — Wikipedia
    url: https://en.wikipedia.org/wiki/Patch_cable
    kind: article
    note: The physical ancestor of software routing, from telephone exchanges to patch bays.
  - label: MIDI 2.0 — MIDI Association
    url: https://midi.org/midi-2-0
    kind: docs
    note: What changed in the 2020 update to MIDI, from the organisation that maintains it.
---

## What it is

Routing means deciding where a signal goes. In a studio full of hardware, you do this with cables and a patch bay: the synth goes into the mixer, the mixer goes into the recorder. On a computer, most of those cables are invisible, and each program usually only talks to the sound card. Routing utilities add the missing cables.

An everyday comparison is plumbing. Each app is a tap or a sink; a routing tool is the set of pipes and valves that lets water from one go into another, split into two, or join with a third.

## How it works

Most routing tools create **virtual devices**. To your apps, a virtual device looks like a normal audio interface or MIDI port. Anything sent to it comes straight out the other side, into whichever app is listening.

There are two kinds of signal to route:

- **Audio**: the sound itself, as a stream of samples. Routing audio lets you record a browser into a DAW or add effects to a video call.
- **MIDI**: instructions such as "play C4 at this velocity" or "turn the filter knob". Routing MIDI lets a keyboard or a sequencer in one app play a synth in another, or lets you remap messages on the way.

<figure class="g-fig">
<svg viewBox="0 0 640 240" role="img" aria-label="Diagram: two rows of signal flow. In the audio row, a browser or app sends sound through a virtual cable into a DAW input. In the MIDI row, a keyboard sends notes through a MIDI router into a synth app.">
<text class="dim" font-size="13" x="20" y="34">Audio</text>
<rect class="panel" x="20" y="44" width="150" height="52" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="95" y="75" text-anchor="middle">Browser or app</text>
<rect class="acc-fill" x="245" y="44" width="150" height="52" rx="8"/>
<rect class="acc" fill="none" x="245" y="44" width="150" height="52" rx="8" stroke-width="2"/>
<text class="ink" font-size="14" x="320" y="75" text-anchor="middle">Virtual cable</text>
<rect class="panel" x="470" y="44" width="150" height="52" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="545" y="75" text-anchor="middle">DAW input</text>
<line class="ink" x1="170" y1="70" x2="235" y2="70" stroke-width="2"/>
<path class="ink" d="M245,70 L234,64 L234,76 Z"/>
<line class="ink" x1="395" y1="70" x2="460" y2="70" stroke-width="2"/>
<path class="ink" d="M470,70 L459,64 L459,76 Z"/>
<text class="dim" font-size="13" x="20" y="130">MIDI</text>
<rect class="panel" x="20" y="140" width="150" height="52" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="95" y="171" text-anchor="middle">Keyboard</text>
<rect class="acc-fill" x="245" y="140" width="150" height="52" rx="8"/>
<rect class="acc" fill="none" x="245" y="140" width="150" height="52" rx="8" stroke-width="2"/>
<text class="ink" font-size="14" x="320" y="171" text-anchor="middle">MIDI router</text>
<rect class="panel" x="470" y="140" width="150" height="52" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="545" y="171" text-anchor="middle">Synth app</text>
<line class="ink" x1="170" y1="166" x2="235" y2="166" stroke-width="2" stroke-dasharray="6 4"/>
<path class="ink" d="M245,166 L234,160 L234,172 Z"/>
<line class="ink" x1="395" y1="166" x2="460" y2="166" stroke-width="2" stroke-dasharray="6 4"/>
<path class="ink" d="M470,166 L459,160 L459,172 Z"/>
<text class="dim" font-size="13" x="320" y="224" text-anchor="middle">Solid line: sound. Dashed line: instructions (notes, knobs).</text>
</svg>
<figcaption>A routing tool sits in the middle, like a cable you can plug in anywhere inside the computer.</figcaption>
</figure>

## The main kinds

- **Virtual audio cables**: the simplest tools. One app plays into the cable; another records from it.
- **Audio routers and mixers**: a grid (often called a matrix) where you connect any input to any output and set levels, building several mixes at once.
- **MIDI routers and translators**: create virtual MIDI ports, merge several controllers, and transform messages (for example, turn a pedal press into a "next song" command).
- **System audio servers**: on Linux, systems such as JACK and PipeWire handle routing for the whole computer.
- **Audio over network**: send many channels between computers over an ordinary network cable, common in live venues and broadcast.

## A short history

Studios have always been about routing. In 1966 the Beatles' engineers ran tape loops from machines all over EMI's building into one mixing desk for "Tomorrow Never Knows". Brian Eno's tape-loop systems of the 1970s were, in effect, routing diagrams turned into music. Synchronising machines was its own struggle until MIDI was demonstrated in 1983, connecting a Sequential Prophet-600 and a Roland Jupiter-6. On computers, JACK (first released in the early 2000s) made app-to-app routing practical on Linux, and similar tools followed for macOS and Windows.

## Common mistakes

- **Feedback loops.** If an app's output is routed back into its own input, you get a loud howl. Turn your speakers down before you experiment.
- **Mismatched sample rates.** If the virtual device runs at 48 kHz and your DAW at 44.1 kHz, you may hear clicks or pitch problems. Set both to the same rate.
- **Doubling the sound.** If you hear an echo, you're probably monitoring the same signal twice (once directly, once through the DAW). Mute one path.
- **Forgetting to switch back.** After a session, reset your system output to your speakers or headphones, or other apps will seem silent.
