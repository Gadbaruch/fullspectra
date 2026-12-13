---
path: effects/stereo-imaging
title: Stereo & imaging
summary: >-
  Stereo and imaging tools decide where each sound sits between your two speakers, how wide the mix feels, and whether it still holds together on one speaker.
read_min: 7
demos:
  - id: stereo
    caption: >-
      Put on headphones and press play. Sweep Pan from left to right, then raise Width and hear the loop open out. Finally turn Width all the way down: that is mono, close to what a single phone speaker plays.
key_terms:
  - term: Panning
    plain: >-
      Placing a sound from left to right by sending more of it to one speaker than the other.
  - term: Stereo width
    plain: >-
      How far the sound spreads beyond the centre. Narrow sounds sit in the middle; wide ones seem to reach past the speakers.
  - term: Mid and side
    plain: >-
      Another way to split stereo. Mid is what both speakers share (the centre); side is what differs between them (the edges).
  - term: Mono compatibility
    plain: >-
      Whether a mix still sounds right when left and right are added together, as on many phones, laptops and club systems.
  - term: Correlation meter
    plain: >-
      A meter that shows how similar left and right are. Near +1 is safe; below 0 means parts will cancel in mono.
  - term: Haas effect
    plain: >-
      If the same sound reaches one ear a few milliseconds earlier, we hear it coming from that side. Many wideners use this trick.
  - term: Binaural and spatial audio
    plain: >-
      Processing that imitates how our head and ears hear direction, so sound can seem to come from behind or above, mainly on headphones.
benefits:
  - title: Gives every part its own place
    text: >-
      Moving a shaker left and a guitar right stops them fighting with the vocal in the centre.
  - title: Makes a mix feel big
    text: >-
      Wider pads, doubled guitars and spread reverbs wrap around the listener while the core stays focused.
  - title: Keeps the centre strong
    text: >-
      Narrowing the low end keeps kick and bass solid, and helps vinyl cutting and mono playback.
  - title: Fixes recordings
    text: >-
      An imager can tame a stereo recording that is too wide or lopsided, or rebalance the centre and edges of a finished mix.
famous:
  - artist: The Beatles
    song: Revolver (album)
    year: 1966
    what: >-
      Ken Townsend at Abbey Road invented artificial double tracking (ADT) in spring 1966 so vocals could be doubled without singing them twice. Most double-tracked vocals on the album were made this way; listen for the thick, slightly phased lead voices.
    source: https://en.wikipedia.org/wiki/Automatic_double_tracking
  - artist: Lou Reed
    song: Street Hassle (album)
    year: 1978
    what: >-
      Described as the first commercially released pop album to use binaural recording, made with microphones in the ears of a dummy head. Listen on headphones for the sense of being in the room.
    source: https://en.wikipedia.org/wiki/Street_Hassle
  - artist: Madonna
    song: The Immaculate Collection (album)
    year: 1990
    what: >-
      Mixed in QSound, a process that places sounds beyond the edges of a normal pair of speakers. Listen for parts that seem to come from outside the speakers.
    source: https://en.wikipedia.org/wiki/QSound
  - artist: Roger Waters
    song: Amused to Death (album)
    year: 1992
    what: >-
      Another QSound album; its sound effects and voices are placed far to the sides and seem to move around the listener.
    source: https://en.wikipedia.org/wiki/QSound
genres:
  - name: Rock and metal
    how: Rhythm guitars recorded twice and panned hard left and right for a wide wall, with vocals and bass in the centre.
  - name: EDM and pop
    how: Very wide synths and effects, with the kick, bass and lead vocal kept narrow so they hit hard on any system.
  - name: Ambient
    how: Pads and textures widened and moved slowly across the field so the sound surrounds the listener.
  - name: Film, games and immersive music
    how: Sounds placed in 3D (including above and behind) for surround and headphone listening.
try_this:
  - Load a loop with several parts, or a short song with separate tracks.
  - Pan the hi-hats or shaker 30% to one side and a second percussion part 30% to the other. Keep kick, bass and lead vocal centred.
  - Put your DAW's stereo width or imager tool on a pad. Raise the width and listen for the pad moving out to the edges.
  - Click your DAW's mono button (or set width to 0 on the master). Listen for anything that gets quieter or thinner.
  - Turn the pad's width back down until it survives in mono, then compare with mono off.
choosing:
  - Decide what you need. A panner moves a sound, a widener spreads one, an imager adjusts a whole mix, and a doubler makes one part sound like two.
  - Look for a correlation meter or a mono check button, so you can see when widening is about to cause problems.
  - Multiband imagers let you keep the bass narrow while widening only the highs. That's useful on full mixes and buses.
  - Some tools work for headphones or room simulation (binaural, virtual mix rooms) and some for 3D formats like Dolby Atmos; check what you'll actually deliver.
  - Compare at the same loudness. Wider often seems louder, which can fool your ears.
further:
  - label: Mid/side deep dive — iZotope
    url: https://www.izotope.com/en/learn/mid-side-deep-dive.html
    kind: article
    note: How mid and side are made from left and right, and what happens when you process them.
  - label: 8 common mistakes in mid/side mixing — iZotope
    url: https://www.izotope.com/en/learn/8-common-mistakes-in-mid-side-mixing.html
    kind: article
    note: The traps to avoid once you start widening and narrowing things.
  - label: Stereo widening techniques — Splice
    url: https://splice.com/blog/stereo-widening-techniques/
    kind: article
    note: Four approaches to width (doubling, delay, modulation and mid/side), with their trade-offs.
  - label: Processing stereo audio files — Sound on Sound
    url: https://www.soundonsound.com/techniques/processing-stereo-audio-files
    kind: article
    note: A deeper technical look at stereo balance, width and phase.
  - label: Precedence (Haas) effect — Wikipedia
    url: https://en.wikipedia.org/wiki/Precedence_effect
    kind: article
    note: Why a tiny delay makes a sound seem to come from one side.
  - label: Stereophonic sound — Wikipedia
    url: https://en.wikipedia.org/wiki/Stereophonic_sound
    kind: article
    note: The history of stereo, from early experiments to modern formats.
  - label: Binaural recording — Wikipedia
    url: https://en.wikipedia.org/wiki/Binaural_recording
    kind: article
    note: How dummy-head recording works and why it needs headphones.
---

## What stereo is

Most music is played back on two speakers, left and right (or the two sides of your headphones). If a sound comes equally from both, you hear it in the middle. If it comes more from one side, it seems to move that way. This picture of where everything sits, from left to right and from narrow to wide, is called the **stereo image**.

It's like a band on a stage. The singer stands in the centre, the guitarist off to one side, the keyboards on the other. The tools in this category let you arrange that stage, make it bigger or smaller, and check that it still works when someone plays it on a single speaker.

## How it works

The simplest tool is the **pan** knob on every channel. It sends more of a sound to one side than the other. Stereo tools go further by looking at the difference between the two sides.

<figure class="g-fig">
<svg viewBox="0 0 640 280" role="img" aria-label="Diagram seen from above: two speakers, L and R, with a listener below. Sounds shared by both speakers sit in the centre and are called Mid; sounds that differ between the speakers sit at the edges and are called Side. A width control adds more or less Side.">
<rect class="panel" x="60" y="30" width="50" height="40" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="85" y="55" text-anchor="middle">L</text>
<rect class="panel" x="530" y="30" width="50" height="40" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="555" y="55" text-anchor="middle">R</text>
<line class="dim" x1="60" y1="110" x2="580" y2="110" stroke-width="1.5"/>
<text class="ink" font-size="14" x="140" y="96" text-anchor="middle">Side</text>
<text class="acc" font-size="14" x="320" y="96" text-anchor="middle">Mid</text>
<text class="ink" font-size="14" x="500" y="96" text-anchor="middle">Side</text>
<circle class="ink" cx="140" cy="110" r="5"/>
<circle class="acc" cx="320" cy="110" r="7"/>
<circle class="ink" cx="500" cy="110" r="5"/>
<text class="dim" font-size="12" x="140" y="135" text-anchor="middle">pads, room, doubles</text>
<text class="dim" font-size="12" x="320" y="135" text-anchor="middle">vocal, kick, bass</text>
<text class="dim" font-size="12" x="500" y="135" text-anchor="middle">pads, room, doubles</text>
<text class="ink" font-size="13" x="140" y="158" text-anchor="middle">Side = L − R</text>
<text class="acc" font-size="13" x="320" y="158" text-anchor="middle">Mid = L + R</text>
<text class="ink" font-size="13" x="500" y="158" text-anchor="middle">Side = L − R</text>
<text class="ink" font-size="14" x="320" y="190" text-anchor="middle">Width</text>
<line class="ink" x1="208" y1="202" x2="432" y2="202" stroke-width="1.5"/>
<polygon class="ink" points="208,196 198,202 208,208"/>
<polygon class="ink" points="432,196 442,202 432,208"/>
<text class="dim" font-size="12" x="320" y="224" text-anchor="middle">more Side = wider; no Side at all = mono</text>
<circle class="panel" cx="320" cy="250" r="16" stroke-width="1.5"/>
<text class="dim" font-size="12" x="320" y="254" text-anchor="middle">you</text>
</svg>
<figcaption>Seen from above: what both speakers share is the Mid (the centre); what differs between them is the Side (the edges). Width tools turn the Side up or down.</figcaption>
</figure>

Wideners create or boost those differences in several ways:

- **Mid/side processing** turns the edges up or down directly, or treats centre and edges with different EQ.
- **Tiny delays** (the Haas effect): a copy delayed by a few milliseconds on one side makes a mono sound seem wide.
- **Doubling**: a slightly detuned or delayed copy panned opposite, imitating a part recorded twice.
- **3D and binaural**: filters that copy how our head and ears hear direction, so sound can seem to come from above or behind on headphones.

## Mono: the thing to check

Many listeners hear music in mono: phone speakers, some Bluetooth speakers, club systems, shop ceilings. In mono, left and right are added together. Anything that was only "side" can shrink or vanish, and widening tricks based on delay can cause a hollow, phasey sound. That's why many tools include a **correlation meter** and a mono button. A wide mix that collapses in mono is a common surprise.

## A short history

Alan Blumlein, an engineer at EMI, patented a stereo recording system in 1931, and stereo records reached homes in the late 1950s. In 1960s studios, engineers experimented boldly: at Abbey Road, Ken Townsend invented artificial double tracking in 1966 so the Beatles could double their vocals without singing twice. Binaural recording, with microphones placed in a dummy head's ears, reached a pop album with Lou Reed's *Street Hassle* in 1978. In the early 1990s, QSound promised sound beyond the speakers on records by Madonna and Roger Waters. Today, formats such as Dolby Atmos, introduced in cinemas in 2012, carry the same ideas into 3D music for headphones and speaker arrays.

## Common mistakes

- **Widening everything.** If every part is wide, nothing is. Contrast between narrow and wide parts is what creates space.
- **Wide bass.** Low frequencies spread across the field can sound weak and cause trouble in mono and on vinyl. Keep the lows centred.
- **Never checking mono.** Flip to mono every so often, especially after adding a widener.
- **Trusting headphones alone.** Headphones exaggerate width. Check on speakers, or on a phone.
- **Fixing a crowded mix with width.** If parts clash, first try panning, volume and EQ. Width is the last touch, not the cure.
