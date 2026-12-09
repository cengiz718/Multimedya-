---
name: "Vakit — Arşiv: Yeşil Sistem (kullanılmıyor)"
description: "Low-RAM optimized, D-pad remote-ready dark streaming design system for Vakit across Android TV and Android Mobile."
---

## Overview

Vakit is a multi-format Turkish multimedia platform unifying Live TV, Radio, Movies, Series, and Education on both Android TV and Android Mobile. Its visual language is **High-Contrast Dark Editorial**: deep charcoal-slate surfaces eliminate pure-black halation on living-room screens, while flat tonal layering replaces GPU-heavy blurs and multi-pass shadows so the interface stays instantaneous even on entry-level 1–2 GB RAM Android TV boxes and phones. Every interactive card and control carries an unmistakable 2px emerald focus ring for effortless D-pad remote navigation.

## Colors

The palette anchors on deep charcoal-slate (`#111316`) for restful cinema viewing, paired with vibrant emerald (`#4EDEA3` / `#10B981`) for active focus and primary playback actions, and warm coral (`#FB7185`) reserved strictly for live broadcast indicators (`CANLI`).

- **Surface & Containers:** Stepped neutral tones (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) create clear visual hierarchy without drop shadows.
- **Primary (Emerald):** Signals D-pad focus, active navigation, and primary playback CTAs.
- **Live / Secondary (Coral):** Reserved for live TV/Radio broadcast badges and active stream indicators.

```yaml
colors:
  primary: "#4EDEA3"
  on-primary: "#003824"
  primary-container: "#10B981"
  on-primary-container: "#002113"
  secondary: "#FFB2B9"
  on-secondary: "#67001F"
  secondary-container: "#891933"
  on-secondary-container: "#FFDADC"
  live: "#FB7185"
  on-live: "#400010"
  tertiary: "#FFB3AF"
  on-tertiary: "#650911"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  background: "#111316"
  on-background: "#E2E2E6"
  surface: "#111316"
  surface-dim: "#0C0E11"
  surface-bright: "#37393D"
  surface-container-lowest: "#0C0E11"
  surface-container-low: "#1A1C1F"
  surface-container: "#1E2023"
  surface-container-high: "#282A2D"
  surface-container-highest: "#333538"
  on-surface: "#E2E2E6"
  on-surface-variant: "#BBCABF"
  outline: "#86948A"
  outline-variant: "#3C4A42"
  inverse-surface: "#E2E2E6"
  inverse-on-surface: "#2F3034"
```

## Typography

Vakit pairs **Outfit** for geometric, wide-screen legible display titles with **DM Sans** for compact metadata and descriptions, and **IBM Plex Mono** for broadcast timecodes, channel numbers, and tabular durations. Every headline larger than 32px includes a `-mobile` counterpart for Android Mobile screens.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Vakit uses an **8px base grid** (with a 4px half-step) across both form factors:
- **Android TV (1280px+):** A slim 76px collapsed left navigation rail keeps 90%+ of the viewport dedicated to content rails and the hero spotlight, with generous 32px–48px overscan-safe margins.
- **Android Mobile (390px):** A fluid single-column feed with 16px horizontal gutters, horizontally scrollable content rails, and a persistent 64px bottom navigation bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
  page-margin-mobile: 16px
```

## Elevation & Depth

**Flat Tonal Layers (Low-RAM Optimized):** To guarantee 60fps D-pad scrolling on low-RAM Android TV hardware, Vakit uses **zero `backdrop-blur` and zero heavy drop shadows**. Depth is communicated strictly through surface container steps (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) and crisp `1px` `outline-variant` borders where needed. Focused TV elements receive a high-contrast `2px` `primary` ring (`ring-2 ring-primary`) and subtle scale (`scale-[1.03]`).

## Shapes

Media cards use `12px` (`md`) corners so poster artwork feels modern without clipping edge details. Interactive buttons, category chips, and live badges use `8px` (`DEFAULT`) or `full` pill radii for immediate touch and D-pad affordance.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is ultra-fast and GPU-composited (`transform` and `opacity` only) to avoid frame drops on low-spec Android devices. D-pad focus transitions complete in `120ms`. Nothing loops or animates purely for decoration.

```yaml
motion:
  focus-shift:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Concise, editorial, and inviting in natural Turkish. Never use marketing buzzwords.
- **Capitalisation:** Sentence case for section headers, button labels, and titles (`Canlı TV`, `Şimdi İzle`, `Eğitime Devam Et`). Uppercase only for short `CANLI` or `4K` / `HD` micro-badges.
- **Action Labels:** Direct verb phrases (`Hemen İzle`, `Yayını Dinle`, `Listeme Ekle`, `Kaldığın Yerden Devam Et`).
- **Numbers & Timecodes:** Always tabular (`tabular-nums`) with `IBM Plex Mono` for durations (`1s 42dk`), channel numbers (`CH 04`), and radio frequencies (`98.4 FM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** highlight one focused card on Android TV with a clear 2px `primary` focus ring and remote-friendly action hints.
- **Do** keep card metadata to at most 2 lines (title + 1 concise metadata line) for instant living-room readability.
- **Don't** use `backdrop-blur`, glassmorphism, or heavy multi-layer box shadows (hurts low-RAM Android TV performance).
- **Don't** use pure `#000000` backgrounds or purple-blue neon gradients.
