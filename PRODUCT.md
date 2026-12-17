# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, technical recruiters, engineering leads, and freelance clients evaluating Freddy Guerra for remote web development roles or project collaboration, across both Spanish and English.

## Product Purpose

Personal web developer portfolio presenting Freddy Guerra's shipped applications (`Nattitor Analytics Dashboard` and `Vellura`), public source code, architectural focus, and direct ways to get in touch.

## Positioning

An honest, code-backed developer portfolio with zero inflated claims, fake testimonials, or generic vanity metrics—letting working applications and clear React, Next.js, TypeScript, and Supabase engineering speak first.

## Operating Context

Bilingual Spanish/English single-page showcase (`/` defaults to Spanish; `/?lang=en` serves English SSR directly and persists the `portfolio-lang` cookie). Designed for deployment on Vercel or a self-hosted Node/Next.js server with per-request nonce Content Security Policy.

## Capabilities and Constraints

- Dynamic SSR with per-request cryptographic nonce CSP (`src/proxy.ts`) and strict security headers (`next.config.ts`).
- Bilingual UI (`es` and `en`) with cookie persistence and URL query override (`?lang=en` / `?lang=es`), paired with a Light/Dark theme switcher persisted via `portfolio-theme` SSR cookie (zero flash).
- WCAG 2.1 AA accessibility compliance, keyboard navigation, `prefers-reduced-motion` support, `forced-colors` support, and `>=44px` touch targets.
- Zero external analytics, trackers, or third-party scripts.
- Explicitly deferred / undecided product items: custom domain email (using `Ryufg.100@gmail.com` for now), downloadable PDF CV (not yet supplied), and `Miru` (omitted until a real public artifact exists).

## Brand Commitments

- Primary identity: **Freddy Guerra**, developer handle **@Nattitor** (GitHub and LinkedIn).
- Aesthetic homage to **Admire Vega** (*Uma Musume: Pretty Derby* / `α Lyrae`): Vega Blue (`#3865a1` / `#7aa0cf`) and Ribbon/Star Gold (`#8a651f` / `#c8a45e`) accents, stepped Starry Nocturne bands (`#131525` closing in Light; `#0e111f → #15192b → #090b15` in Dark) and `#131525` archival plates, a discreet hairline Lyra asterism featuring the `ε Lyrae` twin pair, a single-pass "Like a Shooting Star" hero rule, an `α Lyrae` footer colophon, and a developer console signature—keeping verified engineering work primary.
- `Vellura` displays its original local mark (`public/images/projects/vellura-logo.svg`) rather than an interface screenshot, and clearly states that the live app requires sign-in.
- `Nattitor Analytics Dashboard` presents its real dashboard screenshot (`public/images/projects/nattitor-dashboard.webp`).

## Evidence on Hand

- `public/images/projects/nattitor-dashboard.webp` (`608x307` dashboard screenshot).
- `public/images/projects/vellura-logo.svg` (original Vellura brand asset).
- Live applications and source repositories: `https://nattitor-dashboard.vercel.app/` (`https://github.com/Nattitor/b2b-dashboard`) and `https://vellura-ai.vercel.app/` (`https://github.com/Nattitor/Vellura`).
- Social profiles: `https://github.com/Nattitor` and `https://linkedin.com/in/Nattitor`.
- Explicitly absent (must not be fabricated): Vellura UI screenshots, downloadable CV/resume PDF, client testimonials, or commercial metrics not visible in the linked repositories.

## Product Principles

1. Show verified work before decoration: real apps, repos, and architectural responsibilities lead the experience.
2. Honesty over hype: document real constraints (like sign-in gates) and omit placeholder projects until they exist.
3. Direct bilingual access: remote recruiters must be able to read and share the English experience cleanly without hunting for hidden controls.
4. Accessible and resilient by default: keyboard, reduced-motion, small-screen zoom, and clipboard fallbacks remain first-class requirements.
