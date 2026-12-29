# Theremin: curator notes

For data/listings/femur-theremin.md. Never shown on the site.

## Pending keywords
- theremin / sci-fi → suggest: new (closest Feel used: spacey)
- scuzzy / noisy → suggest: gritty (used)

## Missing / to check
- Slug `femur-theremin` so it won't clash with other theremins (none listed yet).
- Developer: "Femur Design" is the name on the App Store copyright (© 2016 Femur Design) and in 2014 press; the App Store seller is Luke Phillips, and femurdesign.com is now his portfolio ("Femur — Luke Phillips"). "UK-based" is from Laughing Squid (2014). New developer; developers.yaml has no entry (run `npm run tidy -- --developers`). His other projects BlokDust and Omni aren't listed yet (BlokDust is mentioned only in tone-js's mentions); Funputs (Comet, Orbit, Cluster MIDI instruments, 2026) might be a future listing.
- Facts about controls come from the live page and its JS bundle (app-a83b5849d1ea47927780.js): pitch = x position × 15 Hz (continuous, no scale), y = filter frequency, 8 voices, waveforms sine/square/triangle/sawtooth (triangle default), delay 0–500 ms (default 225), feedback 0–100 (50), scuzz 0–1000 (50). In 2014 Dangerous Minds said height set volume; today height sets the filter (App Store reviews also mention the y-axis filter).
- The browser version's record button shows "Recorder / Looper only works in the app". Did not test the record button in the browser myself; the message text is from the bundle.
- last_update 2026-11 is the Last-Modified header of the web app's script (20 Nov 2026), a server date, not a changelog; it may be a redeploy rather than a feature change.
- Android: the page's "Get the app" Android link (Google Play, com.femurdesign.theremin) returns 404, so Android is not listed. The "Desktop" link goes to a Chrome Web Store app (ghajldemkobafmgejbnjpeohpifhkhjd) that couldn't be opened in the headless browser; Chrome apps are discontinued, so it's left out. Boing Boing (2021) mentions a "$3 desktop/mobile app".
- iOS app: App Store description still says "Compatible with iOS versions 8 - 10" while the info section says iOS 12.1 or later; used the latter. Not tested on a device.
- Filed under Toys › Musical toys: the browser version has no recording, MIDI, scale or volume control and is pitched as something to "experiment with"; making a track with it is unrealistic. The paid app's looper with WAV export pushes it towards an instrument; Instruments › Experimental would be the alternative if the app became the focus.
- Demo: official per the femurdesign.com portfolio (Funputs is Luke Phillips's current project and the @funputs YouTube channel posted the app video; a search result named the channel "Femur Design"). It shows the iOS app, not the browser version. Skipped "Tuco the cat aka Theremin synth master" (same channel) as it may not clearly show the product; not watched.
- App Store quotes Gizmodo, Dangerous Minds and Mashable; the Mashable piece wasn't found or read. Reddit not searchable here; Instagram, TikTok, Equipboard not checked.
- Used by: none found (searches of synth/music press returned no artist use).

## History
- 2026-12-14 created and published by agent from the scout queue (browser instruments for /browser/, Gad asked for 30–50). Filed under Toys › Musical toys: developer describes it as "a multi-touch Web Audio synthesiser" and the App Store copy invites you to "experiment"; the free web version can't record or take MIDI. Differentiators checked against all 38 musical-toys listings; no other theremin-style toy there, but no "only" claim made. Facts from femurdesign.com/theremin (page, meta, JS bundle), femurdesign.com, the US App Store page, Gizmodo, Dangerous Minds, Audiofanzine, Laughing Squid, Boing Boing and YouTube oEmbed.
- 2026-12-16 differentiators re-checked against new shelf peer(s) `manus-laser-harp`: still hold; `peers_checked` updated (agent loop).
- 2026-12-17 differentiators re-checked against new peers (Waltz Loom): still true, no change.
- 2026-12-17 differentiators checked against the new Toaster: still true (agent loop).
- 2026-12-18 differentiators re-checked against new peer Eigendrum; all still hold (agent loop)
- 2026-12-19 differentiators re-checked against new shelf peer Harmony Hands (Mohamed Mosa); all hold (agent loop).
- 2026-12-24 comparative claims checked against new category peer LUMA Air Strings; no change.
- 2026-12-29 peer check against Fart FX: comparative claims searched, nothing to change (agent loop).
