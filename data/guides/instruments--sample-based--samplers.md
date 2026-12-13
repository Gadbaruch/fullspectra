---
path: instruments/sample-based/samplers
title: Samplers
summary: >-
  A sampler lets you play any recording from a keyboard or pads: one note, a drum hit, a vocal chop or a whole phrase. Here is how mapping, slicing and looping work.
read_min: 7
demos:
  - id: sampler
    caption: >-
      Play the pads in a new order to rebuild the phrase. Turn the pitch knob down and hear everything get slower and deeper at once, then try reverse on a slice.
  - id: velocity
    caption: >-
      Play soft to hard with one sample, then switch on velocity layers and round-robin. Notice how the hits stop sounding identical.
key_terms:
  - term: One-shot
    plain: A sample that plays from start to end once per key press, like a drum hit or a sound effect.
  - term: Root key
    plain: The key where the sample plays at its original pitch and speed.
  - term: Key zone (mapping)
    plain: The range of keys one sample covers. Several zones side by side cover the whole keyboard.
  - term: Velocity layers
    plain: Different recordings for soft and hard playing, chosen by how hard you hit the key.
  - term: Round-robin
    plain: Several takes of the same note, played in turn so repeated notes don't sound identical.
  - term: Warping (time-stretch)
    plain: Making a sample follow your song's tempo without changing its pitch.
benefits:
  - title: Play anything
    text: Your voice, a found sound or a single note from an old record becomes a playable instrument.
  - title: Chop and rearrange
    text: Slicing phrases into pieces and replaying them is the basis of hip hop, house and much pop production.
  - title: Realistic instruments
    text: Carefully mapped multisample libraries respond to your playing like the real thing.
  - title: Fast sound design
    text: Reverse, re-pitch, filter and loop a recording and it turns into a pad, a bass or a texture.
famous:
  - artist: Chipmunk soul
    song: Sped-up soul vocals
    year: 2000s
    what: >-
      Chipmunk soul is a style of hip hop built on old vocal samples played back faster, so the voices sound high and squeaky. Kanye West made it famous on The College Dropout, Late Registration and Graduation, and Just Blaze, RZA and DJ Premier used it early. Listen for a soul singer whose voice is pitched up and looped as the hook.
    source: https://en.wikipedia.org/wiki/Chipmunk_soul
    search: chipmunk soul sample breakdown kanye
  - artist: Chipmunk soul
    song: Sped-up soul vocals
    year: 2000s
    what: >-
      Chipmunk soul is a style of hip hop built on old vocal samples played back faster, so the voices sound high and squeaky. Kanye West made it famous on The College Dropout, Late Registration and Graduation, and Just Blaze, RZA and DJ Premier used it early. Listen for a soul singer whose voice is pitched up and looped as the hook.
    source: https://en.wikipedia.org/wiki/Chipmunk_soul
    search: chipmunk soul sample breakdown kanye
  - artist: Peter Gabriel
    song: Sledgehammer
    year: 1986
    what: >-
      The breathy shakuhachi flute is played from an E-mu sampler and layered with Fairlight CMI sounds; you hear it in the opening and in the solo.
    source: https://en.wikipedia.org/wiki/Sledgehammer_(Peter_Gabriel_song)
  - artist: DJ Shadow
    song: Endtroducing.....
    year: 1996
    what: >-
      An album built almost entirely on an Akai MPC60, which Guinness World Records cited as the first album made entirely from samples.
    source: https://en.wikipedia.org/wiki/Endtroducing.....
  - artist: Kanye West
    song: Through the Wire
    year: 2003
    what: >-
      Chaka Khan's "Through the Fire" is sped up and pitched up into the high "chipmunk soul" vocal you hear through the song: the root-key effect, pushed far.
    source: https://en.wikipedia.org/wiki/Through_the_Wire
  - artist: J Dilla
    song: Donuts
    year: 2006
    what: >-
      Thirty-one short tracks built from loops and chops of soul, jazz and rock records. Listen for loops that stop, restart and jump mid-phrase.
    source: https://en.wikipedia.org/wiki/Donuts_(album)
genres:
  - name: Hip hop
    how: Loops and chops from records, re-sequenced on pads, with drums sampled from breaks.
  - name: House and UK garage
    how: Pitched and chopped vocal snippets that become rhythmic hooks.
  - name: Lo-fi hip hop
    how: Dusty, filtered piano and jazz samples, often pitched down.
  - name: Film and game music
    how: Large multisampled libraries of orchestras, choirs and cinematic sounds.
  - name: Pop
    how: Vocal chops, reversed hits and one-shots used as hooks and transitions.
try_this:
  - Drag any recording into your DAW's sampler. Play the root key, then keys an octave above and below.
  - Change the mode to slice and let the sampler cut at transients (the sharp starts of sounds).
  - Play the slices from your keyboard or pads to make a new four-bar pattern.
  - Set the amp envelope's release longer on a vocal slice, and turn on loop for a held note.
  - Record three takes of yourself clapping and load them as round-robin. Play fast repeated notes with and without it.
choosing:
  - If you mostly chop phrases and loops, prioritise good slicing and time-stretch.
  - If you play instrument libraries, check which library formats the sampler opens.
  - Look for drag-and-drop loading and a clear waveform view; you'll use them constantly.
  - Built-in effects and modulation turn a sampler into a sound-design tool.
  - Some libraries need a full (paid) version of their host sampler; check before buying.
further:
  - label: Sampler (musical instrument) — Wikipedia
    url: https://en.wikipedia.org/wiki/Sampler_(musical_instrument)
    kind: article
    note: How samplers work and their history from tape to software.
  - label: The Lost Art Of Sampling, Part 2 — Sound On Sound
    url: https://www.soundonsound.com/techniques/lost-art-sampling-part-2
    kind: article
    note: Bit depth, multisampling and why samples sound odd when pitched too far.
  - label: The Lost Art Of Sampling, Part 4 — Sound On Sound
    url: https://www.soundonsound.com/techniques/lost-art-sampling-part-4
    kind: article
    note: How looping moved from saving memory to building beats from records.
  - label: Akai MPC — Wikipedia
    url: https://en.wikipedia.org/wiki/Akai_MPC
    kind: article
    note: The pad sampler that shaped hip hop production.
  - label: Audio time stretching and pitch scaling — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_time_stretching_and_pitch_scaling
    kind: article
    note: How software changes speed and pitch separately, and why artefacts appear.
---

## What it is

A **sampler** is an instrument that plays recordings. Load a sound, press a key, and you hear it. That sounds simple, but it opens a huge range of music: a single piano note spread across the keyboard, a drum hit on a pad, a vocal phrase chopped into pieces, or a whole loop locked to your song's tempo.

This category covers samplers for your own sounds and instruments built on sample libraries, including vocal-chop and phrase tools.

## Mapping: one recording, many keys

When you load a single sample, the sampler assigns it a **root key**. Play that key and you hear the recording as it is. Play higher and it plays faster and higher; lower, slower and deeper. Stretched an octave or two, a piano note starts to sound like a toy or a monster.

To avoid that, sample libraries use **multisampling**: many recordings, each covering a few nearby keys, called a **key zone**.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: a two-octave keyboard. Above it, three coloured zones each cover a group of keys and are labelled recording 1, recording 2 and recording 3. A dot on one key in each zone marks the root key, where that recording plays at its original speed.">
<text class="dim" font-size="13" x="40" y="40">Multisampling: each recording covers a few nearby keys</text>
<rect class="acc-fill" x="42" y="95" width="196" height="40" rx="6"/>
<text class="ink" font-size="13" x="140" y="120" text-anchor="middle">recording 1</text>
<rect class="acc-fill" x="242" y="95" width="196" height="40" rx="6"/>
<text class="ink" font-size="13" x="340" y="120" text-anchor="middle">recording 2</text>
<rect class="acc-fill" x="442" y="95" width="156" height="40" rx="6"/>
<text class="ink" font-size="13" x="520" y="120" text-anchor="middle">recording 3</text>
<rect class="panel" x="40" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="80" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="120" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="160" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="200" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="240" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="280" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="320" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="360" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="400" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="440" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="480" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="520" y="150" width="40" height="65" stroke-width="1"/>
<rect class="panel" x="560" y="150" width="40" height="65" stroke-width="1"/>
<rect class="dim" x="68" y="150" width="24" height="38"/>
<rect class="dim" x="108" y="150" width="24" height="38"/>
<rect class="dim" x="188" y="150" width="24" height="38"/>
<rect class="dim" x="228" y="150" width="24" height="38"/>
<rect class="dim" x="268" y="150" width="24" height="38"/>
<rect class="dim" x="348" y="150" width="24" height="38"/>
<rect class="dim" x="388" y="150" width="24" height="38"/>
<rect class="dim" x="468" y="150" width="24" height="38"/>
<rect class="dim" x="508" y="150" width="24" height="38"/>
<rect class="dim" x="548" y="150" width="24" height="38"/>
<circle class="acc" cx="140" cy="203" r="6"/>
<circle class="acc" cx="340" cy="203" r="6"/>
<circle class="acc" cx="540" cy="203" r="6"/>
<text class="dim" font-size="12" x="320" y="244" text-anchor="middle">dot = root key, where a recording plays at its original speed</text>
</svg>
<figcaption>Key zones. Each recording only stretches a little up or down, so every key sounds natural.</figcaption>
</figure>

Good libraries also record each note at several loudnesses (**velocity layers**) and several times (**round-robin**), so soft notes really sound soft and repeated notes vary slightly, like a real player.

## Slicing and looping

The other big use of a sampler is working with longer recordings.

- **Slicing** cuts a phrase or a drum loop into pieces, usually at its sharp starts (transients), and puts each piece on its own key or pad. You can then replay the pieces in any order: this is "chopping", central to hip hop and house.
- **Looping** repeats part of a sample. A short loop inside a sustained note lets it ring forever; a one-bar drum loop can run under a whole song.
- **Warping** (time-stretching) locks a loop to your song's tempo, so a 90 BPM recording can play at 120 BPM without changing pitch.

After playback, the sound usually goes through a filter, amplifier envelope, LFOs and effects, just like a synth.

## One-shots, loops and phrases

It helps to think of samples in three sizes. **One-shots** are single events, like a drum hit, a stab or a vocal "hey": they play once per key press and are usually short. **Loops** repeat a bar or two of rhythm or harmony, and need to match your song's tempo. **Phrases** are longer musical moments, such as a sung line or a melody, that you usually slice up and rearrange. Most samplers handle all three, but with different modes, so look for the one that fits what you've loaded.

## A short history

Tape-based keyboards such as the Mellotron (1963) played back a strip of tape for each key. Digital samplers arrived with the Fairlight CMI (1979) and the E-mu Emulator (1981). In the mid-1980s cheaper samplers from Ensoniq, Akai, E-mu and Casio brought sampling to home studios, and the Akai MPC60 (1988), with its pads and sequencer, became a hip hop standard. Software samplers in the 2000s removed the old memory limits and made multi-gigabyte libraries common.

## Common mistakes

- **Sampling records without clearance.** If you release music built on someone else's recording, you usually need permission. Use your own recordings or cleared sample packs when in doubt.
- **Clicks.** Slices cut mid-wave click. Add very short fades at the start and end.
- **Ignoring tuning.** A sample can be slightly out of tune with your song. Check and fine-tune it.
- **Loudness jumps.** Samples from different sources have very different levels. Balance them before building the beat.
