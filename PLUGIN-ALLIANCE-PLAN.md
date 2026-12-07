# Plugin Alliance catalogue — working plan

Side session for Gad, 7 Dec 2026. Plugin Alliance-only file; delete once the drafts are approved.

Plugin Alliance (PA) is a store and platform: it sells plug-ins made by many partner brands. Each listing's `developer` is the brand that makes the plug-in; Plugin Alliance goes under `stores`. Brainworx and PA share a founder (Dirk Ulrich) and PA is Brainworx's own shop, so Brainworx listings point their `url` at the PA product page.

## Status (7 Dec 2026)
- All 56 first-pass drafts written (`status: draft`), committed per brand (Brainworx, Unfiltered Audio, partners); `npm run build` passes with no warnings from these files.
- Slugs: `brainworx-bx-*`, `unfiltered-audio-*`, `spl-*`, `shadow-hills-mastering-compressor`, `black-box-hg-2`, `elysia-*`, `lindell-80-series`, `neold-*`, `adptr-metric-ab`, `ampeg-svt-vr`, `maag-eq4`, `kiive-tape-face`, `vertigo-vsc-2`, `apogee-clearmountain-domain`, `manley-ecliptic`.
- Categories settled from the "(check)" rows below: LION → `instruments/synths/fm-additive`; Battalion stays `instruments/drums-percussion/drum-synths`.
- Open checks are in each listing's "Missing / to check"; the main ones are in the report to Gad.

## Sources
- `plugin-alliance.com/products.json` (Shopify): full catalogue, vendor (= brand), list price (`compare_at_price`; the day's sale price is ignored), images.
- Each PA product page embeds per-product metadata: supported formats, dated version history (first entry = first release on PA, latest = last update), manual link, official YouTube video and playlist.
- Brand sites where they have product pages (unfilteredaudio.com, spl.audio, elysia.com, lindellaudio.com, adptraudio.com, kiiveaudio.com, maag.audio, manley.com).
- Images: plugin-alliance.com product images (PA's Shopify CDN), i.e. the official store; converted to WebP.
- Official demos from PA's YouTube playlists (oEmbed-checked); independent demos from YouTube search (oEmbed-checked).

## Scope and choices
- 293 entries on plugin-alliance.com today: 216 PA-distributed products + 47 "marketplace" listings (other developers' own products resold: Baby Audio, GForce, Krotos, Mastering The Mix, Beatsurfing, Fuse Audio Labs) + bundles and subscriptions.
- **Skipped:** bundles and subscriptions (named in price notes); marketplace brands (they have their own stores and belong in their own maker batches; Baby Audio is already listed).
- **First pass: 56 listings**, Brainworx and Unfiltered Audio first, then the best-known partner emulations. Near-duplicates are folded into one representative listing and named in its notes.

## First pass (56)

### Brainworx (23)
| Listing | Category | Folded-in variants |
|---|---|---|
| bx_digital V3 | effects/eq-filter | |
| bx_dynEQ V2 | effects/eq-filter | |
| bx_refinement V3 | effects/eq-filter | |
| bx_console SSL 4000 E | effects/multi-fx (channel strip) | bx_console SSL 4000 G, SSL 9000 J, AMEK 200, AMEK 9099, Focusrite SC, N |
| bx_townhouse Buss Compressor | effects/dynamics | |
| bx_glue | effects/dynamics | |
| bx_limiter True Peak | effects/dynamics | bx_limiter |
| bx_XL V3 | effects/dynamics | |
| bx_clipper | effects/saturation-distortion or dynamics (check) | |
| bx_saturator V2 | effects/saturation-distortion | |
| bx_subsynth | effects/eq-filter or saturation (check) | |
| bx_rockrack V3 | effects/saturation-distortion (amp sim) | bx_rockrack V3 Player (discontinued) |
| bx_stereomaker | effects/stereo-imaging | |
| bx_rooMS | effects/reverb | |
| bx_aura | effects/reverb | |
| bx_delay 2500 | effects/delay | |
| bx_pulsar | effects/delay | |
| bx_tonebox | effects/multi-fx | |
| bx_crispytuner | effects/pitch-vocal | |
| bx_masterdesk PRO | utilities/mastering-assistants (check) | bx_masterdesk (free), Classic, True Peak |
| bx_mastering studio | utilities/mastering-assistants | |
| bx_meter | utilities/metering-analysis | |
| bx_oberhausen | instruments/synths/analog-style | |

### Unfiltered Audio (15)
| Listing | Category | Folded-in variants |
|---|---|---|
| BYOME | effects/multi-fx | |
| TRIAD | effects/multi-fx | |
| SpecOps | effects/spectral-granular | |
| SILO | effects/spectral-granular or reverb (check) | |
| TAILS | effects/reverb | |
| Sandman Pro | effects/delay | Sandman |
| Fault | effects/pitch-vocal (check) | |
| Dent 2 | effects/saturation-distortion | |
| LO-FI-AF | effects/lo-fi-degrade | |
| Needlepoint | effects/lo-fi-degrade | |
| Zip | effects/dynamics | |
| G8 | effects/dynamics | |
| Bass-Mint | effects/eq-filter (check) | |
| LION | instruments/synths/… (check) | |
| Battalion | instruments/drums-percussion/drum-synths (check) | |

### Partner brands (18)
| Listing | Developer | Category |
|---|---|---|
| Transient Designer Plus | SPL | effects/dynamics |
| IRON | SPL | effects/dynamics |
| Passeq | SPL | effects/eq-filter |
| Vitalizer MK3-T | SPL | effects/eq-filter (check) |
| Mastering Compressor | Shadow Hills | effects/dynamics (Class A variant folded in) |
| HG-2 | Black Box Analog Design | effects/saturation-distortion (HG-2MS folded in) |
| alpha compressor V2 | elysia | effects/dynamics |
| karacter | elysia | effects/saturation-distortion |
| 80 Series | Lindell Audio | effects/multi-fx (channel strip; 50 / 69 Series, ChannelX folded in) |
| WUNDERLICH | NEOLD | effects/saturation-distortion (check) |
| WARBLE | NEOLD | effects/lo-fi-degrade or modulation (check) |
| Metric AB | ADPTR AUDIO | utilities/metering-analysis |
| SVT-VR | Ampeg | effects/saturation-distortion (amp sim; SVT-VR Classic folded in) |
| EQ4 | Mäag Audio | effects/eq-filter (EQ2, EQ4 MS folded in) |
| Tape Face | Kiive Audio | effects/saturation-distortion (tape) |
| VSC-2 | Vertigo | effects/dynamics |
| Clearmountain Domain | Apogee | effects/reverb |
| ecliptic | Manley | effects/eq-filter |

## Deferred (later passes)
- Brainworx: bx_2098 EQ, bx_hybrid V2, bx_cleansweep V2/Pro, niveau filter, bx_panEQ, bx_enhancer, bx_opto, bx_boom!/V3, bx_subfilter, bx_control V2, bx_solo, bx_tuner, bx_shredspread, bx_bassdude, bx_megasingle/megadual, bx_rockergain100, the stomp pedals (bx_blackdist2, bx_bluechorus2, bx_distorange, bx_greenscreamer, bx_metal2, bx_yellowdrive, bx_opto Pedal).
- Unfiltered Audio: Indent 2, Instant Delay.
- Partners not yet drafted: everything else in the catalogue below (amp brands, the remaining SPL / Lindell / NEOLD / elysia / Apogee units, AMEK, Bettermaker, Chandler, Millennia, Knif, Dangerous Music, Three-Body Technology, THX, fiedler, etc.).

## Full catalogue by brand (plugin-alliance.com, 7 Dec 2026)
Prices are list prices in USD. Categories are PA's own shop collections.

### ACME Audio (1)

- Opticom XLA-3 (`opticom-xla-3`, $150.00, character-saturation,compressor-limiter)

### ADA (2)

- Flanger (`flanger`, $50.00, guitar-bass)
- STD-1 Stereo Tapped Delay (`std-1-stereo-tapped-delay`, $75.00, synths-and-effects,reverb-delay)

### ADPTR AUDIO (5)

- HYPE (`hype`, $150.00, character-saturation,compressor-limiter,mastering)
- Metric AB (`metric-ab`, $140.00, mastering,utility-metering)
- SCULPT (`sculpt`, $150.00, compressor-limiter)
- Streamliner (`streamliner`, $100.00, mastering,utility-metering)
- Utopia (`utopia`, $150.00, synths-and-effects,reverb-delay)

### AMEK (3)

- EQ 200 (`eq-200`, $200.00, eq,mastering)
- EQ 250 (`eq-250`, $175.00, eq,mastering)
- Mastering Compressor (`mastering-compressor-amek`, $150.00, compressor-limiter,mastering)

### Ampeg (5)

- B-15N (`b-15n`, $75.00, guitar-bass)
- SVT-3PRO (`svt-3pro`, $75.00, guitar-bass)
- SVT-VR (`svt-vr`, $75.00, guitar-bass)
- SVT-VR Classic (`svt-vr-classic`, $50.00, guitar-bass)
- V-4B (`v-4b`, $75.00, guitar-bass)

### Apogee (9)

- Clearmountain 8068 (`clearmountain-8068`, $149.00, compressor-limiter,consoles-channel-strips)
- Clearmountain Dance (`clearmountain-dance`, $29.00, synths-and-effects,reverb-delay)
- Clearmountain Domain (`clearmountain-domain`, $149.00, synths-and-effects,reverb-delay)
- Clearmountain Phases (`clearmountain-phases`, $99.00, synths-and-effects,reverb-delay)
- Clearmountain Spaces (`clearmountain-spaces`, $79.00, synths-and-effects,reverb-delay)
- ECS2 Channel Strip (`ecs-channel-strip`, $99.00, consoles-channel-strips)
- EQP-1A (`eqp-1a`, $149.00, eq)
- MEQ-5 (`meq-5`, $149.00, eq,mastering)
- Opto-3A (`opto-3a`, $129.00, compressor-limiter)

### Baby Audio (10)

- BA-1 (`ba-1`, $99.00, marketplace)
- Comeback Kid (`comeback-kid`, $69.00, marketplace)
- Complete Bundle (`complete-bundle`, $399.00, marketplace)
- Crystalline (`crystalline`, $99.00, marketplace)
- Grainferno (`grainferno`, $129.00, marketplace)
- Humanoid (`humanoid`, $129.00, marketplace)
- Smooth Operator Pro (`smooth-operator-pro`, $129.00, marketplace)
- Spaced Out (`spaced-out`, $99.00, marketplace)
- Tekno (`tekno`, $129.00, marketplace)
- Transit 2 (`transit-2`, $129.00, marketplace)

### BEATSURFING (6)

- 7DeadlySnares (`7deadlysnares`, $79.00, marketplace)
- CHEat Code (`cheat-code`, $139.00, marketplace)
- LunchTable (`lunchtable`, $99.00, marketplace)
- RANDOM (`random`, $129.00, marketplace)
- RANDOM Metal (`random-metal`, $149.00, marketplace)
- beatfader (`beatfader`, $79.00, marketplace)

### Bettermaker (6)

- BM60 (`bm60`, $75.00, synths-and-effects,reverb-delay)
- Bus Compressor (`bus-compressor`, $150.00, compressor-limiter)
- C502V (`c502v`, $65.00, compressor-limiter)
- EQ232D (`eq232d`, $150.00, eq,mastering)
- Mastering Compressor (`bettermaker-mastering-compressor`, $129.00, compressor-limiter,mastering)
- Passive Equalizer (`passive-equalizer`, $100.00, eq,mastering)

### Black Box Analog Design (3)

- HG-2 (`hg-2`, $125.00, character-saturation,mastering)
- HG-2MS (`hg-2ms`, $165.00, character-saturation,mastering)
- HG-Q (`hg-q`, $125.00, eq,mastering)

### Brainworx (60)

- Brainworx Creative Mixing Set (`brainworx-creative-mixing-set`, $894.00)
- Brainworx Mix Essentials Bundle (`brainworx-mix-essentials-bundle-1`, $540.00)
- Heritage Bundle (`heritage-bundle`, $49.99)
- Musician Bundle (`musician-bundle`, $119.99)
- bx_2098 EQ (`bx_2098-eq`, $125.00, eq,mastering)
- bx_XL V3 (`bx_xl-v3`, $150.00, compressor-limiter,mastering)
- bx_aura (`bx_aura`, $99.00, synths-and-effects,reverb-delay,vocal)
- bx_bassdude (`bx_bassdude`, $75.00, guitar-bass)
- bx_blackdist2 (`bx_blackdist2`, $29.00, guitar-bass)
- bx_bluechorus2 (`bx_bluechorus2`, $29.00, guitar-bass)
- bx_boom! (`bx_boom`, $29.00, compressor-limiter)
- bx_cleansweep Pro (`bx_cleansweep-pro`, $50.00, eq,mastering)
- bx_cleansweep V2 (`bx_cleansweep-v2`, $39.00, eq)
- bx_clipper (`bx_clipper`, $125.00, compressor-limiter,mastering)
- bx_console AMEK 200 (`bx_console-amek-200`, $200.00, consoles-channel-strips)
- bx_console AMEK 9099 (`bx_console-amek-9099`, $225.00, consoles-channel-strips)
- bx_console Focusrite SC (`bx_console-focusrite-sc`, $175.00, consoles-channel-strips)
- bx_console SSL 4000 E (`bx_console-ssl-4000-e`, $175.00, consoles-channel-strips)
- bx_console SSL 4000 G (`bx_console-ssl-4000-g`, $175.00, consoles-channel-strips)
- bx_console SSL 9000 J (`bx_console-ssl-9000-j`, $175.00, consoles-channel-strips)
- bx_control V2 (`bx_control-v2`, $50.00, utility-metering)
- bx_crispytuner (`bx_crispytuner`, $200.00, utility-metering,vocal)
- bx_delay 2500 (`bx_delay-2500`, $100.00, synths-and-effects,reverb-delay)
- bx_digital V3 (`bx_digital-v3`, $150.00, eq,mastering)
- bx_distorange (`bx_distorange`, $29.00, guitar-bass)
- bx_dynEQ V2 (`bx_dyneq-v2`, $125.00, compressor-limiter,eq,mastering)
- bx_enhancer (`bx_enhancer`, $75.00, consoles-channel-strips)
- bx_glue (`bx_glue`, $99.00, compressor-limiter,mastering)
- bx_greenscreamer (`bx_greenscreamer`, $29.00, guitar-bass)
- bx_hybrid V2 (`bx_hybrid-v2`, $100.00, eq)
- bx_limiter (`bx_limiter`, $75.00, compressor-limiter,mastering)
- bx_limiter True Peak (`bx_limiter-true-peak`, $150.00, compressor-limiter,mastering)
- bx_masterdesk Classic (`bx_masterdesk-classic`, $79.00, mastering)
- bx_masterdesk PRO (`brainworx-bx_masterdesk-pro`, $175.00, compressor-limiter,eq,mastering)
- bx_masterdesk True Peak (`bx_masterdesk-true-peak`, $150.00, mastering)
- bx_mastering studio (`bx_mastering-studio`, $299.00)
- bx_megadual (`bx_megadual`, $75.00, guitar-bass)
- bx_megasingle (`bx_megasingle`, $79.00, guitar-bass)
- bx_metal2 (`bx_metal2`, $29.00, guitar-bass)
- bx_meter (`bx_meter`, $49.00, utility-metering)
- bx_oberhausen (`bx_oberhausen`, $125.00, synths-and-effects,virtual-instruments-synths)
- bx_opto (`bx_opto`, $100.00, compressor-limiter)
- bx_opto Pedal (`bx_opto-pedal`, $29.00, compressor-limiter,guitar-bass)
- bx_panEQ (`bx_paneq`, $125.00, eq,utility-metering)
- bx_pulsar (`brainworx-bx_pulsar`, $69.00, synths-and-effects,reverb-delay)
- bx_rockergain100 (`bx_rockergain100`, $75.00, guitar-bass)
- bx_rockrack V3 (`bx_rockrack-v3`, $75.00, guitar-bass)
- bx_rockrack V3 Player (`bx_rockrack-v3-player`, $79.00, guitar-bass)
- bx_rooMS (`bx_rooms`, $100.00, synths-and-effects,reverb-delay)
- bx_saturator V2 (`bx_saturator-v2`, $100.00, character-saturation)
- bx_shredspread (`bx_shredspread`, $49.00, guitar-bass)
- bx_solo (`bx_solo`, $29.00, utility-metering)
- bx_stereomaker (`bx_stereomaker`, $50.00, mastering,utility-metering)
- bx_subfilter (`bx_subfilter`, $79.00)
- bx_subsynth (`bx_subsynth`, $75.00, character-saturation)
- bx_tonebox (`bx_tonebox`, $69.00, character-saturation,synths-and-effects,virtual-instruments-synths)
- bx_townhouse Buss Compressor (`bx_townhouse-buss-compressor`, $150.00, character-saturation,compressor-limiter,mastering)
- bx_tuner (`bx_tuner`, $19.00, guitar-bass)
- bx_yellowdrive (`bx_yellowdrive`, $29.00, guitar-bass)
- niveau filter (`niveau-filter`, $49.00, eq)

### Chandler Limited (1)

- GAV19T (`gav19t`, $50.00, guitar-bass)

### Cut Classic (1)

- High Flyer (`high-flyer`, $49.00)

### Dangerous Music (1)

- BAX EQ (`bax-eq`, $125.00, eq,mastering)

### Diezel (2)

- Herbert (`herbert`, $75.00, guitar-bass)
- VH4 (`vh4`, $75.00, guitar-bass)

### DS Audio (2)

- TANTRA 2 (`tantra-2`, $100.00, character-saturation)
- Thorn (`thorn`, $100.00, synths-and-effects,virtual-instruments-synths)

### Elysia (6)

- Phil's Cascade (`phils-cascade`, $125.00, character-saturation)
- alpha compressor V2 (`elysia-alpha-compressor-v2`, $150.00, compressor-limiter,mastering)
- karacter (`karacter`, $75.00, character-saturation,mastering)
- mpressor (`mpressor`, $100.00, compressor-limiter,mastering)
- museq (`museq`, $75.00, eq,mastering)
- nvelope (`nvelope`, $100.00, compressor-limiter)

### ENGL (3)

- E646 VS (`e646-vs`, $50.00, guitar-bass)
- E765 RT (`e765-rt`, $50.00, guitar-bass)
- Savage 120 (`savage-120`, $75.00, guitar-bass)

### fiedler audio (2)

- splat (`splat`, $99.00, synths-and-effects,reverb-delay,spatial-audio)
- stage (`stage`, $99.00, synths-and-effects,reverb-delay,spatial-audio,utility-metering)

### Friedman (3)

- BE-100 (`be-100`, $75.00, guitar-bass)
- Buxom Betty (`buxom-betty`, $75.00, guitar-bass)
- DS-40 (`ds-40`, $75.00, guitar-bass)

### Fuchs (2)

- Overdrive Supreme 50 (`overdrive-supreme-50`, $75.00, guitar-bass)
- Train II (`train-ii`, $75.00, guitar-bass)

### Fuse Audio Labs (5)

- Ocelot Bundle (`ocelot-bundle`, $320.00, marketplace)
- Ocelot Clipper (`ocelot-clipper`, $80.00, marketplace)
- Ocelot Limiter (`ocelot-limiter`, $80.00, marketplace)
- Ocelot Octaver (`ocelot-octaver`, $80.00, marketplace)
- Ocelot Upmixer (`ocelot-upmixer`, $80.00, marketplace)

### Gallien-Krueger (1)

- 800RB (`800rb`, $75.00, guitar-bass)

### Gforce Software (11)

- AXXESS (`axxess`, $79.99, marketplace)
- IconDrum (`icondrum`, $79.99, marketplace)
- MAP (`map`, $119.99, marketplace)
- Minimonsta2 (`minimonsta2`, $119.99, marketplace)
- Novation Bass Station (`novation-bass-station`, $119.99, marketplace)
- Oberheim DMX (`gforce-software-oberheim-dmx`, $79.99, marketplace)
- Oberheim OB-X (`oberheim-ob-x`, $119.99, marketplace)
- Oberheim TVS Pro (`oberheim-tvs-pro`, $119.99, marketplace)
- Oddity3 (`oddity3`, $119.99, marketplace)
- VSM IV (`vsm-iv`, $119.99, marketplace)
- impOSCar3 (`imposcar3`, $119.99, marketplace)

### Harris Doyle (1)

- Natalus DSCEQ (`natalus-dsceq`, $150.00, character-saturation,eq)

### HEARS (1)

- Perfection (`perfection`, $129.00, utility-metering)

### HUM Audio Devices (1)

- LAAL (`laal`, $129.00)

### Karanyi Sounds (1)

- Wavesurfer (`wavesurfer`, $59.00, character-saturation,synths-and-effects,reverb-delay)

### Kiive Audio (2)

- Tape Face (`tape-face`, $100.00, character-saturation)
- XTComp (`xtcomp`, $75.00, compressor-limiter)

### Knif Audio (2)

- Knifonium (`knifonium`, $150.00, synths-and-effects,virtual-instruments-synths)
- Soma (`soma`, $200.00, character-saturation,eq,mastering)

### Krotos (4)

- Dehumaniser 2 (`dehumaniser-2`, $399.00, marketplace)
- Igniter (`igniter`, $437.00, marketplace)
- Reformer Pro (`reformer-pro`, $399.00, marketplace)
- Weaponiser Basic (`krotos-weaponiser-basic`, $199.00, marketplace)

### Lindell Audio (14)

- 354E (`354e`, $75.00, compressor-limiter,mastering)
- 50 Series (`50-series`, $175.00, consoles-channel-strips)
- 69 Series (`69-series`, $175.00, consoles-channel-strips)
- 6X-500 (`6x-500`, $15.00, character-saturation,eq)
- 7X-500 (`7x-500`, $15.00, character-saturation,compressor-limiter)
- 80 Series (`80-series`, $125.00, consoles-channel-strips)
- 902 De-Esser (`902-de-esser`, $50.00, vocal)
- ChannelX (`channelx`, $75.00, consoles-channel-strips)
- EQ825 (`lindell-audio-eq825`, $150.00, eq,mastering)
- MBC (`mbc`, $150.00, compressor-limiter,mastering)
- MU-66 (`mu-66`, $75.00, compressor-limiter,mastering)
- PEX-500 (`pex-500`, $15.00, eq)
- SBC (`sbc`, $150.00, compressor-limiter)
- TE-100 (`te-100`, $75.00, character-saturation,eq,mastering)

### Looptrotter (1)

- SA2RATE 2 (`sa2rate-2`, $125.00, character-saturation)

### Louder Than Liftoff (2)

- Chop Shop (`chop-shop`, $50.00, eq)
- SILVER BULLET mk2 (`silver-bullet-mk2`, $175.00, character-saturation,mastering)

### Manley (1)

- ecliptic (`manley-ecliptic`, $199.00, eq,mastering)

### Maor Appelbaum Mastering & Hendyamps (1)

- THE OVEN (`the-oven`, $175.00, character-saturation,mastering)

### Mastering The Mix (11)

- ANIMATE (`animate`, $80.00, marketplace)
- BASSROOM (`bassroom`, $80.00, marketplace)
- EXPOSE 2 (`expose-2`, $80.00, marketplace)
- FASTER MASTER (`faster-master`, $80.00, marketplace)
- FUSER (`fuser`, $80.00, marketplace)
- LEVELS (`levels`, $80.00, marketplace)
- LIMITER (`limiter`, $80.00, marketplace)
- MIXROOM (`mixroom`, $80.00, marketplace)
- REFERENCE 3 (`reference`, $80.00, marketplace)
- RESO (`reso`, $80.00, marketplace)
- STEREOVAULT (`stereovault`, $80.00, marketplace)

### Metropolis Studios (1)

- The Bern Unit (`metropolis-studios-the-bern-unit`, $149.00, compressor-limiter,mastering)

### Millennia (2)

- NSEQ-2 (`nseq-2`, $100.00, eq,mastering)
- TCL-2 (`tcl-2`, $100.00, compressor-limiter,mastering)

### Mixland (1)

- Vac Attack (`vac-attack`, $125.00, compressor-limiter)

### Mäag Audio (4)

- EQ2 (`eq2`, $50.00, eq,vocal)
- EQ4 (`eq4`, $115.00, eq,mastering,vocal)
- EQ4 MS (`eq4-ms`, $125.00, eq,mastering)
- Magnum-K (`magnum-k`, $150.00, compressor-limiter,mastering)

### NEOLD (8)

- BIG AL (`big-al`, $125.00, character-saturation,eq)
- OLDTIMER (`oldtimer`, $125.00, synths-and-effects,reverb-delay)
- RZ062 (`rz062`, $125.00, character-saturation,eq)
- U17 (`u17`, $125.00, character-saturation,compressor-limiter)
- U2A (`u2a`, $125.00, compressor-limiter,vocal)
- V76U73 (`v76u73`, $125.00, character-saturation,consoles-channel-strips)
- WARBLE (`warble`, $125.00, character-saturation)
- WUNDERLICH (`wunderlich`, $125.00, character-saturation,mastering)

### Noveltech (2)

- Character (`character`, $50.00, compressor-limiter,vocal)
- Vocal Enhancer (`vocal-enhancer`, $50.00, vocal)

### PA FREE (6)

- 254E (`254e`, $79.00, free-plugins)
- Soft Limit (`softlimit`, $29.00, free-plugins)
- bx_boom V3 (`bx_boom-v3`, $19.00, character-saturation,free-plugins)
- bx_console N (`bx_console-n`, $149.00, consoles-channel-strips,free-plugins)
- bx_masterdesk (`bx_masterdesk`, $79.00, free-plugins)
- bx_refinement V3 (`bx_refinement-v3`, $99.00, character-saturation,free-plugins)

### Plugin Alliance (23)

- Analog Legends Bundle (`analog-legends-bundle`, $1077.00)
- Apogee Fall '26 Bundle (`apogee-fall-bundle`, $1133.00)
- Avid Carbon Bundle (`avid-carbon-bundle`, $996.00)
- Avid Inner Circle Bundle (`avid-inner-circle-bundle`, $550.00)
- Avid MBox Bundle (`avid-mbox-bundle`, $943.00)
- Black Lion Audio Bundle (`black-lion-audio-bundle`, $328.00)
- CORE Subscription (`core`, $14.99)
- Guitar & Bass Bundle (`guitar-bass-bundle`, $3946.00)
- Guitar & Bass Essentials Bundle (`guitar-bass-essentials-bundle`, $1440.00)
- Komplete 14/15 Collectors Edition PA Bundle (`komplete-collectors-edition-pa-bundle`, $2043.00)
- Komplete 14/15 Standard PA Bundle (`komplete-standard-pa-bundle`, $797.00)
- Komplete 14/15 Ultimate PA Bundle (`komplete-ultimate-pa-bundle`, $1395.00)
- MAGIX Producer Bundle (`magix-producer-bundle`, $598.00)
- MAGIX Ultimate Bundle (`magix-ultimate-bundle`, $1495.00)
- Made by Brainworx Bundle (`made-by-brainworx-bundle`, $6430.00)
- Made by Brainworx Essentials Bundle (`made-by-brainworx-essentials-bundle`, $2990.00)
- NEOLD Bundle (`neold-bundle`, $875.00)
- PRO Subscription (`pro`, $29.99)
- PreSonus Bundle (`presonus-bundle`, $496.00)
- RME Bundle (`rme-bundle`, $498.00)
- Universal Audio Bundle (`universal-audio-bundle`, $417.00)
- Welcome to PABX Bundle (`welcome-to-pabx-bundle`, $1195.00)
- bx_SSL Collection (`bx_ssl-collection`, $1346.00)

### ProAudioDSP (1)

- DSM V3 (`dsm-v3`, $100.00, compressor-limiter,mastering)

### Purple Audio (1)

- MC77 (`mc77`, $125.00, compressor-limiter)

### Shadow Hills (3)

- Mastering Compressor (`mastering-compressor`, $150.00, compressor-limiter,mastering)
- Mastering Compressor Class A (`mastering-compressor-class-a`, $165.00, compressor-limiter,mastering)
- OptoMax (`optomax`, $150.00, compressor-limiter,mastering)

### SPL (16)

- Attacker Plus (`attacker-plus`, $25.00, compressor-limiter,utility-metering)
- BiG (`spl-big`, $149.00, mastering)
- De-Esser Collection (`de-esser-collection`, $75.00, vocal)
- De-Verb Plus (`de-verb-plus`, $25.00, synths-and-effects,reverb-delay,utility-metering)
- DrumXchanger (`drumxchanger`, $50.00, utility-metering)
- EQ Ranger Plus (`eq-ranger-plus`, $75.00, eq)
- Free Ranger (`free-ranger`, $49.00, eq)
- HawkEye (`hawkeye`, $125.00, mastering,utility-metering)
- IRON (`iron`, $150.00, character-saturation,mastering)
- Machine Head (`machine-head`, $125.00, character-saturation,mastering)
- Mo-Verb Plus (`mo-verb-plus`, $25.00, compressor-limiter,synths-and-effects,reverb-delay,utility-metering)
- PQ (`pq`, $175.00, eq,mastering)
- Passeq (`passeq`, $100.00, eq,mastering)
- Transient Designer Plus (`transient-designer-plus`, $100.00, compressor-limiter)
- TwinTube (`twintube`, $100.00, character-saturation)
- Vitalizer MK3-T (`vitalizer-mk3-t`, $149.00, eq,mastering)

### Suhr (2)

- PT100 (`pt100`, $75.00, guitar-bass)
- SE100 (`se100`, $75.00, guitar-bass)

### Swivel Audio (5)

- BDE (`bde`, $99.00, character-saturation)
- Click Boom (`click-boom`, $49.00, compressor-limiter)
- HitStrip (`hitstrip`, $169.00, compressor-limiter,consoles-channel-strips,eq,mastering)
- Knocktonal (`knocktonal`, $69.00, eq)
- Spread (`spread`, $39.00, utility-metering)

### Three-Body Technology (3)

- Cenozoix Compressor (`cenozoix-compressor`, $112.00, compressor-limiter)
- Kirchhoff-EQ (`kirchhoff-eq`, $150.00, eq,mastering)
- Trinity Shaper (`trinity-shaper`, $100.00, compressor-limiter,mastering)

### THX (1)

- Spatial Creator (`spatial-creator`, $125.00, synths-and-effects,reverb-delay,spatial-audio,utility-metering)

### TOMO Audiolabs (1)

- LISA (`lisa`, $200.00, eq,mastering)

### Unfiltered Audio (18)

- BYOME (`byome`, $125.00, character-saturation,eq)
- Bass-Mint (`bass-mint`, $75.00, eq,utility-metering)
- Battalion (`battalion`, $199.00, synths-and-effects,virtual-instruments-synths)
- Dent 2 (`dent-2`, $25.00, character-saturation,eq)
- Fault (`fault`, $50.00, character-saturation,vocal)
- G8 (`g8`, $35.00, utility-metering)
- Indent 2 (`indent-2`, $15.00, character-saturation)
- Instant Delay (`instant-delay`, $25.00, synths-and-effects,reverb-delay)
- LION (`lion`, $100.00, synths-and-effects,virtual-instruments-synths)
- LO-FI-AF (`lo-fi-af`, $75.00, character-saturation)
- Needlepoint (`needlepoint`, $75.00, character-saturation,utility-metering)
- SILO (`silo`, $90.00, synths-and-effects,reverb-delay)
- Sandman (`sandman`, $25.00, synths-and-effects,reverb-delay)
- Sandman Pro (`sandman-pro`, $50.00, synths-and-effects,reverb-delay)
- SpecOps (`specops`, $65.00, character-saturation)
- TAILS (`tails`, $75.00, synths-and-effects,reverb-delay)
- TRIAD (`triad`, $150.00, character-saturation,compressor-limiter,synths-and-effects,reverb-delay)
- Zip (`zip`, $75.00, compressor-limiter)

### Vertigo (3)

- VSC-2 (`vsc-2`, $75.00, compressor-limiter,mastering)
- VSM-3 (`vsm-3`, $75.00, character-saturation)
- VSS-2 (`vss-2`, $129.00, character-saturation,consoles-channel-strips)