---
path: workstations/full-daws
title: Full DAWs
summary: >-
  A DAW (digital audio workstation) is the program where a whole track gets made: recorded, arranged on a timeline, mixed and exported as a finished file.
read_min: 8
demos:
  - id: tiny-daw
    caption: >-
      Press play, then mute and solo the four tracks one at a time. Listen to how each part has its own job, and how the song only feels complete when they play together.
  - id: stems
    caption: >-
      Solo each stem in turn, then bring them back one by one. This is what a mix engineer hears when they open a finished DAW project.
key_terms:
  - term: Track
    plain: One lane on the timeline that holds one part, such as drums, bass or a vocal.
  - term: Clip (or region)
    plain: A block of audio or MIDI on a track that you can move, copy, cut and loop.
  - term: MIDI
    plain: Notes stored as instructions (which key, how hard, how long) rather than sound. A software instrument turns them into audio.
  - term: Plugin
    plain: An add-on instrument or effect that runs inside the DAW, in formats like VST3, AU or AAX.
  - term: Mixer
    plain: The page of channel strips where you set each track's volume, pan and effects before they all meet at the master.
  - term: Bounce (or export)
    plain: Rendering the finished song, or one part of it, to an audio file such as WAV or MP3.
  - term: Latency
    plain: The small delay between playing a note and hearing it. Lower buffer sizes make it shorter but work the computer harder.
benefits:
  - title: Everything in one place
    text: Recording, writing, editing, mixing and exporting all happen in one project file you can save and reopen.
  - title: Endless undo
    text: Nothing is final. You can try ten versions of a chorus and keep the one that works.
  - title: A whole studio in a laptop
    text: Software instruments and effects replace racks of hardware, so a bedroom setup can finish a release.
  - title: Easy to share
    text: Stems, project files and exports make it simple to hand a song to a collaborator, mixer or label.
famous:
  - artist: Ricky Martin
    song: Livin' la Vida Loca
    year: 1999
    what: >-
      Often cited as the first number-one single made entirely in Pro Tools. Listen to the tight, edited horn and guitar stabs from the first bar.
    source: https://en.wikipedia.org/wiki/Livin%27_la_Vida_Loca
  - artist: Rihanna
    song: Umbrella
    year: 2007
    what: >-
      The drum pattern under the whole song can be rebuilt from a stock GarageBand loop, "Vintage Funk Kit 03". Listen to the opening beat.
    source: https://en.wikipedia.org/wiki/Umbrella_(song)
  - artist: Billie Eilish
    song: When We All Fall Asleep, Where Do We Go?
    year: 2019
    what: >-
      Produced by Finneas in a small bedroom studio using Logic Pro X. Listen to "Bad Guy" for how bare and close a DAW production can sound.
    source: https://en.wikipedia.org/wiki/When_We_All_Fall_Asleep,_Where_Do_We_Go%3F
  - artist: Lil Nas X
    song: Old Town Road
    year: 2018
    what: >-
      YoungKio built the beat in FL Studio around a chopped Nine Inch Nails sample, then sold it online for $30. Listen for the banjo loop and 808 drums.
    source: https://en.wikipedia.org/wiki/Old_Town_Road
  - artist: Kendrick Lamar
    song: Pride
    year: 2017
    what: >-
      Steve Lacy made the beat in GarageBand on his iPhone. Listen to the slow, woozy guitar and keys that open the track.
    source: https://en.wikipedia.org/wiki/Pride_(Kendrick_Lamar_song)
genres:
  - name: Pop
    how: Vocals comped from many takes, tuned, layered and mixed entirely in the box.
  - name: Hip-hop and trap
    how: Beats built from samples and 808s in a pattern or piano-roll view, then arranged into a song.
  - name: Electronic dance music
    how: Long arrangements of loops with automation drawing the builds and drops.
  - name: Rock and singer-songwriter
    how: Multitrack recording of a band or a voice and guitar, then editing and mixing.
  - name: Film and game scoring
    how: Large orchestral templates of sampled instruments, synced to picture.
try_this:
  - Open a free DAW (GarageBand, BandLab, Cakewalk or a trial of any other) and make a new empty project at 120 BPM.
  - Add a software instrument track, choose a drum kit, and draw a four-bar beat in the piano roll.
  - Add a second instrument track with a bass or piano and play or draw a simple part over the same four bars.
  - Copy both clips so they repeat for 16 bars, then mute the bass for the first four bars to make a small intro.
  - Open the mixer, balance the two tracks with the faders, and export the result as a WAV file.
choosing:
  - Try the free version or trial first. Most full DAWs can make the same music; what differs is how the workflow feels to you.
  - Check it runs on your computer and supports the plugin format you plan to use (VST3, AU, AAX or CLAP).
  - Decide what you do most. Recording bands, writing beats, performing live and scoring film each favour different layouts.
  - Look at what your friends, teachers or favourite tutorials use. Shared projects and familiar screenshots make learning faster.
  - Check what is included. Some DAWs come with large sound libraries; others are lean and expect you to add plugins.
further:
  - label: Digital audio workstation — Wikipedia
    url: https://en.wikipedia.org/wiki/Digital_audio_workstation
    kind: article
    note: A plain history of the DAW, from early tape-replacement systems to today's software.
  - label: Learning Music (Ableton)
    url: https://learningmusic.ableton.com/
    kind: course
    note: A free browser course on beats, chords and song structure that works with any DAW.
  - label: MIDI — Wikipedia
    url: https://en.wikipedia.org/wiki/MIDI
    kind: article
    note: What MIDI is, where it came from, and why every DAW speaks it.
  - label: Ardour manual
    url: https://manual.ardour.org/
    kind: docs
    note: The full manual of an open-source DAW; its chapters on tracks, busses and the mixer apply to most DAWs.
  - label: Pro Tools — Wikipedia
    url: https://en.wikipedia.org/wiki/Pro_Tools
    kind: article
    note: How one early system shaped the way studios record and edit.
  - label: Ableton on YouTube
    url: https://www.youtube.com/@Ableton
    kind: video
    note: Short artist sessions and walkthroughs that show a DAW being used to build real tracks.
---

## What a DAW is

A **DAW**, short for *digital audio workstation*, is the program where a song gets built from start to finish. Think of it as a whole recording studio folded into one window: the tape machine, the mixing desk, the rack of effects and a cupboard full of instruments.

You record a voice or guitar into it, play or draw notes for software instruments, arrange everything on a timeline, balance it on a mixer, and finally export a single audio file you can upload or send to a friend.

## How it works

Almost every full DAW is built around the same two views.

The **arrange view** (or timeline) shows time running from left to right, measured in bars. Each horizontal lane is a **track**. On each track sit **clips**: blocks of recorded audio or of MIDI notes. A vertical line called the **playhead** moves across as the song plays.

The **mixer** shows the same tracks as channel strips, like a hardware mixing desk. Each strip has a volume fader, a pan knob and slots for **plugins** (effects such as EQ, compression and reverb). All tracks flow into a **master** channel, which is what you hear and what gets exported.

<figure class="g-fig">
<svg viewBox="0 0 640 280" role="img" aria-label="Diagram: four tracks named Drums, Bass, Keys and Vocal hold clips on a timeline measured in bars, a playhead crosses them, and each track feeds a mixer which sends one signal to the output.">
<text class="dim" font-size="12" x="104" y="30">1</text>
<text class="dim" font-size="12" x="144" y="30">2</text>
<text class="dim" font-size="12" x="184" y="30">3</text>
<text class="dim" font-size="12" x="224" y="30">4</text>
<text class="dim" font-size="12" x="264" y="30">5</text>
<text class="dim" font-size="12" x="304" y="30">6</text>
<text class="dim" font-size="12" x="344" y="30">7</text>
<text class="dim" font-size="12" x="384" y="30">8</text>
<text class="ink" font-size="13" x="20" y="73">Drums</text>
<text class="ink" font-size="13" x="20" y="123">Bass</text>
<text class="ink" font-size="13" x="20" y="173">Keys</text>
<text class="ink" font-size="13" x="20" y="223">Vocal</text>
<rect class="panel" x="100" y="50" width="320" height="36" rx="4" stroke-width="1.5"/>
<rect class="panel" x="140" y="100" width="280" height="36" rx="4" stroke-width="1.5"/>
<rect class="panel" x="180" y="150" width="120" height="36" rx="4" stroke-width="1.5"/>
<rect class="panel" x="340" y="150" width="80" height="36" rx="4" stroke-width="1.5"/>
<rect class="acc-fill" x="220" y="200" width="200" height="36" rx="4"/>
<line class="acc" x1="284" y1="40" x2="284" y2="244" stroke-width="2" fill="none"/>
<path class="ink" d="M425 68 H452 M425 118 H452 M425 168 H452 M425 218 H452" stroke-width="1.5" fill="none"/>
<path class="ink" d="M452 63 L460 68 L452 73 Z M452 113 L460 118 L452 123 Z M452 163 L460 168 L452 173 Z M452 213 L460 218 L452 223 Z"/>
<rect class="panel" x="462" y="50" width="80" height="186" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="502" y="147" text-anchor="middle">Mixer</text>
<path class="ink" d="M542 143 H566" stroke-width="1.5" fill="none"/>
<path class="ink" d="M566 138 L574 143 L566 148 Z"/>
<rect class="panel" x="576" y="123" width="50" height="40" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="13" x="601" y="148" text-anchor="middle">Out</text>
<text class="dim" font-size="12" x="100" y="266">time (bars) →</text>
<text class="acc" font-size="12" x="290" y="266">playhead</text>
</svg>
<figcaption>The arrange view lays clips out in time on tracks; the mixer combines those tracks into one stereo signal.</figcaption>
</figure>

Two kinds of material live on tracks. **Audio** is recorded sound: a waveform you can cut, stretch and fade. **MIDI** is a list of notes. It makes no sound until it reaches a software instrument, which is why you can change a piano part into a synth part after you have played it.

## The main kinds of DAW

Full DAWs can all make a finished record, but they lean in different directions:

- **Linear, studio-style DAWs** put the long timeline first. They suit recording bands, editing vocals and mixing.
- **Clip- and loop-based DAWs** add a grid of short clips you can launch in any order, which suits electronic music and live performance.
- **Pattern-based DAWs** build songs from short patterns placed in a playlist, which many beatmakers find quick.
- **Free and bundled DAWs** come with a computer or tablet, or are open source. They are a good place to learn the basics without spending anything.

## A short history

Before DAWs, songs were recorded on multitrack tape and mixed on large desks. Early computer sequencers of the 1980s handled MIDI only. Through the late 1980s and 1990s, systems such as Pro Tools (1991) brought audio recording and editing onto the computer, and Steinberg's VST standard (1996) let third-party effects and instruments run inside the host. Ableton Live (2001) made clip launching common, and Apple's GarageBand (2004) put a free DAW on every Mac. Today a laptop with a free DAW can produce a chart record, as several songs below show.

## Common beginner mistakes

- **Learning three DAWs at once.** Pick one and stay with it for a few months; the skills carry over later.
- **Adding plugins before writing.** A good idea played on a stock piano beats a weak idea on a thousand presets.
- **Mixing too loud.** Keep the master meter well below the red; you can make it louder at the very end.
- **Never finishing.** Export rough versions often. A finished eight-bar loop teaches more than an endless unfinished project.
- **Ignoring the buffer size.** Use a small buffer while recording and a large one while mixing, so the computer keeps up.
