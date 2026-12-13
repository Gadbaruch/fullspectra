---
path: workstations/browser-daws
title: Browser DAWs
summary: >-
  Browser DAWs are full music studios that open in a web page: nothing to install, projects saved online, and easy to share or make music with friends.
read_min: 7
demos:
  - id: tiny-daw
    caption: >-
      This little four-track studio runs entirely in your browser, the same way a browser DAW does. Press play, then mute and solo tracks and move the volumes.
  - id: web-audio-code
    caption: >-
      Run the snippet and look at the code. A few lines of the browser's built-in Web Audio API make a sound with no plugin and no download; browser DAWs are built from the same parts.
key_terms:
  - term: Web Audio API
    plain: The sound engine built into modern browsers. It lets a web page make, mix and process audio on your own computer.
  - term: Cloud project
    plain: A song saved on the service's servers instead of your hard drive, so you can open it from any device.
  - term: Collaboration
    plain: Several people working on the same project, sometimes at the same moment, each from their own computer.
  - term: Latency
    plain: The delay between pressing a key and hearing it. Browsers add a little, so a wired audio interface helps when recording.
  - term: Web MIDI
    plain: A browser feature that lets a web page receive notes from a USB keyboard or controller. Not every browser supports it.
  - term: Offline mode
    plain: Whether the studio still works without an internet connection. Many browser DAWs need to be online to load and save.
benefits:
  - title: Start in seconds
    text: Open a link and you are making music. Good for school computers, Chromebooks and borrowed laptops.
  - title: Work from anywhere
    text: Projects live online, so you can start on one computer and carry on from another, or from a phone app.
  - title: Make music together
    text: Invite a friend into the project and hear their changes, without emailing files back and forth.
  - title: Low cost to try
    text: Many browser DAWs are free or have a free tier, which makes them an easy first step.
famous:
  - artist: Luh Tyler
    song: Back Flippin'
    year: 2023
    what: >-
      The rapper told Rolling Stone that this song was recorded and made in BandLab, a free studio that runs in the browser and on phones.
    source: https://en.wikipedia.org/wiki/BandLab
  - artist: d4vd
    song: Romantic Homicide
    year: 2022
    what: >-
      d4vd has said his early songs were produced in BandLab. Listen to how intimate and simple the arrangement is, built around voice and guitar.
    source: https://en.wikipedia.org/wiki/D4vd
  - artist: d4vd
    song: Here with Me
    year: 2022
    what: >-
      Another early release from the period when his songs were made in BandLab. Notice the soft, close-up vocal sound.
    source: https://en.wikipedia.org/wiki/D4vd
genres:
  - name: Bedroom pop and rap
    how: Vocals recorded on a phone or cheap mic and built into a song in a free online studio.
  - name: Music education
    how: Classes use browser studios on shared computers, so every student can open the same project.
  - name: Chiptune and game jams
    how: Small browser tools for quick melodies and loops that can be shared as a link.
  - name: Podcasts
    how: Recording and editing voices online, often with remote guests.
try_this:
  - Open a free browser DAW in Chrome, Edge or Firefox and create an account if it asks for one.
  - Start a new project, set the tempo to 90 BPM, and pick a drum loop from the built-in library.
  - Add an instrument track and play a simple bassline with your computer keyboard over four bars.
  - Plug in headphones and record yourself humming or speaking over the loop with your laptop microphone.
  - Share the project link with a friend and ask them to add one part, then listen to the new version.
choosing:
  - Check which browsers it supports and whether it works on your device, including tablets and Chromebooks.
  - Read how it handles your projects. Can you export WAV files and stems, and what happens if the service shuts down?
  - Look at what the free tier includes, such as track limits, sound libraries and how many projects you can keep.
  - If you will record vocals or guitar, check that it supports an audio interface and has latency settings.
  - If collaboration matters, check whether it is real-time or turn-by-turn.
further:
  - label: Web Audio API — MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
    kind: docs
    note: The reference for the browser sound engine, with simple examples to try.
  - label: Web Audio API — Wikipedia
    url: https://en.wikipedia.org/wiki/Web_Audio_API
    kind: article
    note: A short history of how browsers learned to make sound.
  - label: BandLab — Wikipedia
    url: https://en.wikipedia.org/wiki/BandLab
    kind: article
    note: How one large online studio grew, and some artists who started there.
  - label: Chrome Music Lab
    url: https://musiclab.chromeexperiments.com/
    kind: tool
    note: Playful browser experiments for rhythm, melody and sound, made for learning.
  - label: Learning Music (Ableton)
    url: https://learningmusic.ableton.com/
    kind: course
    note: A free browser course on beats, chords and song structure.
  - label: openDAW
    url: https://opendaw.org/
    kind: tool
    note: An open-source studio that runs in the browser, useful for seeing how such a project is built.
---

## What a browser DAW is

A **DAW** (digital audio workstation) is the program where songs are recorded, arranged and mixed. A **browser DAW** is the same idea delivered as a web page. You open a link in Chrome, Edge, Firefox or Safari, and a studio appears: tracks, a timeline, instruments, effects and a mixer.

It is a bit like the difference between installing a word processor and opening an online document. The tools are similar; what changes is where the work is stored and how easily you can share it.

## How it works

Modern browsers include a sound engine called the **Web Audio API**. It lets a web page create sounds, play samples and run effects like EQ and reverb directly on your computer. The DAW's interface is a web page on top of that engine.

Your project, recordings and settings are usually saved on the service's servers (**the cloud**). That is what lets you open the same song from another computer, or invite someone else into it.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: a browser window contains the studio interface and, underneath it, the Web Audio engine that makes sound on your computer. The browser saves and loads the project from cloud storage, which a friend's browser and a phone app can also open.">
<rect class="panel" x="20" y="30" width="360" height="200" rx="8" stroke-width="1.5"/>
<line class="dim" x1="20" y1="54" x2="380" y2="54" stroke-width="1.5" fill="none"/>
<circle class="dim" cx="36" cy="42" r="4"/>
<circle class="dim" cx="50" cy="42" r="4"/>
<circle class="dim" cx="64" cy="42" r="4"/>
<text class="dim" font-size="12" x="82" y="47">studio.example/project</text>
<rect class="panel" x="40" y="70" width="320" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="200" y="100" text-anchor="middle">Interface: tracks, mixer</text>
<path class="ink" d="M200 120 V144" stroke-width="1.5" fill="none"/>
<path class="ink" d="M195 142 L200 150 L205 142 Z"/>
<rect class="acc-fill" x="40" y="152" width="320" height="58" rx="6"/>
<text class="ink" font-size="14" x="200" y="177" text-anchor="middle">Web Audio engine</text>
<text class="dim" font-size="12" x="200" y="197" text-anchor="middle">sound is made on your computer</text>
<path class="acc" d="M388 80 H432" stroke-width="2" fill="none"/>
<path class="acc" d="M430 75 L438 80 L430 85 Z"/>
<path class="acc" d="M390 75 L382 80 L390 85 Z"/>
<text class="dim" font-size="12" x="410" y="104" text-anchor="middle">save</text>
<text class="dim" font-size="12" x="410" y="120" text-anchor="middle">load</text>
<rect class="panel" x="440" y="44" width="180" height="70" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="530" y="74" text-anchor="middle">Cloud</text>
<text class="dim" font-size="12" x="530" y="94" text-anchor="middle">project + recordings</text>
<path class="ink" d="M485 114 V146 M575 114 V146" stroke-width="1.5" fill="none"/>
<rect class="panel" x="440" y="148" width="88" height="52" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="12" x="484" y="170" text-anchor="middle">Friend's</text>
<text class="ink" font-size="12" x="484" y="188" text-anchor="middle">browser</text>
<rect class="panel" x="532" y="148" width="88" height="52" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="12" x="576" y="170" text-anchor="middle">Phone</text>
<text class="ink" font-size="12" x="576" y="188" text-anchor="middle">app</text>
<text class="dim" font-size="12" x="20" y="250">Nothing to install: open a link and the studio loads.</text>
</svg>
<figcaption>The sound is made by your own browser; the cloud keeps the project so other people and devices can open it.</figcaption>
</figure>

Because the sound is made on your machine, a slow computer can still struggle with many tracks. And because the browser sits between you and your audio hardware, there is usually a little more **latency** (delay) than in an installed DAW. For writing and mixing this rarely matters; for recording, headphones and an audio interface help.

Many browser studios also have a phone app that opens the same projects. A common way of working is to catch an idea on the phone, such as a voice memo, a beat or a chord loop, and finish it later on a laptop in the browser. When the song is done, you **export** it: a single mixed file for sharing, or **stems** (one audio file per part) if someone else will mix it in another DAW.

## The main kinds

- **Full online studios** with multitrack recording, loops, instruments and mixing, often paired with a phone app.
- **Collaborative studios** built around working with others, with chat, comments and version history.
- **Small focused tools** for one job, such as a chiptune melody maker or a step sequencer, that share songs as links.
- **Open-source browser DAWs** whose code is public, so anyone can study or host them.

## A short history

Early music tools on the web ran inside browser plugins such as Flash. The **Web Audio API**, developed by browser makers through the W3C during the 2010s, gave pages a proper built-in sound engine, and **Web MIDI** let them talk to keyboards. That made serious studios possible without plugins. Services such as Soundtrap (bought by Spotify in 2017) and BandLab (launched in 2015) grew large user bases, especially in schools and among young artists who started on free tools.

## Common beginner mistakes

- **Recording without headphones.** The microphone picks up the speakers and you get echo.
- **Relying on one service only.** Export WAV files and stems of songs you care about, so they survive if your account or the service changes.
- **Too many tabs.** Other open tabs compete for your computer's power; close them when the studio starts crackling.
- **Using a browser it doesn't support.** Check the help page; some features, like MIDI keyboards, only work in certain browsers.
