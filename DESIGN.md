---
name: Freddy Guerra Portfolio
description: Editorial Paper & Ink portfolio for web developer Freddy Guerra (@Nattitor).
colors:
  paper: "#f6f7f8"
  paper-alt: "#eceef1"
  surface: "#ffffff"
  plate-dark: "#16181d"
  ink: "#14161a"
  ink-secondary: "#3b4048"
  ink-muted: "#555b66"
  accent: "#b33f24"
  accent-deep: "#8f2f19"
  rule: "#d5d9e0"
  rule-strong: "#848b96"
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
  header-nav-link:
    textColor: "{colors.ink-secondary}"
    height: "44px"
    padding: "0 10px"
  project-plate:
    backgroundColor: "{colors.paper-alt}"
    rounded: "{rounded.lg}"
    padding: "12px"
---

# Design System: Freddy Guerra Portfolio

## Overview

**Creative North Star: "The Architectural Monograph"**

An uncluttered daylight editorial showcase grounded in crisp architectural mineral paper, deep charcoal ink, hairline rules, and a single Rioplatense terracotta accent. It rejects dark-mode SaaS template habits—no ambient radial glow blobs, no starfields, no floating bottom docks, no neon cyan gradients, and no decorative eyebrows above headings.

Authority comes from proportion, genuine project substance, and typographic contrast between an editorial display serif (`Newsreader`), a disciplined technical humanist sans (`IBM Plex Sans`), and restrained tabular monospace (`IBM Plex Mono`). One subtle terracotta horizontal rule draws across the hero divider on load when motion is allowed; everything else sits calm and tactile.

**Key Characteristics:**
- Crisp mineral paper ground (`#f6f7f8`) with pure white surface panels (`#ffffff`) and cool stone mats (`#eceef1`).
- Strict 1px hairline structure (`#d5d9e0` and `#848b96`) separating projects, metadata facts, and sections without drop shadows.
- Persistent top header navigation with always-visible language control (`ES` / `EN`) and `IntersectionObserver` scroll-spy.
- Flat matte dark archival backdrop (`#16181d`) reserved solely for framing dark UI screenshots and brand plates inside stone mats.

## Colors

A daylight paper-and-ink palette anchored by crisp mineral paper and a single disciplined terracotta accent.

### Primary
- **Rioplatense Terracotta** (`#b33f24`): Primary action fills, active navigation indicators, external primary link accents, and the hero divider bar.
- **Terracotta Deep** (`#8f2f19`): Hover fill on primary buttons and live clipboard confirmation copy.

### Neutral
- **Architectural Mineral Paper** (`#f6f7f8`): Primary document canvas and sticky top header surface.
- **Cool Stone** (`#eceef1`): Recessed mat surrounding project plates and hover fill for secondary buttons.
- **Crisp Surface** (`#ffffff`): Elevated card surfaces for stack groups, social profiles, and technology chips, as well as text over terracotta fills.
- **Archival Plate** (`#16181d`): Flat matte background exclusively inside dark project specimen frames (`Nattitor Analytics Dashboard` and `Vellura`).
- **Ink Charcoal** (`#14161a`): Primary headings, brand wordmark, email display, and high-emphasis values.
- **Ink Secondary** (`#3b4048`): Body descriptions, project highlights, and default navigation links.
- **Ink Muted** (`#555b66`): Supporting metadata, section dates, fact labels, and footer legal text (minimum 5.7:1 contrast on stone and 6.3:1 on paper).
- **Paper Rule** (`#d5d9e0`): Subtle 1px structural dividers between project rows, metadata rows, and panel boundaries.
- **Rule Strong** (`#848b96`): Interactive borders on secondary buttons and language toggle controls (>=3.2:1 non-text contrast).

### Named Rules
- **The One Terracotta Rule.** Terracotta (`#b33f24`) signals primary actions, active location, and focus rings—never full-bleed backgrounds or decorative gradients.
- **The No-Halo Rule.** Every surface uses solid colors and crisp 1px borders (`#d5d9e0`); radial gradients, colored glows, and frosted glass blur are banned.

## Typography

**Display Font:** `Newsreader` (with `Georgia, serif`)  
**Body Font:** `IBM Plex Sans` (with `system-ui, sans-serif`)  
**Label/Mono Font:** `IBM Plex Mono` (with `ui-monospace, monospace`)

**Character:** Literary sharpness meets engineering precision. `Newsreader` gives `h1`–`h3` and project titles distinct editorial authority, `IBM Plex Sans` keeps descriptions and lists highly legible at every density, and `IBM Plex Mono` is reserved strictly for technology tags, timezone notation (`UTC−3`), years, and the language code toggle.

### Hierarchy
- **Display** (`600`, `clamp(2.75rem, 6.2vw, 5.25rem)`, `line-height: 0.98`, `tracking: -0.03em`): Page hero name (`Freddy Guerra`).
- **Headline** (`600`, `clamp(1.875rem, 3.6vw, 2.75rem)`, `line-height: 1.1`, `tracking: -0.025em`): Major section headings (`Projects`, `About`, `Contact`).
- **Title** (`600`, `clamp(1.375rem, 2.4vw, 1.875rem)`, `line-height: 1.18`, `tracking: -0.02em`): Individual project titles, section lead statement, and email display.
- **Subhead** (`500`, `1.125rem`, `line-height: 1.5`, `tracking: -0.015em`): Header wordmark, hero statement, and subpanel headings.
- **Body** (`400`, `1rem`, `line-height: 1.65`, measure `52ch`–`62ch`): Narrative copy, project descriptions, actions, and fact values with `text-wrap: pretty`.
- **Caption** (`500`, `0.875rem`, `line-height: 1.5`): Navigation links, highlights, fact labels, language toggle, status messages, and footer copy.
- **Label** (`500`, `0.8125rem`, `line-height: 1.4`): Technology chips and header `@Nattitor` handle (`>=13px` minimum everywhere).

### Named Rules
- **The Bare Heading Rule.** Headings (`h1`, `h2`, `h3`) stand alone without decorative kickers or eyebrows above them, balanced with `text-wrap: balance`.
- **The 13px Floor Rule.** No visible UI text renders below `0.8125rem` (`13px`) on any viewport, and primary navigation labels stay `>=0.875rem` (`14px`).

## Layout

Single-column reading rhythm bounded by a centered `min(100% - 2rem, 68rem)` container (`min(100% - 4rem, 68rem)` at `>=640px`). Above `900px`, the hero splits horizontally (`1.05fr / 0.95fr`), project showcases arrange as centered two-column editorial rows (`1.15fr / 1fr`) separated by horizontal rules, and both About and Contact split (`1.5fr / 1fr`). All CSS grid tracks carry `min-width: 0` so `200%` text scaling produces zero horizontal overflow.

## Elevation & Depth

Surfaces are flat by default; depth is communicated strictly through stepped mineral tones (`#f6f7f8`, `#eceef1`, `#ffffff`) and 1px hairline borders (`#d5d9e0`), with zero drop shadows.

### Named Rules
- **The Flat-Paper Rule.** Zero box-shadows on cards, headers, or buttons; visual separation relies on background contrast and 1px borders.

## Shapes

Restrained architectural geometry: crisp `4px` corners on technology chips, `6px` corners on buttons and inner image plates, and `10px` corners on outer project frames and about/social panels. Full pill (`999px`) chrome is deliberately avoided.

## Components

### Buttons
- **Shape:** Grounded rectangle (`6px` radius), `min-height: 44px`, `padding: 0.65rem 1.25rem`.
- **Primary:** Terracotta fill (`#b33f24`), white surface text (`#ffffff`), `1px solid #b33f24`.
- **Hover / Focus:** Transitions smoothly (`150ms`) to deep terracotta (`#8f2f19`) or cools secondary surface to `#eceef1`; `:focus-visible` shows a `2px solid #b33f24` ring with `3px` offset.
- **Secondary:** Crisp surface (`#ffffff`) with strong hairline border (`#848b96`) and ink charcoal text (`#14161a`).

### Chips
- **Style:** `1px solid #d5d9e0` border, crisp surface (`#ffffff`) or mineral paper (`#f6f7f8`) background, `4px` radius, `IBM Plex Mono` `13px` (`0.8125rem`).
- **State:** Static informational tags grouped into `<=4` items per capability category; never interactive filter pills unless item count warrants filtering.

### Cards / Containers
- **Corner Style:** `10px` radius on outer project plates (`#eceef1` mat) and stack/social panels (`#ffffff`).
- **Background:** Flat solid fills (`#eceef1`, `#ffffff`, or `#16181d` inside dark media plates).
- **Shadow Strategy:** None (Flat-Paper Rule).
- **Border:** `1px solid #d5d9e0`.
- **Internal Padding:** `12px` mat around `6px`-rounded inner media plate (`align-self: start` so mats wrap plates cleanly); `24px` inside stack and social panels.

### Navigation
- Persistent sticky top `<header>` (`#f6f7f8` surface, `1px solid #d5d9e0` bottom rule) with brand home link (`Freddy Guerra @Nattitor`), 3 anchor links (`Projects`, `About`, `Contact`), `IntersectionObserver` scroll-spy (`2px solid #b33f24` active bottom bar), and an always-visible `ES`/`EN` toggle button (`44×44px`).

## Do's and Don'ts

### Do:
- **Do** keep `prefers-reduced-motion: reduce` targeted to spatial transforms and the hero rule draw while preserving subtle `150ms` color/border transitions.
- **Do** frame dark project screenshots inside a flat matte `#16181d` plate at native aspect ratio (`align-self: start`) so no UI details clip or stretch.
- **Do** sync accessible button labels with visible dynamic state (`Copy email` -> `Copying…` -> `Email copied`).

### Don't:
- **Don't** add eyebrows/kickers above headings, floating bottom pill docks, glowing cyan badges, starfield textures, or radial ambient glows.
- **Don't** place `mailto:` or in-page anchor links under `ArrowUpRight`; reserve `ArrowUpRight` strictly for `target="_blank"` external sites.
- **Don't** render interactive controls or metadata labels smaller than `13px` (`0.8125rem`).
