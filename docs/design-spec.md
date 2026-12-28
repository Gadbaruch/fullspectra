# Fullspectra — Design spec (approved mockup, 6 Dec 2026)

The source of truth for markup, styles and behaviour is `reference/mockup-main.dc.html` (the live prototype: https://claude.ai/artifact/LcZ3qqYZYq8QczPGaRQ82t). That file is a design-canvas component: an HTML template with `{{ }}` holes, `<sc-if>` / `<sc-for>` blocks and a JS class whose `renderVals()` holds the sample data and interaction logic. Read it for exact values; don't try to run it outside the canvas.

## Tokens

### Colour
| Token | Value | Use |
|---|---|---|
| bg | `#0C0F14` | page; radial top glow `#161C26 → #0C0F14` |
| bar | `#0E1218` / `#0B0E13` / `#090C10` | category row / shelf row / sub-shelf row |
| panel | `linear-gradient(180deg,#171C25,#12161D)` | cards, tiles |
| border | `#1F2530`, `#232A36`, `#262D3A` | hairlines, panel outlines |
| text | `#E6EAF2` | primary |
| text-2 | `#A9B1C0`, `#9AA3B5` | secondary, summaries |
| text-3 | `#7C8597`, `#6B7487` | labels, meta |
| muted | `#4A5468`, `#3A4354` | placeholders, separators |

Category accents: Workstations `#6FD3FF` · Instruments `#B79CFF` · Effects `#FF8FC0` · Utilities `#8EEBCB` · Toys `#F2E28A` · Code `#FFB98F`.

Filter colours: Runs on `#6FD3FF` · Format `#B79CFF` · Price gradient `#4FD8C8 → #B79CFF` · Level gradient `#7EE08A → #F2E28A → #FF7F7F`. Feel keywords: one hue each (map in the mockup, `KC`), falling back to the spectrum list.

Rainbow (logo, primary buttons): logo `#6FD3FF → #B79CFF → #FF8FC0 → #FFB98F → #F2E28A`; button `linear-gradient(90deg,#8FDCFF,#C6B2FF 35%,#FFA8CC 65%,#FFC9A3)` with dark text `#0C0F14`, weight 500, inset top highlight.

### Type
- Manrope 200/300/400/500. Body 300, card text 400. Page titles and card names 500 (page title 32px; home headline up to 44px); listing name 200, 44px.
- Labels and section headings are sentence case in Manrope 500 (14px in the filter column, 19–22px on pages). JetBrains Mono is only for code and for the numbers on sliders; no tracked capitals (since 15 Dec 2026).
- Logo: Manrope 300, 22px, letter-spacing 5px, gradient text.
- **Accessibility:** thin type on dark needs checking at real sizes (WCAG AA). Don't go below weight 300 for text under 18px.

### Shape and depth
- Radius: cards 16px, tiles 12px, buttons 8–10px, labels 6–7px, chips 8px.
- Raised surfaces: `inset 0 1px 0 rgba(255,255,255,0.05–0.08)` top highlight + `0 0 0 1px` hairline + soft drop shadow. No glows.
- Motion: 150–200ms ease; cards lift 2px on hover; card image strips auto-swipe (7.5s loop) on hover only.

## Components
- **Category bar item:** icon (20px stroke, category colour) + name; current = category colour + 2px bottom inset line.
- **Shelf / sub-shelf row item:** text 13px / 12px; current = category colour + 1px bottom line. A small corner connector at the row start shows the hierarchy.
- **Path:** mono 11px uppercase crumbs separated by `/`, each clickable.
- **Shelf card (15 Dec 2026):** name 20px/500 + count · wide drawing of what the tools do (`src/lib/prints.ts`) · one sentence, 14px/400 · three best-known tools as captioned pictures. Hover plays the drawing's own motion once (`src/styles/prints.css`). On phones: a compact row, text left, drawing right.
- **Sub-shelf tile:** the same card, smaller, without the tools.
- **Category panel (home):** icon + name 24px/500 + count · one sentence · every shelf as a direct link with its icon.
- **Sheet:** cards sit edge to edge, divided by 1px hairlines; no radius, gradient or shadow.
- **Label (active filter):** 26px high, coloured text, background colour at ~5% alpha, 1px inset outline at ~18% alpha; × appears on hover/focus.
- **Keyword tag (on rows and listing):** same tint recipe, 22–26px high, not clickable on rows in MVP (clickable to keyword page later).
- **Checkbox option:** 13px box; checked fills with the group colour.
- **Range slider:** stops as click targets; rail shows the gradient at 22% opacity; the selected range shows it at full strength (clip-path); two white thumbs with a 2px ring in their position's colour; end labels below; value text tinted with the colour at the middle of the range.
- **Tool row (15 Dec 2026):** grid `200px | 1fr | 150px`, hairline separators, whole row clickable. Picture in a fixed 16:10 frame, shown whole · name 21px/500 + maker · the summary's first sentence, complete · up to two things that set it apart (points the sentence already makes are skipped) · feels · price 19px/500, level, reach, platforms. Curated list picks use the same layout.
- **Save (28 Dec 2026):** a heart, outline when off, filled `#FF8FC0` when on. On rows a 40px round button at the far right; on a listing a secondary button beside Visit developer ("Save" / "Saved"). A small message at the bottom confirms, with Undo after removing. The header shows heart + count once something is saved, and "1 on sale" in mint (on phones the count turns mint).
- **Community tile:** type + OFFICIAL / UNOFFICIAL / NONE FOUND badge + one-line note; official = mint outline; none found = 50% opacity.
- **Buttons:** primary = rainbow; secondary = slate raised; ghost = text only; icon button 38px.

## Layout
- Max content width 1320px, side padding 32px.
- Home and category grids: `repeat(auto-fill, minmax(240px, 1fr))`, gap 16px.
- Shelf page: `240px filter column | list`, gap 44px.
- Listing page: `1.2fr | 1fr`, gap 56px, two independent columns; then alternatives and similar tools as picture sheets across the full width. Right column: kind, name 40px/500, maker, summary (first sentence larger), one panel with price, platforms and Visit developer/stores, what sets it apart, each feel with its reason, details.

## Mobile
- Header: logo, search icon.
- Category bar: horizontally scrollable icons.
- Shelf and sub-shelf rows collapse into one "Browse" control (or the path itself) that opens the tree; the cards on each page still navigate.
- Filter column becomes a "Filters" button opening a full-height sheet with the same sections; active labels stay above the list.
- Tool rows: small picture beside name, price and level; the sentence below at full width, then one differentiator and the feels. Listing page: picture, name, price panel, description, then the rest.

## Copy
Short, plain, a bit of personality, no hype. Category/shelf descriptions and intros are drafted in `data/taxonomy.json`.

## Screens still to design during the build
Keyword results (grouped by category), new & weird feed, search results, curator review queue (mobile-first). Old-style drafts of keyword results and review queue are in the canvas.
