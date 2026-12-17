---
name: Freddy Guerra Portfolio
description: Astronomical Monograph portfolio (Admire Vega / α Lyrae daylight-to-nocturne editorial system) for web developer Freddy Guerra (@Nattitor).
colors:
  paper: "#f6f7fa"
  paper-alt: "#eceff5"
  surface: "#ffffff"
  plate-dark: "#131525"
  night-canvas: "#0e111f"
  night-band: "#15192b"
  night-surface: "#1c2138"
  night-closing: "#090b15"
  nocturne-surface: "#1a1e33"
  nocturne-rule: "#2a304d"
  nocturne-rule-strong: "#556085"
  ink: "#121521"
  ink-secondary: "#383f4d"
  ink-muted: "#535b6b"
  starlight: "#ffffff"
  starlight-secondary: "#d6dce8"
  starlight-muted: "#a5b0c6"
  accent: "#3865a1"
  accent-deep: "#24497d"
  vega-starlight: "#7aa0cf"
  vega-starlight-hover: "#9ab9de"
  gold: "#8a651f"
  gold-plate: "#c8a45e"
  gold-plate-hover: "#d6ba82"
  error-dark: "#f2a1a1"
  rule: "#d5dae5"
  rule-strong: "#818999"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.875rem, 3.6vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.375rem, 2.4vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  email:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "clamp(1.125rem, 2.2vw, 1.45rem)"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  subhead:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.015em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  caption:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "10.4px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10.4px 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.paper-alt}"
    textColor: "{colors.ink}"
  button-gold:
    backgroundColor: "{colors.gold-plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10.4px 20px"
    height: "44px"
  button-gold-hover:
    backgroundColor: "{colors.gold-plate-hover}"
    textColor: "{colors.ink}"
  button-nocturne-secondary:
    backgroundColor: "{colors.nocturne-surface}"
    textColor: "{colors.starlight}"
    rounded: "{rounded.md}"
    padding: "10.4px 20px"
    height: "44px"
  header-utility-btn:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 8px"
    height: "44px"
  header-nav-link:
    textColor: "{colors.ink-secondary}"
    height: "44px"
    padding: "0 10px"
  project-plate:
    backgroundColor: "{colors.plate-dark}"
    rounded: "{rounded.lg}"
    padding: "0px"
---

# Design System: Freddy Guerra Portfolio

## Overview

**Creative North Star: "The Astronomical Monograph — α Lyrae"**

A three-act daylight-to-nocturne (and stepped nocturnal dark-mode) editorial showcase grounded in observatory mineral paper, twilight stone, matte Starry Nocturne plates, 1px hairline rules, and the official **Admire Vega** (*Uma Musume: Pretty Derby* / *Starry Nocturne*) palette translated into print-grade web craft. It rejects dark-mode SaaS template habits—no ambient radial glow blobs, no starfield wallpapers, no floating bottom docks, no glassmorphism blur, no 4-point AI sparkles, and no decorative eyebrows above headings.

Authority comes from tonal contrast across the three bands (**Light default:** `#f6f7fa` Observatory Mineral Paper for Hero & Projects → `#eceff5` Twilight Stone for About → `#131525` Starry Nocturne for Contact & Footer; **Stepped Dark mode:** `#0e111f` Night Canvas → `#15192b` Night Band with `#1c2138` Night Surface → `#090b15` Night Closing), genuine project substance, and typographic contrast between an editorial display serif (`Newsreader`), a disciplined technical humanist sans (`IBM Plex Sans`), and restrained tabular monospace (`IBM Plex Mono`). One horizontal rule draws across the hero divider accompanied by a single non-looping gold pass (*"Like a Shooting Star"*), anchoring at a permanent gold meridian tick and a discreet static hairline Lyra engraving (`α Lyrae` reticle and `ε Lyrae` twin pair).

**Key Characteristics:**
- **Three-act tonal architecture (Light + Stepped Dark):** Daylight `#f6f7fa` → `#eceff5` → `#131525`, and Nocturnal Dark `#0e111f` → `#15192b` → `#090b15`, preserving Peak-End contrast and plate separation (`#131525`) across both themes.
- Strict 1px hairline structure (`#d5dae5` / `#818999` on daylight; `#2a304d` / `#556085` on dark and closing nocturne) separating projects, metadata facts, and sections without drop shadows.
- Persistent compact sticky top header (unsticking automatically under `200%` text zoom or short viewports) with `44×44px` theme toggle (`portfolio-theme` cookie) and `44×44px` single language toggle (`portfolio-lang` cookie + `?lang=en` URL sync), plus mount-aware scroll-spy.
- Clickable project plates inside flat matte Starry Nocturne archival frames (`#131525`) with explicit destination cues (`Demo ↗` / `GitHub ↗`): real dashboard screenshot (`01`, `608×307` framed without upscaling on tablet) and curated brand specimen (`02` for `Vellura`) with Star Gold registration ticks (`#c8a45e`).
- Deliberate astronomical bookends: static twin availability dot, asymmetric twin-star signature on the `FG` monogram, permanent hero meridian tick + static `LyraMark`, `α Lyrae` Star Gold footer colophon, and developer console banner.

## Colors

A daylight-to-nocturne observatory palette anchored by Admire Vega's signature blue, Starry Nocturne surfaces, and ribbon gold across light and stepped-dark grounds.

### Primary
- **Vega Blue** (`#3865a1`): Daylight primary action fills, active navigation indicators, clickable plate borders/links, and focus rings (`5.93:1` with white, `5.53:1` on paper).
- **Vega Race Deep** (`#24497d`): Hover fill on daylight primary buttons (`9.04:1` with white).
- **Vega Starlight** (`#7aa0cf`): Dark-theme primary buttons (`6.6:1` with `#121521` ink), dark-theme links/active indicators (`7.5:1` on `#0e111f`), and `LyraMark` star accents (`7.1:1` on `#131525`).
- **Vega Starlight Hover** (`#9ab9de`): Hover fill for dark-theme primary buttons (`9.1:1` with `#121521` ink).

### Gold Accents
- **Ribbon Gold Editorial** (`#8a651f`): Daylight markings—monogram secondary star, twin availability dot, hero meridian tick, project index numbers, lock notice icon, and `α Lyrae` daylight reticle (`4.95:1` on paper, `5.30:1` on white).
- **Star Gold Plate** (`#c8a45e`): Active gold across dark acts and Starry Nocturne (`#131525` / `#0e111f` / `#090b15`)—primary Contact CTA fill (`7.69:1` with `#121521` ink), dark-mode gold markings/indexes/meridian tick, Contact top lead rule, `Vellura` specimen registration marks, footer `α Lyrae` colophon, and OpenGraph accents.
- **Star Gold Hover** (`#d6ba82`): Hover fill for the Star Gold primary button and clipboard success confirmation on nocturne surfaces (`9.8:1` on `#131525` / with `#121521`).

### Neutral (Daylight)
- **Observatory Mineral Paper** (`#f6f7fa`): Daylight opening Hero, Projects, and sticky top header canvas.
- **Twilight Stone** (`#eceff5`): Daylight full-bleed About band, project specimen mats, and hover fill for daylight secondary buttons.
- **Crisp Surface** (`#ffffff`): Daylight elevated practice panel inside About, technology chips, secondary buttons, and header utility controls.
- **Nocturne Ink** (`#121521`): Daylight primary headings, brand wordmark, and dark ink over `#c8a45e` Star Gold and `#7aa0cf` Vega Starlight button fills (`16.97:1` on paper, `7.69:1` on `#c8a45e`).
- **Ink Secondary** (`#383f4d`): Daylight body copy, project highlights, and default navigation links (`9.87:1` on paper).
- **Ink Muted** (`#535b6b`): Daylight supporting metadata, years, and fact labels (`6.37:1` on paper, `5.93:1` on stone).
- **Cartographic Rule** (`#d5dae5`): Subtle 1px structural dividers on daylight paper and stone.
- **Rule Strong** (`#818999`): Interactive borders on daylight secondary buttons, header utility toggles, plate frames, and daylight `LyraMark` paths.

### Neutral & Semantic (Stepped Dark Mode & Starry Nocturne Closing Folio)
- **Night Canvas** (`#0e111f`): Dark-mode Act 1 canvas for Header, Hero, and Projects—separates cleanly from `#131525` project plates and `#15192b` About band.
- **Night Band** (`#15192b`): Dark-mode Act 2 full-bleed About band.
- **Night Surface** (`#1c2138`): Dark-mode Act 2 elevated practice panel, technology chips, secondary buttons, and header utility buttons.
- **Night Closing** (`#090b15`): Dark-mode Act 3 full-bleed Contact and Footer closing folio, bounded above by `#2a304d` and the `#c8a45e` lead rule.
- **Starry Nocturne Plate** (`#131525`): Daylight Contact and Footer closing folio, dark-mode stepped secondary Contact button (`#090b15`), OpenGraph card ground, and project media specimen plates across both themes (`1px solid #556085` in dark mode).
- **Nocturne Surface** (`#1a1e33`): Daylight stepped surface for the Contact secondary button (`Send email`) on `#131525`.
- **Nocturne Rule** (`#2a304d`): 1px structural hairlines across dark acts and the closing nocturne folio, plus hover surface for dark utility/secondary buttons.
- **Nocturne Rule Strong** (`#556085`): Interactive border on dark secondary buttons, dark header toggles, dark plate frames, and dark `LyraMark` constellation lines.
- **Starlight** (`#ffffff`): Primary headings, monospace email display, social profile labels, and primary dark-mode text (`>=15.8:1` across dark acts).
- **Starlight Secondary** (`#d6dce8`): Blue-tinted secondary body copy, `Vellura` workflow ledger, and footer return link on dark grounds (`>=13.6:1`, never neutral gray).
- **Starlight Muted** (`#a5b0c6`): Blue-tinted metadata, external link arrows, colophon labels, and `Vellura` header tags (`>=8.1:1`).
- **Error Dark** (`#f2a1a1`): Semantic clipboard error text and alert icon on `#131525` / `#090b15` (`9.7:1`).

### Named Rules
- **The Three-Act Tonal Cadence Rule.** Light mode steps `#f6f7fa` → `#eceff5` → `#131525`; Dark mode steps `#0e111f` → `#15192b` → `#090b15`—preserving contrast, plate separation (`#131525`), and Peak-End memory in both themes.
- **The Vega Blue & Ribbon Gold Rule.** Vega Blue (`#3865a1`) + Ribbon Gold (`#8a651f`) own daylight accents; Vega Starlight (`#7aa0cf`) + Star Gold (`#c8a45e`) own dark-mode and closing nocturne accents to maintain WCAG AA contrast.
- **The No-Halo Rule.** Every surface uses solid colors and crisp 1px borders; radial gradients, colored glows, starfield wallpapers, and frosted glass blur are banned.
- **The Single Shooting Star Rule.** The hero divider executes one ~1.1s non-looping gold pass on load when motion is allowed, anchors permanently at a gold meridian tick, and renders completely static under `prefers-reduced-motion: reduce`.

## Typography

**Display Font:** `Newsreader` (with `Georgia, serif`)  
**Body Font:** `IBM Plex Sans` (with `system-ui, sans-serif`)  
**Label/Mono Font:** `IBM Plex Mono` (with `ui-monospace, monospace`)

**Character:** Literary sharpness meets observatory precision. `Newsreader` gives `h1`–`h3` and project titles editorial authority, `IBM Plex Sans` keeps descriptions and lists highly legible across light and dark grounds, and `IBM Plex Mono` is reserved strictly for technology tags, timezone notation (`UTC−3`), plate indexes (`01` / `02`), plate destination cues, the contact email address, astronomical coordinates (`α Lyrae`), and the single `EN`/`ES` header toggle.

### Hierarchy
- **Display** (`600`, `clamp(2.75rem, 6.2vw, 5.25rem)`, `line-height: 0.98`, `tracking: -0.03em`): Page hero name (`Freddy Guerra`).
- **Headline** (`600`, `clamp(1.875rem, 3.6vw, 2.75rem)`, `line-height: 1.1`, `tracking: -0.025em`): Major section headings (`Projects`, `About`, `Contact`).
- **Title** (`600`, `clamp(1.375rem, 2.4vw, 1.875rem)`, `line-height: 1.18`, `tracking: -0.02em`): Individual project titles and section lead statement.
- **Email Mono** (`500`, `clamp(1.125rem, 2.2vw, 1.45rem)`, `line-height: 1.4`, `tracking: -0.015em`): Direct contact address (`Ryufg.100@gmail.com`) inside the closing nocturne block.
- **Subhead** (`500`, `1.125rem`, `line-height: 1.5`, `tracking: -0.015em`): Header wordmark, hero statement, and subpanel headings.
- **Body** (`400`, `1rem`, `line-height: 1.65`, measure `52ch`–`62ch`): Narrative copy, project descriptions, actions, and fact values with `text-wrap: pretty`.
- **Caption** (`500`, `0.875rem`, `line-height: 1.5`): Navigation links, highlights, fact labels, status messages, and footer copy.
- **Label** (`500`, `0.8125rem`, `line-height: 1.4`): Technology chips (`<=4` per project), header `@Nattitor` handle, specimen metadata, plate cues, header language toggle, and `α Lyrae` footer colophon (`>=13px` minimum everywhere).

### Named Rules
- **The Bare Heading Rule.** Headings (`h1`, `h2`, `h3`) stand alone without decorative kickers, eyebrows, or numbered chapter badges beside `h2` headings, balanced with `text-wrap: balance`.
- **The 13px Floor Rule.** No visible UI text renders below `0.8125rem` (`13px`) on any viewport, and primary navigation labels stay `>=0.875rem` (`14px`).

## Layout

Bounded editorial reading column (`min(100% - 2rem, 68rem)`, expanding to `min(100% - 4rem, 68rem)` at `>=640px`) nested inside full-bleed tonal bands (`Observatory Mineral Paper → Twilight Stone → Starry Nocturne` in light; `Night Canvas → Night Band → Night Closing` in dark). Above `900px`, the hero aligns from the top (`align-items: start`, `1.05fr / 0.95fr`), project showcases arrange as two-column plates (`1.15fr / 1fr`, filling the reading column width across tablet and mobile with a real dashboard screenshot `608×307` framed without upscaling on tablet), and About/Contact split (`1.5fr / 1fr`) with distinct panel vs. borderless nocturne treatments. All CSS grid tracks carry `min-width: 0` so `200%` text scaling produces zero horizontal overflow.

## Elevation & Depth

Surfaces are flat by default; depth is communicated strictly through stepped observatory tones (`#f6f7fa`, `#eceff5`, `#ffffff`, `#131525`, `#1a1e33` in light; `#0e111f`, `#15192b`, `#1c2138`, `#131525`, `#090b15` in dark) and 1px hairline borders, with zero drop shadows.

### Named Rules
- **The Flat-Paper Rule.** Zero box-shadows on cards, headers, or buttons; visual separation relies on tonal bands and 1px borders.

## Shapes

Restrained architectural geometry: crisp `4px` corners on technology chips and plate destination tags, `6px` corners on buttons, header utility toggles, and inner media plates, and `10px` corners on outer project frames and About panel. Full pill (`999px`) chrome is deliberately avoided.

## Components

### Buttons
- **Shape:** Grounded rectangle (`6px` radius), `min-height: 44px`, `padding: 0.65rem 1.25rem`.
- **Primary (`button-primary`):** Vega Blue (`#3865a1` with `#ffffff` ink, hovering to `#24497d`) in light mode; Vega Starlight (`#7aa0cf` with `#121521` ink, hovering to `#9ab9de`) in dark mode.
- **Secondary (`button-secondary`):** Elevated surface (`#ffffff` / `#1c2138`) with strong hairline border (`#818999` / `#556085`) and primary text (`#121521` / `#ffffff`), hovering to `#eceff5` / `#2a304d`.
- **Nocturne Primary (`button-gold`):** Star Gold fill (`#c8a45e`), nocturne ink text (`#121521`), hovering to `#d6ba82`.
- **Nocturne Secondary (`button-nocturne-secondary`):** Closing stepped surface (`#1a1e33` in light / `#131525` in dark), `#556085` border, starlight text (`#ffffff`), hovering to `#c8a45e` border.
- **Focus:** `:focus-visible` shows a `2px` ring (`#3865a1` in light, `#7aa0cf` in dark, `#c8a45e` inside the closing band) with `3px` offset.

### Chips
- **Project technology labels:** Plain `IBM Plex Mono` `13px` (`0.8125rem`) text, without button-like borders or filled surfaces. These describe the stack; they are not filters or links.
- **State:** Static informational tags capped at `<=4` per project to respect cognitive chunking.

### Cards / Containers
- **Corner Style:** `10px` radius on project specimen plates (`#131525` with `1px solid #818999` in light / `#556085` in dark, zero nested inner cards) and About practice panel (`#ffffff` / `#1c2138`).
- **Project Plates:** Wrapped directly in clickable `<a>` links (`project-plate-link`) pointing to the live dashboard (`01`, tagged `Demo ↗`) or public source repository for login-gated `Vellura` (`02`, tagged `GitHub ↗`), highlighting border and cue in Vega Blue / Star Gold on hover/focus.
- **Project actions:** Keep `Open application` before `View code` in both dossiers, with the app action visually primary. Keep the Vellura sign-in disclosure beside its app action. The dashboard destination cue belongs in a separate archival ledger below the image, never over chart content; preserve the original `608×307` image without upscaling.
- **Shadow Strategy:** None (Flat-Paper Rule).

### Navigation
- Compact sticky top `<header>` (`var(--bg-canvas)` surface, `1px solid var(--border-rule)` bottom rule; automatically reverts to `position: static` under `200%` text zoom or short viewports `<=500px`): single compact row from `360px` upward (hiding full wordmark below `640px` while retaining `44×44px` `FG` home monogram link), expanding at `>=640px` to full name (`>=768px` adds `@Nattitor`), 3 section links (`Projects`, `About`, `Contact`), mount-synced `scroll` + `getBoundingClientRect` (`requestAnimationFrame`) scroll-spy (`aria-current="location"`), and two quiet `44×44px` utility controls (`Moon`/`Sun` theme toggle synced via `portfolio-theme` cookie + single `EN`/`ES` toggle synced via `portfolio-lang` cookie and `?lang=en`).
- Below `360px`, use an intentional grid: home and section links on the first row, utility controls right-aligned on the second, preserving source/focus order. At normal single-row sizes, navigation underlines sit on the header rule; the active home link uses only the FG frame stroke, never a wordmark underline. Keep at least `8px` between mobile section links without reducing the `14px` navigation type.

## Do's and Don'ts

### Do:
- **Do** keep `prefers-reduced-motion: reduce` targeted to spatial transforms, the hero rule draw, and the single-pass shooting star while preserving subtle `150ms` color/border transitions.
- **Do** frame dark project specimens inside `#131525` plates as real clickable links with explicit destination cues, keeping `Vellura` as an authentic Starry Nocturne archival brand specimen without fabricating screenshots.
- **Do** pair sign-in notices directly inline beside the gated `Open application` action and signal external tabs uniformly (`ArrowUpRight`).
- **Do** keep every text node inside dark/nocturne grounds tinted (`#ffffff`, `#d6dce8`, `#a5b0c6`, `#c8a45e`, `#d6ba82`, `#7aa0cf`, `#f2a1a1`)—never flat neutral gray.

### Don't:
- **Don't** add eyebrows/kickers above headings, numbered chapter badges next to `h2` headings, floating bottom pill docks, starfield wallpaper textures, or radial ambient glows.
- **Don't** render interactive controls or metadata labels smaller than `13px` (`0.8125rem`) or touch targets under `44×44px`.
- **Don't** animate hover zoom on non-interactive images.
