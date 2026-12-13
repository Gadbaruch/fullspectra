---
path: effects/multi-fx
title: Multi-FX
summary: >-
  Multi-FX tools put several effects in one place (filters, distortion, delay, reverb, stutters) so you can chain them, reorder them and move many settings at once.
read_min: 6
demos:
  - id: fx-chain
    caption: >-
      Press play and switch each effect on and off to hear what it adds. Turn Distortion on, then use the arrows to move it after Delay: now every echo is roughened too, instead of the delay repeating an already distorted sound.
key_terms:
  - term: Signal chain
    plain: >-
      The order in which sound passes through effects. Changing the order changes the result.
  - term: Serial and parallel
    plain: >-
      Serial means one effect after another. Parallel means the sound is split, treated in separate ways and blended back together.
  - term: Module (slot)
    plain: >-
      One effect inside the multi-FX, which you can add, remove, bypass or move.
  - term: Macro
    plain: >-
      One knob that controls several settings at once, often across different effects, so a single move changes the whole sound.
  - term: Sequenced effects
    plain: >-
      Effects switched on, off or changed in time with the beat by a step pattern, for stutters, gates and rhythmic filters.
  - term: Multiband
    plain: >-
      Splitting the sound into low, middle and high ranges so each can get its own effects.
benefits:
  - title: Fast sound design
    text: >-
      Many effects in one window means less clicking between plug-ins and quicker experiments.
  - title: Big moves from one control
    text: >-
      Macros let a single knob turn a clean loop into a filtered, distorted, echoing build-up.
  - title: Rhythm and performance
    text: >-
      Sequenced and touch-controlled effects add stutters, gates and sweeps that move with the beat, live or in the arrangement.
  - title: Recall a whole chain
    text: >-
      A preset stores every effect and its order together, so a sound can be reused across songs.
famous:
  - artist: 1980s rock and pop guitarists
    song: The rack rig
    year: 1980s
    what: >-
      Many touring guitarists swapped pedals on the floor for racks of effects switched from one foot controller, with presets that gave instant access to any sound. Premier Guitar names Eddie Van Halen, Steve Vai, Steve Lukather and Andy Summers, and bands like Def Leppard, Journey and Toto, among users of Bob Bradshaw's rack systems. Listen for guitar parts that jump between very different sounds within one song.
    source: https://www.premierguitar.com/gear/builder-profile-bob-bradshaw
    search: 80s guitar rack rig
  - artist: Radiohead
    song: Everything in Its Right Place
    year: 2000
    what: >-
      In live performances, a Korg Kaoss Pad (a touch-controlled effects unit) is used to chop and loop Thom Yorke's voice into a glitching, stuttering collage.
    source: https://en.wikipedia.org/wiki/Kaoss_Pad
  - artist: BT
    song: Somnambulist (Simply Being Loved)
    year: 2003
    what: >-
      Listed by Guinness for the most vocal edits in a song, 6,178 stutter edits. This hand-made technique was later turned into the Stutter Edit plug-in, which automates it as an effect.
    source: https://en.wikipedia.org/wiki/Somnambulist_(Simply_Being_Loved)
genres:
  - name: EDM and bass music
    how: Macro-driven builds, stutters and filter sweeps that tie many effects to one movement.
  - name: Hip hop and beatmaking
    how: Whole loops run through character chains (filter, saturation, lo-fi, delay) for a finished sound.
  - name: Glitch and IDM
    how: Sequenced stutters, reverses and gates rearranging audio in time with the beat.
  - name: Guitar and live performance
    how: Multi-effects units and racks combining amp, modulation, delay and reverb in one place.
try_this:
  - Load a simple drum loop or chord loop.
  - Insert your DAW's effect rack (or a free multi-FX) and add a filter, a distortion and a delay, in that order.
  - Play the loop and switch each effect on and off. Notice what each one adds.
  - Move the delay before the distortion. Listen for how the echoes now sound rougher.
  - Assign one macro knob to the filter cutoff, the drive amount and the delay mix together. Turn it slowly for a build-up.
choosing:
  - Fixed or open? Some multi-FX have a set chain with a clear purpose (a drum bus, a lo-fi colour, a vocal chain); others let you build any chain from modules.
  - Look at how it moves. Step sequencers, LFOs and envelope followers decide how lively the result can be.
  - Macros and a performance control (a pad, an X/Y surface) matter if you want to play it live.
  - Check whether you can drag modules to reorder them, and whether parallel paths are possible.
  - Preset browsing helps when starting out. Many people learn a tool by opening presets and seeing what each module does.
further:
  - label: Signal chain, order of operations — iZotope
    url: https://www.izotope.com/en/learn/signal-chain-order-of-operations
    kind: article
    note: How the order of EQ, dynamics and effects changes the sound.
  - label: Does plugin order matter? — Attack Magazine
    url: https://www.attackmagazine.com/technique/tutorials/does-plugin-order-matter/
    kind: article
    note: Side-by-side examples of the same effects in different orders.
  - label: 11 effects chain tips — MusicRadar
    url: https://www.musicradar.com/tuition/tech/11-effects-chain-tips-453134
    kind: article
    note: Practical ideas for building chains, including parallel paths.
  - label: Using plug-ins — Sound on Sound
    url: https://www.soundonsound.com/techniques/using-plug-ins
    kind: article
    note: The basics of inserts, sends and where effects go.
  - label: Effects unit — Wikipedia
    url: https://en.wikipedia.org/wiki/Effects_unit
    kind: article
    note: A history of effect boxes, racks and multi-effects processors.
  - label: Kaoss Pad — Wikipedia
    url: https://en.wikipedia.org/wiki/Kaoss_Pad
    kind: article
    note: The touch-controlled effects unit and the artists who played it live.
  - label: Live audio effect reference — Ableton manual
    url: https://www.ableton.com/en/manual/live-audio-effect-reference/
    kind: docs
    note: Includes how effect racks, chains and macros work in a stock DAW.
---

## What a multi-FX is

A multi-FX is a box of effects in one tool. Instead of loading a filter, then a distortion, then a delay as three separate plug-ins, you get them together in one window, connected in a chain, often with a few big controls that move them all.

Think of a kitchen: you could cook with separate pans on separate burners, or use one station where everything is within reach and a recipe card tells you what to do in order. Some multi-FX are fixed recipes, built for one job such as drums, vocals or a lo-fi colour. Others are open kitchens where you build your own chain from modules.

## How it works

Sound goes in one end, passes through each effect in turn, and comes out the other. The order matters: distortion before a delay gives clean repeats of a distorted sound, while distortion after the delay roughens every echo. Many tools also have **macros**, single knobs wired to several settings at once.

<figure class="g-fig">
<svg viewBox="0 0 640 250" role="img" aria-label="Diagram: audio goes in, passes through four effect modules in a row (filter, drive, delay, reverb) and comes out. Below, one Macro knob has dashed lines to all four modules, showing that one control can change settings in all of them.">
<text class="dim" font-size="12" x="20" y="40">serial chain: one effect after another</text>
<text class="ink" font-size="14" x="14" y="87">In</text>
<line class="ink" x1="36" y1="82" x2="76" y2="82" stroke-width="1.5"/>
<polygon class="ink" points="75,76 85,82 75,88"/>
<rect class="panel" x="85" y="60" width="100" height="44" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="135" y="87" text-anchor="middle">Filter</text>
<line class="ink" x1="185" y1="82" x2="203" y2="82" stroke-width="1.5"/>
<polygon class="ink" points="202,76 211,82 202,88"/>
<rect class="panel" x="211" y="60" width="100" height="44" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="261" y="87" text-anchor="middle">Drive</text>
<line class="ink" x1="311" y1="82" x2="329" y2="82" stroke-width="1.5"/>
<polygon class="ink" points="328,76 337,82 328,88"/>
<rect class="panel" x="337" y="60" width="100" height="44" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="387" y="87" text-anchor="middle">Delay</text>
<line class="ink" x1="437" y1="82" x2="455" y2="82" stroke-width="1.5"/>
<polygon class="ink" points="454,76 463,82 454,88"/>
<rect class="panel" x="463" y="60" width="100" height="44" rx="6" stroke-width="1.5"/>
<text class="ink" font-size="14" x="513" y="87" text-anchor="middle">Reverb</text>
<line class="ink" x1="563" y1="82" x2="577" y2="82" stroke-width="1.5"/>
<polygon class="ink" points="576,76 585,82 576,88"/>
<text class="ink" font-size="14" x="590" y="87">Out</text>
<path class="acc" fill="none" stroke-width="1.5" stroke-dasharray="4 4" d="M308 158 L135 106"/>
<path class="acc" fill="none" stroke-width="1.5" stroke-dasharray="4 4" d="M314 154 L261 106"/>
<path class="acc" fill="none" stroke-width="1.5" stroke-dasharray="4 4" d="M326 154 L387 106"/>
<path class="acc" fill="none" stroke-width="1.5" stroke-dasharray="4 4" d="M332 158 L513 106"/>
<circle class="acc-fill" cx="320" cy="176" r="22"/>
<circle class="acc" fill="none" cx="320" cy="176" r="22" stroke-width="2"/>
<line class="acc" x1="320" y1="176" x2="334" y2="162" stroke-width="2"/>
<text class="acc" font-size="14" x="320" y="216" text-anchor="middle">Macro</text>
<text class="dim" font-size="12" x="320" y="238" text-anchor="middle">one knob moves settings in several effects at once</text>
</svg>
<figcaption>A multi-FX is a chain of effects in one tool. A macro knob (below) can turn up the filter, the drive and the delay together in a single move.</figcaption>
</figure>

Some tools add **parallel** paths: the sound is split, one copy is treated heavily, and the two are blended. Others split the sound by frequency (**multiband**) so the bass stays clean while the highs get crushed. And many add movement: LFOs, envelope followers and **step sequencers** that switch effects on and off in rhythm, which is how stutter and glitch effects are made.

## The main kinds

- **Modular racks**: an empty chain where you add, remove and reorder effect modules.
- **Character chains**: a fixed set of processors with a few big controls for one sound or job, such as a drum bus, a vocal chain or a vintage colour.
- **Sequenced and glitch effects**: patterns that slice, repeat, reverse, gate and filter audio in time with the beat.
- **Performance effects**: X/Y pads and big controls designed to be played live, like a DJ effects unit.
- **Channel and mix suites**: EQ, compression and other mix tools bundled together, sometimes with automatic suggestions.

## A short history

Guitarists were the first to want many effects in one place, first as pedalboards, then as rack units. Eventide's H3000 (1986) combined pitch shifting, delay, reverb and modulation in one programmable box, and floor and rack multi-effects became common in studios and on stage. In 1999, Korg's Kaoss Pad put a set of effects under a single touchpad, so effects could be played like an instrument. Plug-ins then made modular effect chains cheap and flexible: most DAWs now include an effect rack with macros. BT's hand-made stutter edits inspired the Stutter Edit plug-in (2011), which turned a time-consuming editing technique into a playable effect.

## Common mistakes

- **Using every module.** A long chain can bury the source. Switch modules off one by one and keep only the ones you'd miss.
- **Judging by loudness.** Distortion and saturation make things louder, which our ears mistake for better. Match levels before comparing.
- **Presets as finished sounds.** Presets are made to impress on their own. In a full song, they usually need the mix (wet/dry) turned down.
- **Ignoring the order.** If a chain sounds harsh or muddy, try moving one effect before or after another before changing settings.
- **Too much movement.** Stutters and sequenced effects are strongest when used in short bursts, like fills and transitions.
