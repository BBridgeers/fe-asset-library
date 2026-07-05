# Design Language: Motion: JavaScript & React animation library

> Extracted from `https://motion.dev` on July 4, 2026
> 1364 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0e1312` | rgb(14, 19, 18) | hsl(168, 15%, 6%) | 229 |
| Secondary | `#ffdb2a` | rgb(255, 219, 42) | hsl(50, 100%, 58%) | 59 |
| Accent | `#ff5f57` | rgb(255, 95, 87) | hsl(3, 100%, 67%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ededec` | hsl(60, 3%, 93%) | 1192 |
| `#1a1a1c` | hsl(240, 4%, 11%) | 369 |
| `#958d82` | hsl(35, 8%, 55%) | 344 |
| `#ffffff` | hsl(0, 0%, 100%) | 189 |
| `#000000` | hsl(0, 0%, 0%) | 181 |
| `#7c8e86` | hsl(153, 7%, 52%) | 18 |
| `#6e6a64` | hsl(36, 5%, 41%) | 4 |
| `#1c1a18` | hsl(30, 8%, 10%) | 4 |
| `#e0e0de` | hsl(60, 3%, 87%) | 2 |

### Background Colors

Used on large-area elements: `#0e1312`, `#ffdb2a`, `#141a18`, `#020a21`, `#040b08`, `#0a1210`, `#0f1815`, `#0b0d0f`, `#f8f8f6`

### Text Colors

Text color palette: `#000000`, `#ededec`, `#0e1312`, `#ffdb2a`, `#958d82`, `#60a5fa`, `#ffffff`, `#0a1210`, `#7c8e86`, `#8df0cc`

### Gradients

```css
background-image: repeating-linear-gradient(119deg, color(srgb 0.054902 0.0745098 0.0705882 / 0.2) 0px, color(srgb 0.054902 0.0745098 0.0705882 / 0.2) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 5px);
```

```css
background-image: linear-gradient(to right, rgb(14, 19, 18) 0px, rgb(14, 19, 18) 100%), linear-gradient(to right, rgb(14, 19, 18) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(to right, rgb(14, 19, 18) 1px, rgba(0, 0, 0, 0) 1px);
```

```css
background-image: repeating-linear-gradient(119deg, color(srgb 1 0.858824 0.164706 / 0.28) 0px, color(srgb 1 0.858824 0.164706 / 0.28) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 6px);
```

```css
background-image: radial-gradient(circle, rgb(14, 19, 18) 0.6px, rgba(0, 0, 0, 0) 1.1px), radial-gradient(circle, rgb(14, 19, 18) 0.6px, rgba(0, 0, 0, 0) 1.1px);
```

```css
background-image: repeating-linear-gradient(119deg, rgb(14, 19, 18) 0px, rgb(14, 19, 18) 1.5px, rgba(0, 0, 0, 0) 1.5px, rgba(0, 0, 0, 0) 8px);
```

```css
background-image: linear-gradient(to right, color(srgb 0.929412 0.929412 0.92549 / 0.03) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(color(srgb 0.929412 0.929412 0.92549 / 0.03) 1px, rgba(0, 0, 0, 0) 1px), none;
```

```css
background-image: linear-gradient(to right, color(srgb 1 1 1 / 0.08) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(color(srgb 1 1 1 / 0.08) 1px, rgba(0, 0, 0, 0) 1px), none;
```

```css
background-image: repeating-linear-gradient(119deg, color(srgb 0.929412 0.929412 0.92549 / 0.1) 0px, color(srgb 0.929412 0.929412 0.92549 / 0.1) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 7px);
```

```css
background-image: radial-gradient(circle, color(srgb 0.929412 0.929412 0.92549 / 0.09) 1.1px, rgba(0, 0, 0, 0) 1.6px);
```

```css
background-image: repeating-linear-gradient(color(srgb 0.163843 0.190824 0.183529) 0px, color(srgb 0.163843 0.190824 0.183529) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 9px);
```

```css
background-image: repeating-linear-gradient(119deg, color(srgb 0.929412 0.929412 0.92549 / 0.14) 0px, color(srgb 0.929412 0.929412 0.92549 / 0.14) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 6px);
```

```css
background-image: linear-gradient(to right, color(srgb 0.929412 0.929412 0.92549 / 0.24) 0px, color(srgb 0.929412 0.929412 0.92549 / 0.24) 2px, rgba(0, 0, 0, 0) 2px, rgba(0, 0, 0, 0) 6px);
```

```css
background-image: repeating-linear-gradient(119deg, color(srgb 0.929412 0.929412 0.92549 / 0.2) 0px, color(srgb 0.929412 0.929412 0.92549 / 0.2) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 5px);
```

```css
background-image: repeating-linear-gradient(119deg, color(srgb 0.929412 0.929412 0.92549 / 0.1) 0px, color(srgb 0.929412 0.929412 0.92549 / 0.1) 1.5px, rgba(0, 0, 0, 0) 1.5px, rgba(0, 0, 0, 0) 8px);
```

```css
background-image: repeating-linear-gradient(119deg, color(srgb 0.101961 0.101961 0.109804 / 0.2) 0px, color(srgb 0.101961 0.101961 0.109804 / 0.2) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 5px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ededec` | text, border, background | 1192 |
| `#1a1a1c` | border, text | 369 |
| `#958d82` | text, border | 344 |
| `#0e1312` | background, text, border | 229 |
| `#ffffff` | text, border, background | 189 |
| `#000000` | text, border, background | 181 |
| `#8df0cc` | background, text, border | 92 |
| `#ffdb2a` | background, text, border | 59 |
| `#60a5fa` | background, text, border | 24 |
| `#7c8e86` | text, border | 18 |
| `#020a21` | background | 16 |
| `#34d399` | background, text, border | 12 |
| `#6e6a64` | text, border | 4 |
| `#059669` | background, border, text | 4 |
| `#1c1a18` | text, border | 4 |
| `#a78bfa` | text, border | 2 |
| `#e0e0de` | border | 2 |
| `#ff5f57` | background | 1 |
| `#febc2e` | background | 1 |
| `#28c841` | background | 1 |
| `#c4a8ff` | background | 1 |

## Typography

### Font Families

- **TASA Orbiter** — used for all (1122 elements)
- **Geist Mono** — used for all (242 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 230.4px | 14.4rem | 400 | 184.32px | -10.368px | span |
| 52px | 3.25rem | 700 | 52px | -1.3px | h2 |
| 48px | 3rem | 700 | 48px | -2.4px | h1, span, br |
| 40px | 2.5rem | 400 | normal | -0.4px | span |
| 24px | 1.5rem | 700 | 26.4px | -0.24px | h3 |
| 22px | 1.375rem | 400 | 27.5px | -0.44px | p |
| 20px | 1.25rem | 400 | normal | -0.2px | span, p |
| 18px | 1.125rem | 400 | 18px | normal | span, h3 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 21.7px | -0.14px | p, span |
| 13px | 0.8125rem | 400 | 19.5px | -0.13px | p, span, a, svg |
| 12px | 0.75rem | 400 | 18.6px | 0.12px | p, div, span, input |
| 11.5px | 0.7188rem | 400 | 14.375px | 1.84px | span |
| 11.05px | 0.6906rem | 400 | 16.575px | -0.3315px | code |
| 11px | 0.6875rem | 400 | 11px | 1.1px | a, button, svg, circle |

### Heading Scale

```css
h2 { font-size: 52px; font-weight: 700; line-height: 52px; }
h1 { font-size: 48px; font-weight: 700; line-height: 48px; }
h3 { font-size: 24px; font-weight: 700; line-height: 26.4px; }
h3 { font-size: 18px; font-weight: 400; line-height: 18px; }
h6 { font-size: 13px; font-weight: 400; line-height: 19.5px; }
h3 { font-size: 11px; font-weight: 400; line-height: 11px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (1350x), `700` (14x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-32 | 32px | 2rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-50 | 50px | 3.125rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-95 | 95px | 5.9375rem |
| spacing-110 | 110px | 6.875rem |
| spacing-120 | 120px | 7.5rem |
| spacing-150 | 150px | 9.375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 14 |
| md | 10px | 1 |
| full | 50px | 3 |
| full | 999px | 8 |

## Box Shadows

**xl** — blur: 48px
```css
box-shadow: rgba(0, 0, 0, 0.5) 0px 24px 48px -18px, rgba(0, 0, 0, 0.28) 0px 10px 20px -8px;
```

## CSS Custom Properties

### Colors

```css
--foreground: #ededec;
--foreground-feint: #7a8180;
--border: #1e2427;
--accent: #e8eeee;
--accent-light: rgba(232, 238, 238, .08);
--accent-feint: rgba(232, 238, 238, .04);
--accent-2: #8df0cc;
--accent-3: #a5b4fc;
--code-bg: #111112;
--code-border: #1e1e20;
--bg-hue: 0deg;
--bg-grayscale: 0;
--dossier-stripe-color: color-mix(in srgb, var(--foreground) 10%, transparent);
--on-accent: #fff;
--tier-s-bg: color-mix(in srgb, #ffd60a, transparent 90%);
--tier-a-bg: #34d39918;
--tier-b-bg: #60a5fa18;
--tier-c-bg: #a78bfa18;
--tier-d-bg: #e879f918;
--tier-f-bg: #f43f5e18;
```

### Typography

```css
--font-sans: "TASA Orbiter", "Inter", sans-serif;
--font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
--kicker-tracking-tight: .1em;
--kicker-tracking-loose: .18em;
```

### Other

```css
--background: #0d1111;
--layer: #13181a;
--surface-deep: #060607;
--surface-deepest: #030304;
--max-width: 980px;
--dossier-stripe-angle: 119deg;
--dossier-stripe-stroke: 1.5px;
--dossier-stripe-period: 8px;
--error: #ff5f57;
--tier-s: #ffd60a;
--tier-a: #34d399;
--tier-b: #60a5fa;
--tier-c: #a78bfa;
--tier-d: #e879f9;
--tier-f: #f43f5e;
```

### Dependencies

```css
--dossier-stripe-color: --foreground;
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
| 400px | 400px | max-width |
| sm | 480px | max-width |
| sm | 540px | max-width |
| sm | 600px | max-width |
| sm | 640px | max-width |
| sm | 700px | max-width |
| md | 720px | max-width |
| md | 760px | max-width |
| md | 768px | max-width |
| md | 780px | max-width |
| md | 800px | max-width |
| 880px | 880px | max-width |
| 900px | 900px | max-width |
| lg | 960px | max-width |
| lg | 1000px | max-width |
| 1100px | 1100px | max-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.24s`, `0.15s`, `0.2s`, `0.16s`, `0.12s`, `0.18s`, `0.25s`, `0.45s`

### Common Transitions

```css
transition: all;
transition: background-color 0.24s, color 0.24s;
transition: opacity 0.15s;
transition: color 0.2s 0.15s;
transition: opacity 0.16s;
transition: opacity 0.12s;
transition: color 0.16s;
transition: background-color 0.16s;
transition: color 0.12s;
transition: transform 0.16s;
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**fade-in**
```css
@keyframes fade-in {
  0% { opacity: 0; }
}
```

**slide-up**
```css
@keyframes slide-up {
  0% { opacity: 0; transform: translateY(8px); }
}
```

**docs-console-sweep**
```css
@keyframes docs-console-sweep {
  0% { clip-path: inset(0px 100% 0px 0px); }
  100% { clip-path: inset(0px); }
}
```

**home-diag-translate**
```css
@keyframes home-diag-translate {
  0%, 12% { transform: translate(0px) rotate(0deg) scale(1); }
  34%, 44% { transform: translate(120px) rotate(15deg) scale(1); }
  54% { transform: translate(120px) rotate(15deg) scale(1.75); }
  64% { transform: translate(120px) rotate(15deg) scale(1); }
  100% { transform: translate(0px) rotate(0deg) scale(1); }
}
```

**home-diag-bar-fill**
```css
@keyframes home-diag-bar-fill {
  0% { transform: scaleX(0); }
  45% { transform: scaleX(1); }
  90%, 100% { transform: scaleX(0); }
}
```

**home-diag-row**
```css
@keyframes home-diag-row {
  0%, 30% { transform: translate(0px); opacity: 1; }
  55%, 70% { transform: translate(-12%); opacity: 0; }
  85%, 100% { transform: translate(0px); opacity: 1; }
}
```

**home-showcase-pulse**
```css
@keyframes home-showcase-pulse {
  0% { background-position: 200% 0px; }
  100% { background-position: -200% 0px; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (7 instances)

```css
.button {
  background-color: rgb(14, 19, 18);
  color: rgb(237, 237, 236);
  font-size: 11px;
  font-weight: 400;
  padding-top: 14px;
  padding-right: 20px;
  border-radius: 0px;
}
```

### Cards (11 instances)

```css
.card {
  background-color: rgb(20, 26, 24);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.5) 0px 24px 48px -18px, rgba(0, 0, 0, 0.28) 0px 10px 20px -8px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(237, 237, 236);
  border-color: rgb(237, 237, 236);
  border-radius: 0px;
  font-size: 12px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (105 instances)

```css
.link {
  color: rgb(26, 26, 28);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (26 instances)

```css
.navigatio {
  background-color: rgb(255, 219, 42);
  color: rgb(26, 26, 28);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (35 instances)

```css
.foote {
  background-color: oklch(0.34 0.09 256);
  color: rgb(26, 26, 28);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Badges (19 instances)

```css
.badge {
  background-color: rgb(5, 150, 105);
  color: rgb(237, 237, 236);
  font-size: 10px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### ProgressBars (4 instances)

```css
.progressBar {
  background-color: color(srgb 0.929412 0.929412 0.92549 / 0.1);
  color: rgb(237, 237, 236);
  border-radius: 0px;
  font-size: 16px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(14, 19, 18);
  padding: 8px 10px 8px 10px;
  border-radius: 0px;
  border: 0px none rgb(14, 19, 18);
  font-size: 11px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(237, 237, 236);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(237, 237, 236);
  font-size: 16px;
  font-weight: 400;
```

### Link — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgb(20, 26, 24);
  color: rgb(237, 237, 236);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 1px solid rgb(30, 38, 35);
  font-size: 16px;
  font-weight: 400;
```

### Input — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(237, 237, 236);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(237, 237, 236);
  font-size: 12px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 28);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(26, 26, 28);
  font-size: 12px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(237, 237, 236);
  padding: 14px 20px 14px 20px;
  border-radius: 0px;
  border: 0px none rgb(237, 237, 236);
  font-size: 11px;
  font-weight: 400;
```

## Layout System

**31 grid containers** and **297 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 980px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 16x |
| 4-column | 5x |
| 3-column | 3x |
| 5-column | 3x |
| 6-column | 1x |
| 1-column | 1x |
| 11-column | 1x |
| 8-column | 1x |

### Grid Templates

```css
grid-template-columns: 236px 236px 236px 236px;
gap: 12px;
grid-template-columns: 485.547px 462.438px;
gap: 32px;
grid-template-columns: 300px 624px;
gap: 32px 56px;
grid-template-columns: 490px 490px;
grid-template-columns: 498.5px 433.484px;
gap: 14px 48px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 89x |
| row/nowrap | 197x |
| row/wrap | 11x |

**Gap values:** `0px 32px`, `10px`, `10px 32px`, `120px`, `12px`, `14px`, `14px 22px`, `14px 48px`, `16px`, `16px 20px`, `18px`, `20px`, `24px`, `24px 48px`, `28px`, `2px`, `32px`, `32px 56px`, `40px 60px`, `4px`, `50px`, `5px`, `6.25%`, `60px`, `6px`, `7px`, `8px`, `8px 16px`, `normal 16px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 3 | No | 15857px |
| tablet (768px) | 16px | Yes | 3 | No | 15495px |
| desktop (1280px) | 16px | Yes | 11 | No | 12958px |
| wide (1920px) | 16px | Yes | 11 | No | 14806px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `31.875px` → `41.472px`
- Page height: `15857px` → `15495px`

**768px → 1280px** (tablet → desktop):
- H1 size: `41.472px` → `48px`
- Max grid columns: `3` → `11`
- Page height: `15495px` → `12958px`

**1280px → 1920px** (desktop → wide):
- Page height: `12958px` → `14806px`

## Interaction States

### Button States

**""**
```css
/* Hover */
opacity: 1 → 0.744271;
```
```css
/* Focus */
opacity: 1 → 0.7;
outline: rgb(14, 19, 18) none 3px → rgb(255, 219, 42) solid 2px;
```

**"Motion+"**
```css
/* Focus */
color: rgb(14, 19, 18) → rgb(67, 63, 23);
border-color: rgb(14, 19, 18) → rgb(67, 63, 23);
outline: rgb(14, 19, 18) none 3px → rgb(16, 16, 16) auto 1px;
```

**"Get started"**
```css
/* Focus */
color: rgb(255, 219, 42) → rgb(157, 137, 32);
border-color: rgb(255, 219, 42) → rgb(157, 137, 32);
outline: rgb(255, 219, 42) none 3px → rgb(16, 16, 16) auto 1px;
```

### Link Hover

```css
opacity: 1 → 0.744293;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 17 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ededec` | `#141a18` | 15.05:1 | AAA |
| `#0e1312` | `#ffdb2a` | 13.76:1 | AAA |
| `#ffdb2a` | `#0e1312` | 13.76:1 | AAA |
| `#0a1210` | `#8df0cc` | 13.97:1 | AAA |
| `#0b0d0f` | `#34d399` | 10.13:1 | AAA |

## Design System Score

**Overall: 91/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 82/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 15 !important rules — prefer specificity over overrides
- 80% of CSS is unused — consider purging
- 6506 duplicate CSS declarations

## Gradients

**18 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| repeating-linear | 119deg | 4 | bold |
| linear | to right | 2 | brand |
| linear | to right | 2 | brand |
| repeating-linear | 119deg | 4 | bold |
| radial | circle | 2 | brand |
| repeating-linear | 119deg | 4 | bold |
| linear | to right | 2 | brand |
| linear | — | 2 | brand |
| linear | to right | 2 | brand |
| linear | — | 2 | brand |
| repeating-linear | 119deg | 4 | bold |
| radial | circle | 2 | brand |
| repeating-linear | — | 4 | bold |
| repeating-linear | 119deg | 4 | bold |
| linear | to right | 4 | bold |

```css
background: repeating-linear-gradient(119deg, color(srgb 0.054902 0.0745098 0.0705882 / 0.2) 0px, color(srgb 0.054902 0.0745098 0.0705882 / 0.2) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 5px);
background: linear-gradient(to right, rgb(14, 19, 18) 0px, rgb(14, 19, 18) 100%);
background: linear-gradient(to right, rgb(14, 19, 18) 1px, rgba(0, 0, 0, 0) 1px);
background: repeating-linear-gradient(119deg, color(srgb 1 0.858824 0.164706 / 0.28) 0px, color(srgb 1 0.858824 0.164706 / 0.28) 1px, rgba(0, 0, 0, 0) 1px, rgba(0, 0, 0, 0) 6px);
background: radial-gradient(circle, rgb(14, 19, 18) 0.6px, rgba(0, 0, 0, 0) 1.1px);
```

## Z-Index Map

**5 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 50,50 | div.a.p.p.-.h.e.a.d.e.r.-.w.r.a.p |
| base | 0,3 | div.h.p.s.-.b.g, div.h.p.s.-.p.l.a.t.e.-.w.a.t.e.r.m.a.r.k.-.l.a.y.e.r, div.h.p.s.-.d.r.e.s.s |

## SVG Icons

**24 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 12 |
| sm | 1 |
| md | 1 |
| lg | 4 |
| xl | 6 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `#61dafb`, `#f7df1e`, `#41b883`, `#34495e`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter | cdn | 100 900 | normal |
| TASA Orbiter | cdn | 400 800 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 54 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (35x), 3:2 (6x), 3.81:1 (2x), 4.19:1 (2x), 4.05:1 (2x), 2.5:1 (2x), 4.06:1 (2x), 3.5:1 (2x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `120ms` | 120 |
| `sm` | `160ms` | 160 |
| `lg` | `450ms` | 450 |

### Easing Families

- **custom** (8 uses) — `cubic-bezier(0.25, 0, 0, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `home-diag-translate` | slide | transform | 1 |
| `home-diag-bar-fill` | scale | transform | 4 |
| `home-diag-row` | slide | transform, opacity | 3 |

## Component Anatomy

### link — 6 instances


### card — 4 instances


### button — 3 instances

**Slots:** label, icon
**Variants:** primary

| variant | count | sample label |
|---|---|---|
| primary | 2 | RUN FREE AUDIT |
| default | 1 |  |

### input — 2 instances


## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **ios** (2)
- **parallax** (1)
- **confetti** (1)
- **typewriter** (1)
- **pokopia** (1)
- **run** (1)
- **subscribe** (1)

### Button Copy Patterns

- "parallax" (1×)
- "confetti" (1×)
- "typewriter" (1×)
- "ios app folder" (1×)
- "ios pointer animation" (1×)
- "pokopia: modal" (1×)
- "run free audit" (1×)
- "subscribe" (1×)

### Sample Headings

> Motion.
Production-grade animation for the web.
> Animations that move.
> Copy, paste, ship.
> Made with Motion.
> Trusted by the world's leading teams.
> Motion.
Production-grade animation for the web.
> Animations that move.
> Animations that move.
> Copy, paste, ship.
> Copy, paste, ship.

## Page Intent

**Type:** `landing` (confidence 0.61)
**Description:** Motion (prev Framer Motion) is a fast, production-grade animation library for React, JavaScript and Vue. Build smooth UI animations at a tiny footprint.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): hero → pricing → hero → feature-grid → nav → footer → footer → footer → footer → footer → footer → footer → footer → gallery → nav → content → nav → content → nav → pricing-table → nav → hero → hero → hero → hero → nav → content → nav → nav → nav → nav → footer → content → nav → content → content → comparison → content → content → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | pricing | Motion.
Production-grade animation for the web. | 0.4 |
| 3 | hero | Motion.
Production-grade animation for the web. | 0.85 |
| 4 | hero | — | 0.85 |
| 5 | feature-grid | Animations that move. | 0.8 |
| 6 | nav | Animations that move. | 0.4 |
| 7 | footer | — | 0.95 |
| 8 | footer | — | 0.95 |
| 9 | footer | — | 0.95 |
| 10 | footer | — | 0.95 |
| 11 | footer | — | 0.95 |
| 12 | footer | — | 0.95 |
| 13 | footer | — | 0.95 |
| 14 | footer | — | 0.95 |
| 15 | gallery | Copy, paste, ship. | 0.7 |
| 16 | nav | Copy, paste, ship. | 0.4 |
| 17 | content | Made with Motion. | 0.3 |
| 18 | nav | Made with Motion. | 0.4 |
| 19 | content | Trusted by the world's leading teams. | 0.3 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.401 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 18 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.043)
**Counts:** total 54, svg 47, icon 35, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Screenshots

8 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 36 × 32 | `screenshots/button-default-0.png` |
| card--default | 0 | 36 × 36 | `screenshots/card-default-0.png` |
| card--default | 1 | 36 × 36 | `screenshots/card-default-1.png` |
| card--default | 2 | 36 × 36 | `screenshots/card-default-2.png` |
| input--default | 0 | 708 × 16 | `screenshots/input-default-0.png` |
| input--default | 1 | 231 × 16 | `screenshots/input-default-1.png` |
| button--primary | 0 | 147 × 45 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 116 × 39 | `screenshots/button-primary-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `TASA Orbiter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
