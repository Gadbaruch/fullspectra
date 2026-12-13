---
path: effects/eq-filter
title: EQ & filter
summary: >-
  EQ and filters turn parts of a sound's frequency range up or down: removing rumble and mud, adding brightness, or sweeping a resonant filter for movement.
read_min: 7
demos:
  - id: eq
    caption: >-
      Pick a bell, raise its gain and sweep the frequency slowly across the drums. Hear the kick boom, the snare ring and the hats hiss as you pass them. Then try a low-pass and sweep it down to make the loop sound muffled, as if it were next door.
    params: { source: drums }
  - id: analyzer
    caption: >-
      Switch between kick, bass, voice, hats and full mix and watch where each one's energy sits, from the deep left of the display to the bright right.
key_terms:
  - term: Frequency (Hz)
    plain: How low or high a pitch or tone is, in hertz. People hear roughly 20 Hz (deep rumble) to 20,000 Hz (20 kHz, airy sparkle).
  - term: Gain (boost / cut)
    plain: How much a band is turned up or down, in decibels (dB).
  - term: Q (bandwidth)
    plain: How wide or narrow a band is. High Q affects a narrow slice; low Q a broad region.
  - term: High-pass / low-pass filter
    plain: A high-pass lets highs through and removes lows; a low-pass lets lows through and removes highs.
  - term: Category
    plain: Raises or lowers everything above (high shelf) or below (low shelf) a frequency, like tilting the sound.
  - term: Bell (peak)
    plain: A boost or cut shaped like a hill or valley around one frequency.
  - term: Resonance
    plain: A boost right at a filter's cutoff. Turned up, it whistles and squelches when you sweep the filter.
benefits:
  - title: Cleans up a mix
    text: Removing rumble and mud from parts that don't need it gives the kick, bass and voice room to be heard.
  - title: Helps parts fit together
    text: Small cuts in one instrument where another one lives stop them masking each other.
  - title: Changes character
    text: A brighter top end or warmer low mids can make a sound feel closer, older, darker or more open.
  - title: Creates movement
    text: Sweeping a filter over time builds tension, makes drops hit harder and makes a static loop feel alive.
famous:
  - artist: The Jimi Hendrix Experience
    song: Voodoo Child (Slight Return)
    year: 1968
    what: >-
      The opening is played through a wah-wah pedal, a filter swept up and down by foot. Listen to the guitar "talk" in the intro and in the solos.
    source: https://en.wikipedia.org/wiki/Wah-wah_pedal
  - artist: Isaac Hayes
    song: Theme from Shaft
    year: 1971
    what: >-
      Charles Pitts's wah-wah guitar from the first second: the filter sweep gives the famous chicka-wah rhythm.
    source: https://en.wikipedia.org/wiki/Theme_from_Shaft
  - artist: Stevie Wonder
    song: Higher Ground
    year: 1973
    what: >-
      The clavinet runs through a Mu-Tron III envelope filter, which opens up the harder each note is played. Listen to the quacking, funky keyboard riff.
    source: https://en.wikipedia.org/wiki/Mu-Tron_III
  - artist: Phuture
    song: Acid Tracks
    year: 1987
    what: >-
      A Roland TB-303 bassline, with its knobs tweaked as it plays to make the squelching, resonant sound that became acid house.
    source: https://en.wikipedia.org/wiki/Roland_TB-303
genres:
  - name: House and techno
    how: Slow low-pass filter sweeps over loops and whole mixes build tension before a drop.
  - name: Acid house
    how: A resonant filter on a bassline, tweaked constantly, is the lead "instrument".
  - name: Funk
    how: Wah and envelope filters on guitar, clavinet and bass give the quacking, vocal-like rhythm.
  - name: Hip-hop
    how: Filtered samples (often with the bass removed) and a separate bass part on top.
  - name: Every genre's mixing
    how: High-pass filters on almost everything except kick and bass, and small corrective cuts.
try_this:
  - Put your DAW's EQ on a vocal or a guitar track. Add a high-pass filter and raise it until the sound thins, then back it off a little. You've removed rumble you didn't need.
  - Make a narrow bell boost and sweep it slowly. When something sounds ugly or boomy, cut a few dB there instead.
  - Add a gentle high shelf of 2–3 dB and compare. Notice how brightness can make a sound seem closer.
  - Toggle the EQ on and off with the whole song playing, not just the soloed track.
  - On a drum loop, automate a low-pass filter from closed to open over eight bars, and listen to the build.
choosing:
  - Corrective EQs show a live spectrum and allow precise, narrow cuts; musical EQs model hardware with a few broad, smooth bands.
  - For sound design, look at the filter slopes (12, 24 dB/octave), the resonance and whether you can modulate the cutoff with an LFO or envelope.
  - A spectrum analyser helps you see what you hear, but trust your ears over the picture.
  - Dynamic EQ cuts or boosts only when a frequency gets too loud; useful for harsh singers and boomy notes.
  - Linear-phase modes avoid some side effects but add delay and can smear drum hits; most tracks don't need them.
further:
  - label: Equalization (audio) — Wikipedia
    url: https://en.wikipedia.org/wiki/Equalization_(audio)
    kind: article
    note: Every EQ type explained, from graphic to parametric, with a short history.
  - label: Audio filter — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_filter
    kind: article
    note: How high-pass, low-pass, band-pass and other filters shape a signal.
  - label: "EQ: what do all those knobs do? — Sound on Sound"
    url: https://www.soundonsound.com/sound-advice/eq-what-do-all-those-knobs-do
    kind: article
    note: A plain tour of filters, categories and bells and what each control does.
  - label: "EQ: how and when to use it — Sound on Sound"
    url: https://www.soundonsound.com/techniques/eq-how-when-use-it
    kind: article
    note: Practical advice on cutting, boosting and listening while mixing.
  - label: Introduction to EQ — FabFilter Learn
    url: https://www.fabfilter.com/learn/equalization/introduction-to-eq
    kind: course
    note: A free illustrated lesson on frequency, bands and filter shapes.
  - label: Dan Worrall on YouTube
    url: https://www.youtube.com/@DanWorrall
    kind: video
    note: Clear, unhurried videos on EQ and filters in mixing.
---

## What it is

Every sound is a blend of low, middle and high frequencies. A kick drum is mostly low, a cymbal mostly high, a voice somewhere in between. An **EQ** (equaliser) lets you turn those parts up or down separately, like the bass and treble knobs on a stereo, but with much more control.

A **filter** is the simplest EQ: it removes everything above or below a point. Filters are also creative tools. Sweep one slowly and a sound opens up or closes down, which is the basis of the wah pedal, the synth "squelch" and the classic house-music build.

## How it works

An EQ works on bands. Each band has a **frequency** (where it acts), a **gain** (how much it boosts or cuts) and, for many bands, a **Q** (how wide it is). Most EQs draw the result as a curve: flat means no change, above the line means louder, below means quieter.

<figure class="g-fig">
<svg viewBox="0 0 640 255" role="img" aria-label="Diagram: an EQ curve across the frequency range from 20 hertz to 20 kilohertz. A high-pass filter rolls off the deep lows on the left, a bell cut dips the low mids around 300 hertz, and a high shelf gently lifts everything above a few kilohertz.">
<line class="dim" x1="183" y1="40" x2="183" y2="222" stroke-width="1"/>
<text class="dim" x="183" y="240" font-size="12" text-anchor="middle">100</text>
<line class="dim" x1="373" y1="40" x2="373" y2="222" stroke-width="1"/>
<text class="dim" x="373" y="240" font-size="12" text-anchor="middle">1k</text>
<line class="dim" x1="563" y1="40" x2="563" y2="222" stroke-width="1"/>
<text class="dim" x="563" y="240" font-size="12" text-anchor="middle">10k</text>
<text class="dim" x="50" y="240" font-size="12" text-anchor="start">20 Hz</text>
<text class="dim" x="620" y="240" font-size="12" text-anchor="end">20 kHz</text>
<line class="dim" x1="50" y1="130" x2="620" y2="130" stroke-width="1" stroke-dasharray="4 4"/>
<text class="dim" x="56" y="124" font-size="12" text-anchor="start">0 dB</text>
<polyline class="acc" fill="none" stroke-width="2.5" points="50.0,222.0 52.4,222.0 54.9,222.0 57.3,222.0 59.8,222.0 62.2,222.0 64.6,222.0 67.1,222.0 69.5,222.0 72.0,222.0 74.4,222.0 76.8,222.0 79.3,219.9 81.7,217.4 84.1,214.9 86.6,212.4 89.0,209.9 91.5,207.4 93.9,204.9 96.3,202.4 98.8,199.9 101.2,197.5 103.7,195.0 106.1,192.6 108.5,190.2 111.0,187.8 113.4,185.4 115.9,183.1 118.3,180.7 120.7,178.4 123.2,176.1 125.6,173.9 128.1,171.7 130.5,169.5 132.9,167.4 135.4,165.3 137.8,163.3 140.2,161.3 142.7,159.4 145.1,157.5 147.6,155.7 150.0,153.9 152.4,152.2 154.9,150.6 157.3,149.1 159.8,147.6 162.2,146.2 164.6,144.9 167.1,143.7 169.5,142.5 172.0,141.4 174.4,140.4 176.8,139.5 179.3,138.6 181.7,137.8 184.1,137.0 186.6,136.4 189.0,135.7 191.5,135.2 193.9,134.7 196.3,134.2 198.8,133.8 201.2,133.4 203.7,133.1 206.1,132.8 208.5,132.5 211.0,132.3 213.4,132.2 215.9,132.1 218.3,132.1 220.7,132.1 223.2,132.3 225.6,132.5 228.1,132.9 230.5,133.3 232.9,134.0 235.4,134.8 237.8,135.7 240.2,136.8 242.7,138.1 245.1,139.6 247.6,141.2 250.0,142.9 252.4,144.7 254.9,146.5 257.3,148.3 259.8,150.0 262.2,151.5 264.6,152.8 267.1,153.9 269.5,154.6 272.0,155.0 274.4,155.0 276.8,154.7 279.3,154.0 281.7,153.0 284.2,151.7 286.6,150.1 289.0,148.5 291.5,146.6 293.9,144.8 296.3,143.0 298.8,141.2 301.2,139.5 303.7,137.9 306.1,136.5 308.5,135.3 311.0,134.2 313.4,133.3 315.9,132.5 318.3,131.9 320.7,131.4 323.2,131.0 325.6,130.7 328.1,130.4 330.5,130.2 332.9,130.1 335.4,130.0 337.8,129.9 340.2,129.9 342.7,129.8 345.1,129.8 347.6,129.7 350.0,129.7 352.4,129.7 354.9,129.7 357.3,129.6 359.8,129.6 362.2,129.6 364.6,129.6 367.1,129.5 369.5,129.5 372.0,129.5 374.4,129.4 376.8,129.4 379.3,129.4 381.7,129.3 384.2,129.3 386.6,129.3 389.0,129.2 391.5,129.2 393.9,129.1 396.3,129.1 398.8,129.0 401.2,129.0 403.7,128.9 406.1,128.8 408.5,128.8 411.0,128.7 413.4,128.6 415.9,128.5 418.3,128.5 420.7,128.4 423.2,128.3 425.6,128.2 428.1,128.1 430.5,128.0 432.9,127.9 435.4,127.8 437.8,127.6 440.3,127.5 442.7,127.4 445.1,127.2 447.6,127.1 450.0,126.9 452.4,126.8 454.9,126.6 457.3,126.5 459.8,126.3 462.2,126.1 464.6,125.9 467.1,125.7 469.5,125.5 472.0,125.3 474.4,125.1 476.8,124.9 479.3,124.6 481.7,124.4 484.2,124.2 486.6,123.9 489.0,123.7 491.5,123.4 493.9,123.1 496.4,122.9 498.8,122.6 501.2,122.3 503.7,122.0 506.1,121.7 508.5,121.5 511.0,121.2 513.4,120.9 515.9,120.6 518.3,120.3 520.7,120.0 523.2,119.7 525.6,119.4 528.1,119.1 530.5,118.8 532.9,118.5 535.4,118.2 537.8,117.9 540.3,117.7 542.7,117.4 545.1,117.1 547.6,116.8 550.0,116.6 552.4,116.3 554.9,116.1 557.3,115.8 559.8,115.6 562.2,115.4 564.6,115.1 567.1,114.9 569.5,114.7 572.0,114.5 574.4,114.3 576.8,114.1 579.3,113.9 581.7,113.7 584.2,113.5 586.6,113.4 589.0,113.2 591.5,113.0 593.9,112.9 596.4,112.8 598.8,112.6 601.2,112.5 603.7,112.4 606.1,112.2 608.5,112.1 611.0,112.0 613.4,111.9 615.9,111.8 618.3,111.7"/>
<text class="ink" x="60" y="150" font-size="13" text-anchor="start">high-pass</text>
<text class="ink" x="273" y="180" font-size="13" text-anchor="middle">bell cut</text>
<text class="ink" x="563" y="95" font-size="13" text-anchor="middle">high shelf</text>
<text class="dim" x="130" y="28" font-size="13" text-anchor="middle">bass</text>
<text class="dim" x="330" y="28" font-size="13" text-anchor="middle">mids</text>
<text class="dim" x="530" y="28" font-size="13" text-anchor="middle">treble</text>
</svg>
<figcaption>A typical mixing EQ curve: a high-pass removes deep rumble, a bell cut clears low-mid mud, and a high shelf adds a little air.</figcaption>
</figure>

The main band shapes are:

- **High-pass and low-pass filters**: remove everything below or above the cutoff. The slope (for example 12 or 24 dB per octave) sets how steep the cut is.
- **Shelves**: lift or lower everything beyond a point, like tilting the sound brighter or darker.
- **Bells**: boost or cut around a centre frequency, from broad and gentle to narrow and surgical.
- **Notch**: a very narrow cut that removes one problem tone, like a hum.

A rough map helps: below about 100 Hz is weight and rumble; 200–500 Hz is warmth, or mud if there's too much; 1–5 kHz is presence and bite, where our ears are most sensitive; above about 8 kHz is air and sparkle.

## The main kinds

- **Parametric**: several bands where you set frequency, gain and Q freely. The everyday mixing EQ.
- **Graphic**: many fixed bands on sliders. Common in live sound.
- **Vintage-style**: models of classic hardware with a few broad bands, chosen for character.
- **Dynamic**: bands that move only when a frequency gets too loud.
- **Creative filters**: resonant, modulated or envelope-following filters for movement and sound design.

## A short history

Equalisers began in telephone engineering, where they corrected the tone lost over long lines, which is where the name comes from. Recording studios adopted them to shape microphones and instruments, and mixing desks soon had tone controls on every channel. The fully adjustable parametric EQ arrived in the early 1970s. Musicians took filters in another direction: the wah-wah pedal (released in 1967) and the Mu-Tron III envelope filter (1972) made filter sweeps a playing technique, and synthesizers such as Roland's TB-303 made resonant filter sweeps the sound of acid house in the late 1980s.

## Common mistakes

- **EQ'ing in solo.** A sound that's perfect alone may clash in the mix. Make most decisions with everything playing.
- **Boosting everything.** If every track gets more bass and more treble, nothing stands out. Cutting is often cleaner.
- **Big narrow boosts.** These tend to sound harsh or whistly. Broad, gentle moves sound more natural.
- **High-passing too high.** Remove rumble, not body. Listen for when a sound starts to thin out.
- **Trusting the picture.** Analysers are helpful, but the goal is how it sounds, not how the curve looks.
