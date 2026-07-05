# Design Language: Paper – design, share, ship

> Extracted from `https://paper.design/` on July 5, 2026
> 3271 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0fa821` | rgb(15, 168, 33) | hsl(127, 84%, 36%) | 6 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 42 |
| `#000000` | hsl(0, 0%, 0%) | 39 |
| `#222222` | hsl(0, 0%, 13%) | 6 |
| `#f8f8f2` | hsl(60, 30%, 96%) | 3 |

### Text Colors

Text color palette: `#222222`, `#020202`, `#ffffff`, `#000000`, `#0fa821`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.5) 100%);
```

```css
background-image: linear-gradient(lab(69.4211 -2.70009 -36.744), lab(57.417 0.637561 -44.0241));
```

```css
background-image: linear-gradient(to right, lab(0 0 0) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(lab(0 0 0) 1px, rgba(0, 0, 0, 0) 1px);
```

```css
background-image: linear-gradient(to right, lab(94.2188 -1.42306 5.34524) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(lab(94.2188 -1.42306 5.34524) 1px, rgba(0, 0, 0, 0) 1px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | background, text, border | 42 |
| `#000000` | text, border | 39 |
| `#222222` | text, border | 6 |
| `#0fa821` | text, border | 6 |
| `#f8f8f2` | background | 3 |

## Typography

### Font Families

- **Inter** — used for body (2268 elements)
- **Matter** — used for all (913 elements)
- **Paper Mono** — used for body (90 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 64px | 4rem | 360 | 64px | -1.28px | h3, span |
| 48px | 3rem | 360 | 48px | -0.96px | h1, p, h2, span |
| 36px | 2.25rem | 600 | 36px | -0.36px | div |
| 24px | 1.5rem | 600 | 28.8px | 0.18px | span |
| 18px | 1.125rem | 400 | 28px | 0.18px | html, head, style, meta |
| 16px | 1rem | 600 | 28px | -0.32px | span |
| 14px | 0.875rem | 400 | 28px | 0.18px | span, div, p, h4 |
| 12px | 0.75rem | 400 | 28px | 0.18px | span, div, pre, p |
| 11px | 0.6875rem | 400 | 28px | 0.18px | span |

### Heading Scale

```css
h3 { font-size: 64px; font-weight: 360; line-height: 64px; }
h1 { font-size: 48px; font-weight: 360; line-height: 48px; }
h3 { font-size: 18px; font-weight: 400; line-height: 28px; }
h4 { font-size: 14px; font-weight: 400; line-height: 28px; }
```

### Body Text

```css
body { font-size: 18px; font-weight: 400; line-height: 28px; }
```

### Font Weights in Use

`400` (3062x), `500` (135x), `600` (24x), `360` (20x), `550` (17x), `480` (13x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-24 | 24px | 1.5rem |
| spacing-30 | 30px | 1.875rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-90 | 90px | 5.625rem |
| spacing-120 | 120px | 7.5rem |
| spacing-240 | 240px | 15rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 36 |
| sm | 4px | 119 |
| md | 8px | 64 |
| lg | 12px | 13 |
| xl | 18px | 3 |
| xl | 24px | 9 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(128, 128, 128, 0.15) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 93px 26px 0px, rgba(0, 0, 0, 0.01) 0px 59px 24px 0px, rgba(0, 0, 0, 0.05) 0px 33px 20px 0px, rgba(0, 0, 0, 0.09) 0px 15px 15px 0px, rgba(0, 0, 0, 0.1) 0px 4px 8px 0px;
```

**xs (inset)** — blur: 0px
```css
box-shadow: rgba(255, 255, 255, 0.12) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.12) 0px -1px 0px 0px inset;
```

**md** — blur: 10px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 4px 10px 0px, rgba(0, 0, 0, 0.12) 0px 2px 4px -1px, rgba(0, 0, 0, 0.12) 0px 0px 4px -1px;
```

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 8px 8px -4px, rgba(0, 0, 0, 0.08) 0px 2px 4px -2px, rgba(0, 0, 0, 0.08) 0px 1px 1px -1px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
```

**xl** — blur: 32px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 16px 32px -16px, rgba(0, 0, 0, 0.08) 0px 8px 16px -8px, rgba(0, 0, 0, 0.04) 0px 4px 8px -4px, rgba(0, 0, 0, 0.02) 0px 2px 4px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
```

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--color-gray-800: lab(27.9756% 0 0);
--color-paper-50: lab(98.8967% -.385851 1.42193);
--tw-inset-ring-shadow: 0 0 #0000;
--color-blue-300: lab(78.6829% -3.10949 -28.2343);
--color-focus: lab(69.3174% -2.26048 -37.0102);
--color-selection: lab(73.8469% -2.06059 -42.5828/.5);
--color-gray-300: lab(78.0416% -.138372 .510192);
--playlist-accent: lab(57.417% .637561 -44.0241);
--playlist-muted: lab(68.8656% 0 -.0000119209);
--color-dark-gray: lab(43.1948% 0 0);
--color-root: lab(94.2188% -1.42306 5.34524);
--color-gray-500: lab(59.7944% -.0000298023 0);
--color-blue-500: lab(57.417% .637561 -44.0241);
--color-gray-50: lab(96.4731% -.395507 1.45847);
--color-gray-900: lab(13.232% 0 0);
--playlist-player-bg: lab(92.6688% -.0000298023 0);
--color-gray-950: lab(8.244% 0 -.00000298023);
--tw-ring-offset-color: #fff;
--color-gray: lab(59.7944% -.0000298023 0);
--playlist-border: lab(90.16% .431716 -1.60234);
--color-gray-700: lab(38.6592% -.0000149012 0);
--color-blue-400: lab(69.4211% -2.70009 -36.744);
--color-gray-400: lab(68.8656% 0 -.0000119209);
--color-gray-600: lab(43.1948% 0 0);
--color-cream: lab(94.2188% -1.42306 5.34524);
--color-white: lab(100% 0 0);
--tw-border-style: solid;
--color-gray-100: lab(92.6335% -.395387 1.45856);
--color-light-blue: lab(78.6829% -3.10949 -28.2343);
--color-background: lab(98.8967% -.385851 1.42193);
--tw-ring-offset-width: 0px;
--color-border: lab(85.9644% -.138432 .510156);
--color-gray-200: lab(85.9644% -.138432 .510156);
--color-foreground: lab(8.244% 0 -.00000298023);
--color-blue: lab(69.4211% -2.70009 -36.744);
--color-black: lab(0% 0 0);
--color-border-dark: lab(13.232% 0 0);
--playlist-accent-soft: lab(78.0209% -2.93991 -18.925);
--color-paper: lab(98.8967% -.385851 1.42193);
--color-note-surface: color-mix(in srgb,lab(94.2188% -1.42306 5.34524)40%,lab(98.8967% -.385851 1.42193));
--card-padding: 40px;
--color-paper-100: lab(94.2188% -1.42306 5.34524);
--color-off-black: lab(8.244% 0 -.00000298023);
```

### Spacing

```css
--text-lg--letter-spacing: .005em;
--text-3xl--letter-spacing: -.02em;
--text-xl--letter-spacing: -.015em;
--spacing: 1px;
--content-min-padding: 28px;
--text-2xl--letter-spacing: -.015em;
--spacing-vw: calc(1vw - 0px/100);
--text-base--letter-spacing: .01em;
--text-4xl--letter-spacing: -.02em;
--text-sm--letter-spacing: .015em;
--tw-space-y-reverse: 0;
--text-xs--letter-spacing: .015em;
```

### Typography

```css
--text-2xl: 40px;
--text-lg: 24px;
--text-2xl--line-height: 48px;
--text-base--line-height: 28px;
--font-weight-caption: 430;
--font-mono: "Paper Mono","SFMono-Regular",Menlo,ui-monospace,monospace;
--text-xl--line-height: 38px;
--font-weight-semibold: 550;
--text-sm: 16px;
--font-weight-semilight: 360;
--text-lg--line-height: 32px;
--playlist-text: lab(10.0558% .37308 -1.34099);
--text-4xl: 64px;
--font-weight-bold: 670;
--text-sm--line-height: 24px;
--text-3xl--line-height: 52px;
--text-3xl: 48px;
--default-font-family: Matter,system-ui;
--text-xs--line-height: 20px;
--text-xs: 14px;
--font-weight-light: 270;
--font-weight-medium: 480;
--font-weight-normal: 400;
--text-4xl--line-height: 68px;
--text-xl: 30px;
--text-base: 18px;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Other

```css
--device-pixel-ratio: 1;
--playlist-raised: lab(95.7192% .136256 -.51055);
--content-scale: .78;
--tw-outline-style: solid;
--lightningcss-dark: ;
--tw-translate-z: 0;
--content-max: 796px;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--body-min-width: 375px;
--tw-translate-y: 0;
--grid-unit: 120px;
--hairline: 1px;
--container-content: min(round(down,max(375px,100*calc(1vw - 0px/100)),48px) - 28px*2,796px);
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-content: "";
--tw-gradient-to: rgba(0, 0, 0, 0);
--body-width: max(375px,100*calc(1vw - 0px/100));
--lightningcss-light: ;
--tw-divide-y-reverse: 0;
--tw-scale-z: 1;
--playlist-canvas: lab(90.1168% -.0000298023 0);
--tw-translate-x: 0;
--tw-gradient-via-position: 50%;
--deco-offset: -238px;
--content-min: round(down,max(375px,100*calc(1vw - 0px/100)),48px) - 28px*2;
--tw-scroll-snap-strictness: proximity;
--tw-scale-x: 1;
--tw-gradient-to-position: 100%;
--playlist-surface: lab(100% 0 0);
--tw-gradient-from-position: 0%;
--scrollbar-width: 0px;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| sm | 640px | min-width |
| md | 720px | min-width |
| 900px | 900px | min-width |
| 1140px | 1140px | min-width |
| 1471px | 1471px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.1s`, `0.15s`, `1s`, `0.3s`, `0.25s`, `0.55s`, `0.5s`, `0.8s`

### Common Transitions

```css
transition: all;
transition: background-color 0.1s, box-shadow 0.1s;
transition: opacity 0.1s;
transition: opacity 0.15s;
transition: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
transition: colors 0.15s, transform 0.15s;
transition: color 0.15s, background-color 0.15s, border-color 0.15s, outline-color 0.15s, text-decoration-color 0.15s, fill 0.15s, stroke 0.15s, --tw-gradient-from 0.15s, --tw-gradient-via 0.15s, --tw-gradient-to 0.15s;
transition: transform 1s cubic-bezier(0.4, 0, 0, 1);
transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
```

### Keyframe Animations

**marquee**
```css
@keyframes marquee {
  0% { transform: translate(0px); }
  100% { transform: translateX(var(--marquee-offset)); }
}
```

**cursor-reveal**
```css
@keyframes cursor-reveal {
  0% { opacity: 0; scale: 0.5; }
  100% { opacity: 1; scale: 1; }
}
```

**cursor-exit**
```css
@keyframes cursor-exit {
  0% { opacity: 1; scale: 1; }
  100% { opacity: 0; scale: 0.5; }
}
```

**enter**
```css
@keyframes enter {
  0% { filter: blur(5px); opacity: 0; transform: translateY(8px); }
}
```

**terminal-chunk-in**
```css
@keyframes terminal-chunk-in {
  0% { opacity: 0; filter: blur(2px); transform: translateY(4px); }
  100% { opacity: 1; filter: blur(); transform: translateY(0px); }
}
```

**doc-video-playback**
```css
@keyframes doc-video-playback {
  0% { opacity: 0; scale: 0.8; }
  20% { opacity: 1; scale: 1; }
  80% { opacity: 1; scale: 1; }
  100% { opacity: 0; scale: 0.8; }
}
```

**index-module_cursor__PQg0P**
```css
@keyframes index-module_cursor__PQg0P {
  50% { opacity: 0; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (20 instances)

```css
.button {
  color: lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (31 instances)

```css
.card {
  background-color: lab(98.8967 -0.385851 1.42193);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 4px 10px 0px, rgba(0, 0, 0, 0.12) 0px 2px 4px -1px, rgba(0, 0, 0, 0.12) 0px 0px 4px -1px;
  padding-top: 40px;
  padding-right: 40px;
}
```

### Links (49 instances)

```css
.link {
  color: lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
}
```

### Navigation (7 instances)

```css
.navigatio {
  background-color: lab(98.8967 -0.385851 1.42193);
  color: lab(8.244 0 -0.00000298023);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 1px 0px 0px;
}
```

### Footer (30 instances)

```css
.foote {
  background-color: lab(98.8967 -0.385851 1.42193);
  color: lab(8.244 0 -0.00000298023);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 18px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 40px 40px 40px 40px;
  border-radius: 0px;
  border: 0px solid lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 40px 40px 40px 40px;
  border-radius: 0px;
  border: 0px solid lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Button — 12 instances, 1 variant

**Variant 1** (12 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 40px 40px 40px 40px;
  border-radius: 0px;
  border: 0px solid lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 40px 40px 40px 40px;
  border-radius: 0px;
  border: 0px solid lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: lab(98.8967 -0.385851 1.42193);
  color: lab(8.244 0 -0.00000298023);
  padding: 40px 40px 40px 40px;
  border-radius: 0px;
  border: 0px solid lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: lab(98.8967 -0.385851 1.42193);
  color: lab(8.244 0 -0.00000298023);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(8.244 0 -0.00000298023);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none lab(8.244 0 -0.00000298023);
  font-size: 18px;
  font-weight: 400;
```

## Layout System

**1 grid containers** and **619 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1080px | 0px |
| 100% | 0px |
| 422px | 0px |
| 427px | 0px |
| 1920px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 540.5px 540.5px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 382x |
| column/nowrap | 237x |

**Gap values:** `10px`, `12px`, `16px`, `18px`, `24px`, `2px`, `30px`, `32px`, `3px`, `40px`, `44px`, `4px`, `60px`, `64px`, `6px`, `80px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 18px | Yes | 1 | Yes | 9545px |
| tablet (768px) | 18px | Yes | 2 | Yes | 9185px |
| desktop (1280px) | 18px | Yes | 2 | Yes | 9312px |
| wide (1920px) | 18px | Yes | 2 | Yes | 9549px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `1` → `2`
- Page height: `9545px` → `9185px`

**768px → 1280px** (tablet → desktop):
- H1 size: `40px` → `48px`

**1280px → 1920px** (desktop → wide):
- H1 size: `48px` → `56px`
- Page height: `9312px` → `9549px`

## Interaction States

### Button States

**""**
```css
/* Hover */
transform: none → matrix(1, 0, 0, 1, 0, 0);
```
```css
/* Focus */
transform: none → matrix(1.1, 0, 0, 1.1, 0, 0);
outline: lab(8.244 0 -0.00000298023) none 3px → lab(69.3174 -2.26048 -37.0102) solid 2px;
```

**"download for Linux"**
```css
/* Focus */
outline: lab(69.3174 -2.26048 -37.0102) none 3px → lab(69.3174 -2.26048 -37.0102) solid 2px;
```

**""**
```css
/* Focus */
outline: lab(8.244 0 -0.00000298023) none 3px → lab(69.3174 -2.26048 -37.0102) solid 2px;
```

### Link Hover

```css
opacity: 0.8 → 0.984941;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 92/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 23 !important rules — prefer specificity over overrides
- 932 duplicate CSS declarations

## Gradients

**6 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | to right | 2 | brand |
| linear | — | 2 | brand |
| linear | to right | 2 | brand |
| linear | — | 2 | brand |

```css
background: linear-gradient(rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.5) 100%);
background: linear-gradient(lab(69.4211 -2.70009 -36.744), lab(57.417 0.637561 -44.0241));
background: linear-gradient(to right, lab(0 0 0) 1px, rgba(0, 0, 0, 0) 1px);
background: linear-gradient(lab(0 0 0) 1px, rgba(0, 0, 0, 0) 1px);
background: linear-gradient(to right, lab(94.2188 -1.42306 5.34524) 1px, rgba(0, 0, 0, 0) 1px);
```

## Z-Index Map

**9 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .w.-.f.u.l.l, div.r.e.l.a.t.i.v.e. .z.-.1.0. .h.-.f.u.l.l. .m.i.n.-.w.-.0. .f.l.e.x.-.1, div.r.e.l.a.t.i.v.e. .z.-.1.0. .p.b.-.[.0.p.x.]. .w.i.d.e.:.p.b.-.[.2.4.0.p.x.] |
| base | -1,5 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .b.g.-.[.u.r.l.(.'./.l.a.y.o.u.t./.t.e.x.t.u.r.e...p.n.g.'.).]. .b.g.-.r.e.p.e.a.t. .o.p.a.c.i.t.y.-.5.0. .m.i.x.-.b.l.e.n.d.-.m.u.l.t.i.p.l.y. .d.a.r.k.:.o.p.a.c.i.t.y.-.3.0. .z.-.[.-.1.]. .m.i.n.-.[.8.8.0.p.x.].:.t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .m.i.n.-.[.8.8.0.p.x.].:.d.u.r.a.t.i.o.n.-.1.0.0, canvas, canvas |

## SVG Icons

**18 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 11 |
| sm | 6 |
| xl | 1 |

**Icon colors:** `currentColor`, `#81ACEC`, `var(--playlist-accent)`, `var(--color-white)`, `var(--playlist-accent-soft)`, `var(--playlist-surface)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Matter | self-hosted | 400, normal | normal |
| Paper Mono | self-hosted | 400, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 101 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 11 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (94x), 0.38:1 (4x), 3:2 (3x), 21:9 (2x), 16:9 (2x), 0.37:1 (1x), 2.13:1 (1x), 2.77:1 (1x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `250ms` | 250 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `800ms` | 800 |

### Easing Families

- **custom** (1 uses) — `cubic-bezier(0.4, 0, 0, 1)`
- **ease-out** (146 uses) — `cubic-bezier(0.16, 1, 0.3, 1)`
- **spring** (5 uses) — `cubic-bezier(0.34, 1.3, 0.64, 1)`
- **ease-in-out** (5 uses) — `ease`

### Spring / Overshoot Easings

- `cubic-bezier(0.34, 1.3, 0.64, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `terminal-chunk-in` | slide-y | opacity, filter, transform | 23 |

## Component Anatomy

### card — 18 instances

**Slots:** media

### button — 17 instances

**Slots:** label, icon

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** all-lowercase (balanced)

### Top CTA Verbs

- **team** (1)

### Button Copy Patterns

- "team@paper.design" (1×)

### Sample Headings

> design incredible
> Introducing Paper Desktop
a fully connected canvas,
a whole new workflow
> finally a continuous loop,
from Paper to code and back
> connect any agent to your canvas
> design and code, one language
> design incredible

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Paper is a modern and powerful design tool that helps you create, share, and ship your best work.

## Section Roles

Reading order (top→bottom): nav → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | content | design incredible | 0.3 |
| 2 | content | design incredible | 0.3 |
| 3 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.187 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 24px |
| backdrop-filter in use | no |
| Gradients | 6 |

## Imagery Style

**Label:** `mixed` (confidence 0.018)
**Counts:** total 112, svg 12, icon 37, screenshot-like 0, photo-like 4
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwindcss (0.3)

## Component Screenshots

6 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| card--default | 0 | 749 × 596 | `screenshots/card-default-0.png` |
| card--default | 1 | 686 × 308 | `screenshots/card-default-1.png` |
| card--default | 2 | 540 × 239 | `screenshots/card-default-2.png` |
| button--default | 0 | 96 × 96 | `screenshots/button-default-0.png` |
| button--default | 1 | 64 × 64 | `screenshots/button-default-1.png` |
| button--default | 2 | 64 × 64 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
