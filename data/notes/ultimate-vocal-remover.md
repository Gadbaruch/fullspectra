# Ultimate Vocal Remover: curator notes

For data/listings/ultimate-vocal-remover.md. Never shown on the site.

## Pending keywords
- free → n/a (price is a filter, not a keyword)
- local / offline → suggest: new (processing runs on your own machine)

## Missing / to check
- Rechecked 2026-12-07 against ultimatevocalremover.com, the README (raw.githubusercontent.com) and the git history (tags, commits). github.com web pages (releases, discussions) returned 403 in this session, so the Releases and Discussions links were not opened; they are standard repo paths.
- Risk label: the README tells macOS users to disable Gatekeeper (`spctl --master-disable`) and strip the quarantine flag to bypass notarization, so the Mac build is not notarized. The skill sets `use at your own risk` for unsigned downloads; risk_label left at none pending Gad's decision (official open-source repo, long track record).
- UVR6: site says Windows release on 11 Dec 2026, Mac and Linux after. Update last_update, platforms_note and the interface image when it ships.
- Demos: candidate videos checked with YouTube oEmbed on 2026-12-07; any that no longer exist (or were AI-generated demo channels) were dropped.
- Mention dates for MusicRadar, MusicTech and SOS not seen; mention notes are from search summaries, not full reads (outlets blocked in this session).
- Community: the official site links only donations (Buy Me a Coffee) and a contact email; no Discord or socials on the site or README. GitHub Discussions kept (not opened: github.com blocked).
- Industry use: dedicated searches (SOS, MusicTech, MusicRadar, Mix, Tape Op, Attack) found no named producer use. Equipboard not checked.
- Bundles Demucs (already listed as data/listings/demucs.md, Code › AI models); consider cross-linking as related.

## History
- 2026-12-07 draft created by agent (empty-shelves batch), requested by Gad; filed under Stem separation: the GitHub README calls it a "GUI for a Vocal Remover that uses Deep Neural Networks"
- 2026-12-07 demos added after YouTube oEmbed checks (7 verified)
- 2026-12-07 1 official interface image(s) added (sources in permission)
- 2026-12-07 facts rechecked against ultimatevocalremover.com, the GitHub README (raw) and the repo git history: first_release confidence low → high (first commit and v2.2.0-GUI tag 2020-07-20); last_update_note dated (v5.6 Sep 2023, DirectML beta 15 Jan 2025, UVR6 announced for 11 Dec 2026); platforms_note adds 64-bit, GPU minimum, DirectML build, non-notarized Mac app; developer_note adds that Anjok07 is now sole main developer; Donate link added
- 2026-12-07 approved by Gad (batch approval of the 12 empty-shelves drafts); risk_label kept at none (Gad accepted the default; Mac build not notarized, see Missing)
- 2026-12-10 backfilled to v13 (judgement, Claude, audit): 3 differentiators, checked against all 11 other live listings on the shelf. Facts from the listing's own summary and fields. Comparison sentence moved out of the Summary.
- 2026-12-10 differentiators re-checked against new shelf peer `stemroller` (batch 16 merge): still hold, `peers_checked` updated (Claude).
- 2026-12-19 differentiators re-checked against new shelf peer(s) stemtab: still hold; `peers_checked` updated (Claude, social finds round).
- 2026-12-31 peer check against Simple Stems, UNMIX::DRUMS: comparative claims searched, nothing to change (agent loop).
