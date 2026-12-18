---
name: Tafsir Chowdhury Portfolio
description: Architectural editorial portfolio pairing warm ivory paper surfaces, hairline craftsmanship, and authentic brand-colored utility controls.
colors:
  canvas-light: "#FAF9F6"
  surface-light: "#F1EFEA"
  ink-light: "#181A20"
  ink-muted-light: "#5A606E"
  canvas-dark: "#0F1117"
  surface-dark: "#171A23"
  ink-dark: "#F3F4F6"
  ink-muted-dark: "#A1A8B5"
  indigo-primary: "#4F46E5"
  indigo-dark: "#818CF8"
  terracotta-warm: "#C8563D"
  amber-dark: "#F59E0B"
typography:
  display:
    fontFamily: "var(--font-inter), Inter, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "var(--font-inter), Inter, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "var(--font-inter), Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label-mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  md: "12px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.indigo-primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "#4338CA"
---

# Design System: Tafsir Chowdhury Portfolio

## Overview
**Creative North Star: "The Architectural Studio Monograph"**
Inspired by warm editorial surfaces (Anthropic's paper canvas), developer hairline precision (Linear's ruled ledgers), and restrained typographic scale (Vercel/Framer discipline). Every section establishes its own clear structure—without decorative dots, floating ambient blur blobs, or repeating 3-card filler.

## Colors
- **Light Mode**: Warm Ivory Paper (`#FAF9F6`) paired with Soft Stone panels (`#F1EFEA`), Obsidian Ink (`#181A20`), and Cool Graphite (`#5A606E`).
- **Dark Mode**: Midnight Ink (`#0F1117`) paired with Elevated Charcoal (`#171A23`), Crisp Paper (`#F3F4F6`), and Slate (`#A1A8B5`).
- **Purposeful Accents**: Electric Indigo (`#4F46E5` / `#818CF8`) for primary actions and active navigation; Terracotta/Amber (`#C8563D` / `#F59E0B`) for founder/academic highlights; authentic brand colors on social icons by default.

## Typography
- **Inter** carries display headlines (`-0.035em` tracking, `text-wrap: balance`), section headings, and `65ch` prose (`text-wrap: pretty`).
- **Monospace (`tabular-nums`)** is reserved strictly for measurements, dates, project counts, and architecture metadata.

## Layout
- Single centered `max-w-4xl` editorial column with responsive horizontal gutters (`px-4 sm:px-8 lg:px-12`) and generous section separation (`border-t` hairlines + `space-y-16 sm:space-y-20`).
- Section variety by design: Hero (side-by-side thesis + portrait), About (12-col split essay + ruled Engineering Standards ledger), Experience (hairline-ruled expandable career ledger), Education (two-track Academic Timeline vs. Verified Credentials), Skills (1 + 2×2 technology matrix), Featured Projects (4 on `/`, filterable 9 on `/projects`).

## Elevation & Depth
- Hairline 1px borders (`rgba(24,26,32,0.09)` light / `rgba(255,255,255,0.09)` dark) and tonal contrast establish depth cleanly; ambient halos and floating decorative orbs are avoided.

## Shapes
- Buttons & inputs use `12px` (`rounded-xl`), cards & ledgers use `16px` (`rounded-2xl`), and the floating bottom Dock uses a `rounded-full` capsule without bottom indicator dots.

## Components
- Interactive controls preserve `>=40px–44px` hit areas, visible `focus-visible` outlines, stationary outer bounds on hover (inner media/icons scale gently), and `MotionConfig reducedMotion="user"` compliance.

## Do's and Don'ts
- **Do**: Keep `Founder of BOONEC` stacked under `Full-Stack Web Developer` on `< lg` screens and inline on `lg+`; keep 4 featured projects on `/` with the full filterable catalog on `/projects`; use `Mine.Logo.jpeg` (bold mark) for favicons & the homepage closing seal and `Me.Logo.jpeg` (compact framed mark) for sub-page navigation anchors.
- **Don't**: Add decorative circles/dots beside headings, floating gradient blurs behind the layout, hardcoded non-theme modal/frame backgrounds, or self-moving outer card hover targets.
