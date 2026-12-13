---
path: effects/amp-sims
title: Amp & cab sims
summary: >-
  Amp and cab sims recreate guitar and bass amplifiers, speaker cabinets, microphones and pedals in software, so you can plug straight into your computer and play through a full rig.
read_min: 7
demos:
  - id: amp
    caption: >-
      Raise Gain and hear a clean pluck turn into crunch and then heavy distortion. Shape it with bass, mid and treble, then switch the cabinet off: the sound turns thin and fizzy, which shows how much the speaker does.
key_terms:
  - term: DI (direct input)
    plain: The clean signal straight from your guitar, before any amp. You record it so you can change the amp sound later.
  - term: Hi-Z / instrument input
    plain: The input on an audio interface made for guitars and basses. Using a normal line input makes the guitar sound weak and dull.
  - term: Gain
    plain: How hard the preamp is driven. Low gain stays clean; high gain distorts.
  - term: Cabinet (cab)
    plain: The speaker box. It filters the amp's harsh highs and gives the tone its body.
  - term: Impulse response (IR)
    plain: A recording of how a real cabinet and microphone respond to a click. Loading one makes your amp sim sound like that cab.
  - term: Capture / profile
    plain: A snapshot of a real amp or pedal made by measuring it, so software can imitate that exact unit.
  - term: Re-amping
    plain: Sending an already-recorded DI track through a different amp (real or virtual) to change its tone afterwards.
  - term: Latency
    plain: The small delay between playing a note and hearing it. Keep it low, or playing feels sluggish.
benefits:
  - title: Quiet practice and recording
    text: Play a loud, distorted amp sound at any hour on headphones.
  - title: Many amps in one place
    text: Try amps, cabinets and microphones you could never own or carry.
  - title: Change your mind later
    text: Record the clean DI and pick or tweak the amp tone during the mix.
  - title: The same sound everywhere
    text: Save a preset and get the same tone at home, in the studio and on stage.
famous:
  - artist: The Cardigans
    song: My Favourite Game
    year: 1998
    what: >-
      Guitars on the album were recorded dry into Pro Tools so the amps could be chosen later; the crisp guitar on the left was run through a Vox AC30 emulation in Line 6's Amp Farm plugin.
    source: https://www.soundonsound.com/people/tore-johansson-recording-cardigans-my-favourite-game
  - artist: Fear Factory
    song: Genexus (album)
    year: 2015
    what: >-
      Dino Cazares recorded all of the album's guitar tracks through a Kemper profiling amp. Listen for the tight, machine-like rhythm guitars.
    source: https://guitarworld.com/magazine/fear-factorys-dino-cazares-talks-gear-why-he-tours-small-rig-possible
  - artist: Devin Townsend
    song: Empath (album)
    year: 2019
    what: >-
      The guitars were tracked as DI, then re-amped at home through a Fractal Axe-Fx III modeller.
    source: https://www.premierguitar.com/artists/guitarists/devin-townsends-heavy-empathy
  - artist: Spiritbox
    song: Eternal Blue (album)
    year: 2021
    what: >-
      Guitarist Mike Stringer says the distorted tones are all from one amp-sim plugin, with another used on some clean parts.
    source: https://musicradar.com/news/spiritbox-mike-stringer-plugins
genres:
  - name: Metal and djent
    how: Tight high-gain amp models and IRs are standard, often re-amped from DI tracks.
  - name: Rock and indie
    how: Classic British and American amp models, from clean chime to crunchy breakup.
  - name: Blues
    how: Low-gain amps pushed just to the edge of breaking up, controlled by how hard you play.
  - name: Bedroom pop and home recording
    how: A full guitar sound recorded quietly with only an interface and headphones.
  - name: Bass-driven music
    how: Bass amp and cab sims add growl and help a DI bass sit in the mix.
try_this:
  - Plug your guitar into the instrument (Hi-Z) input of your audio interface and arm a track.
  - Set the input so your hardest strums peak well below clipping, around halfway up the meter.
  - Put an amp sim on the track and lower your DAW's buffer size until playing feels immediate.
  - Start with a clean preset, then raise gain slowly. Notice how distortion also makes the guitar sustain longer and sound more even.
  - Record a part, then try three different amps on the same recording. This is re-amping, and it costs nothing in software.
  - Switch the cabinet or IR and listen to how much the tone changes, often more than changing the amp.
choosing:
  - Decide between single-amp models (one amp done in depth) and full rigs (amps, cabs, pedals, effects in one window).
  - Check that you can load your own impulse responses; it opens up a huge range of cabinet sounds.
  - Capture-based tools can copy real units, including ones you or others own; modelled tools usually offer more knobs.
  - Look for a built-in tuner, noise gate and standalone mode if you want to practise without opening a DAW.
  - Try the demo with your own guitar and interface; how the gain responds to your playing matters more than a list of models.
further:
  - label: Amplifier modeling — Wikipedia
    url: https://en.wikipedia.org/wiki/Amplifier_modeling
    kind: article
    note: A timeline from early analogue simulators to modelling and profiling hardware and software.
  - label: Guitar amplifier — Wikipedia
    url: https://en.wikipedia.org/wiki/Guitar_amplifier
    kind: article
    note: How real amps and cabinets are built, which is exactly what the sims copy.
  - label: Impulse response — Wikipedia
    url: https://en.wikipedia.org/wiki/Impulse_response
    kind: article
    note: The idea behind cab IRs and convolution, explained in general terms.
  - label: "Line 6: inside the tone modelling factory — Sound on Sound"
    url: https://www.soundonsound.com/people/line-6-inside-tone-modelling-factory
    kind: article
    note: How one of the first amp-modelling companies measured and recreated real amps.
  - label: Digital amp sims 101 — Native Instruments blog
    url: https://www.native-instruments.com/blogs/blog/digital-amp-sims-101
    kind: article
    note: Practical tips on setting up and recording with amp sims.
  - label: Neural Amp Modeler
    url: https://www.neuralampmodeler.com/
    kind: tool
    note: A free, open-source project for capturing and playing back amps with machine learning.
---

## What it is

A guitar on its own is quiet and thin. Most of what we call "guitar tone" comes from the amplifier, the speaker cabinet and the microphone in front of it. An amp sim (simulator) recreates all of that in software. You plug the guitar into your audio interface, open the plugin, and hear a full amp, from sparkling clean to heavy metal, on headphones or monitors.

Cab sims (cabinet simulators) do the last part of the chain: the speaker box and the microphone. Many amp sims include one; some tools only do cabinets, using impulse responses.

## How it works

A real guitar rig is a chain, and an amp sim copies each step.

<figure class="g-fig">
<svg viewBox="0 0 640 200" role="img" aria-label="Diagram: the chain inside an amp simulator, left to right: guitar, pedals, preamp, tone controls, power amp, and cabinet with microphone. The preamp, tone and power amp are bracketed as the amp model; the cabinet is bracketed as the cabinet simulation, usually an impulse response.">
<rect class="panel" x="30" y="70" width="80" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="70" y="100" font-size="12" text-anchor="middle">Guitar</text>
<text class="dim" x="70" y="145" font-size="12" text-anchor="middle">DI signal</text>
<line class="ink" x1="110" y1="95" x2="128" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="122,90 130,95 122,100"/>
<rect class="panel" x="130" y="70" width="80" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="170" y="100" font-size="12" text-anchor="middle">Pedals</text>
<text class="dim" x="170" y="145" font-size="12" text-anchor="middle">drive, delay</text>
<line class="ink" x1="210" y1="95" x2="228" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="222,90 230,95 222,100"/>
<rect class="panel" x="230" y="70" width="80" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="270" y="100" font-size="12" text-anchor="middle">Preamp</text>
<text class="dim" x="270" y="145" font-size="12" text-anchor="middle">gain</text>
<line class="ink" x1="310" y1="95" x2="328" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="322,90 330,95 322,100"/>
<rect class="panel" x="330" y="70" width="80" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="370" y="100" font-size="12" text-anchor="middle">Tone</text>
<text class="dim" x="370" y="145" font-size="12" text-anchor="middle">bass/mid/treble</text>
<line class="ink" x1="410" y1="95" x2="428" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="422,90 430,95 422,100"/>
<rect class="panel" x="430" y="70" width="80" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="470" y="100" font-size="12" text-anchor="middle">Power amp</text>
<text class="dim" x="470" y="145" font-size="12" text-anchor="middle">volume</text>
<line class="ink" x1="510" y1="95" x2="528" y2="95" stroke-width="1.5"/>
<polygon class="ink" points="522,90 530,95 522,100"/>
<rect class="panel" x="530" y="70" width="80" height="50" rx="6" stroke-width="1.5"/>
<text class="ink" x="570" y="100" font-size="12" text-anchor="middle">Cab + mic</text>
<text class="dim" x="570" y="145" font-size="12" text-anchor="middle">impulse response</text>
<path class="acc" fill="none" stroke-width="2" d="M230 55 V45 H510 V55"/>
<text class="acc" x="370" y="35" font-size="13" text-anchor="middle">the amp model</text>
<path class="acc" fill="none" stroke-width="2" d="M530 55 V45 H610 V55"/>
<text class="acc" x="570" y="35" font-size="13" text-anchor="middle">cabinet sim</text>
<text class="dim" x="320" y="182" font-size="13" text-anchor="middle">the guitar plugs into an instrument (Hi-Z) input on your audio interface</text>
</svg>
<figcaption>Inside an amp sim: the guitar's clean signal passes through pedals, the amp's stages and finally a cabinet and microphone.</figcaption>
</figure>

- **Pedals** shape the sound before the amp: boosts, overdrives, wahs, delays.
- The **preamp** is where most distortion happens. More gain, more distortion.
- The **tone stack** (bass, mid, treble) shapes the sound, and on many amps the knobs affect each other.
- The **power amp** adds its own squash and grit when turned up.
- The **cabinet and microphone** filter out the harsh highs and give the sound its body. Without a cab, an amp sim sounds thin and fizzy.

There are two broad approaches. **Modelling** builds a software version of an amp's circuit or behaviour, so every knob works like the real one. **Capturing** (also called profiling) measures a specific real amp at one setting and copies how it responds. Newer captures use machine learning to learn that response.

## The main kinds

- **Single-amp plugins**: one famous amp (or a few) modelled in depth.
- **Full rigs**: amps, cabinets, microphones, pedals and effects you can wire together freely.
- **Capture players**: load captures of real amps and pedals, made by companies or by players.
- **IR loaders**: just the cabinet and microphone, used after an amp sim or a hardware preamp.
- **Bass amp sims**: tuned for the low end, often with a blend of clean DI and amp sound.

## A short history

Engineers have long recorded guitars and basses straight into the desk, but convincing amp simulation is more recent. Tech 21's analogue SansAmp (1989) became a studio favourite in the 1990s. Line 6 released a digital modelling amp in 1996, then the Amp Farm plugin for Pro Tools and the bean-shaped POD around 1997–98, which put many amps on a desktop. Fractal Audio's Axe-FX (2006) brought modelling to many professional stages, and Kemper's Profiler (2011) popularised capturing real amps. Cabinet impulse responses became a standard tool along the way, and today software amps run on laptops, phones and tablets.

## Common mistakes

- **Wrong input.** Plugging into a line or mic input instead of a Hi-Z instrument input makes every amp sound dull.
- **Recording too hot.** A clipped DI distorts before the amp sim even starts. Leave plenty of headroom.
- **Too much gain.** Heavy gain sounds huge alone but often turns to mush in a mix. Many recorded "heavy" tones use less gain than you'd think.
- **Ignoring the cabinet.** A bad or missing cab/IR is the usual cause of a fizzy, harsh tone.
- **High latency.** If playing feels late, lower the buffer size and close other heavy plugins while you track.
