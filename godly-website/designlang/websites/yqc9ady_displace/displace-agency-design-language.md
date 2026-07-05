# Design Language: Displace Agency - Web experiences that move, Madrid & Miami

> Extracted from `https://displace.agency/` on July 5, 2026
> 747 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ff5f57` | rgb(255, 95, 87) | hsl(3, 100%, 67%) | 1 |
| Secondary | `#febc2e` | rgb(254, 188, 46) | hsl(41, 99%, 59%) | 1 |
| Accent | `#28cd41` | rgb(40, 205, 65) | hsl(129, 67%, 48%) | 5 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#f5f5f7` | hsl(240, 11%, 96%) | 1209 |
| `#ffffff` | hsl(0, 0%, 100%) | 162 |
| `#000000` | hsl(0, 0%, 0%) | 100 |
| `#28282c` | hsl(240, 5%, 16%) | 15 |
| `#18181c` | hsl(240, 8%, 10%) | 1 |
| `#0d0d0f` | hsl(240, 7%, 5%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#232327`, `#ffffff`

### Text Colors

Text color palette: `#000000`, `#f5f5f7`, `#ffffff`, `#f3350c`, `#0d6efd`, `#28cd41`, `#af52de`, `#0a84ff`

### Gradients

```css
background-image: radial-gradient(1440px 960px at 110% -10%, rgba(243, 53, 12, 0.45), rgba(0, 0, 0, 0) 60%), radial-gradient(1120px 800px at -10% 40%, rgba(86, 38, 118, 0.42), rgba(0, 0, 0, 0) 55%), radial-gradient(960px 800px at 50% 125%, rgba(28, 56, 114, 0.4), rgba(0, 0, 0, 0) 65%), linear-gradient(160deg, rgb(18, 18, 20) 0%, rgb(27, 25, 31) 100%);
```

```css
background-image: conic-gradient(rgb(243, 53, 12), rgb(255, 217, 168), rgb(123, 44, 191), rgb(243, 53, 12));
```

```css
background-image: radial-gradient(circle at 34% 28%, rgb(255, 217, 168), rgb(243, 53, 12) 52%, rgb(123, 44, 191));
```

```css
background-image: radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.5), rgba(0, 0, 0, 0) 42%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#f5f5f7` | text, border | 1209 |
| `#ffffff` | border, text, background | 162 |
| `#000000` | text, border, background | 100 |
| `#0a84ff` | text, border | 16 |
| `#28282c` | background | 15 |
| `#af52de` | text, border | 10 |
| `#f3350c` | text, border | 8 |
| `#0d6efd` | text, border | 6 |
| `#28cd41` | background, text, border | 5 |
| `#18181c` | background | 1 |
| `#ffd60a` | background | 1 |
| `#5a51d6` | background | 1 |
| `#ff5f57` | background | 1 |
| `#febc2e` | background | 1 |
| `#0d0d0f` | background | 1 |

## Typography

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 34px | 2.125rem | 700 | 42.5px | normal | p |
| 30px | 1.875rem | 700 | 30px | normal | p, h1 |
| 24px | 1.5rem | 600 | 30px | normal | p |
| 20px | 1.25rem | 700 | 28px | -0.5px | h2 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 15px | 0.9375rem | 500 | 22.5px | normal | span |
| 14px | 0.875rem | 600 | 19.25px | normal | p, span |
| 13px | 0.8125rem | 400 | 19.5px | normal | button, svg, path, span |
| 12.5px | 0.7813rem | 600 | 15.625px | normal | span |
| 12px | 0.75rem | 500 | 18px | normal | span, input |
| 11.5px | 0.7188rem | 400 | 17.25px | normal | p |
| 11px | 0.6875rem | 400 | 16.5px | normal | span, p, button |
| 10px | 0.625rem | 600 | 15px | 0.8px | p, span |
| 8.5px | 0.5313rem | 500 | 12.75px | 0.2125px | span |
| 0px | 0rem | 400 | 0px | normal | button, svg, path |

### Heading Scale

```css
h1 { font-size: 30px; font-weight: 700; line-height: 30px; }
h2 { font-size: 20px; font-weight: 700; line-height: 28px; }
h1 { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (662x), `500` (54x), `600` (16x), `700` (15x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-28 | 28px | 1.75rem |
| spacing-46 | 46px | 2.875rem |
| spacing-355 | 355px | 22.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 14 |
| md | 8px | 3 |
| lg | 16px | 1 |
| xl | 23px | 8 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 2px 4px 0px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.15) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.35) 0px 12px 40px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
```

**xl** — blur: 70px
```css
box-shadow: rgba(0, 0, 0, 0.45) 0px 22px 70px 4px, rgba(0, 0, 0, 0.3) 0px 0px 1px 0px;
```

## CSS Custom Properties

### Colors

```css
--win-bg: #f5f5f7;
--titlebar-bg: #f6f6f6f5;
--menubar-bg: #f6f6f8a8;
--menu-bg: #f8f8fad1;
--accent: #f3350c;
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--tw-inset-ring-shadow: 0 0 #0000;
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-green-500: lab(70.5521% -66.5147 45.8073);
--tw-ring-offset-color: #fff;
--color-white: #fff;
--tw-border-style: solid;
--tw-ring-offset-width: 0px;
--color-black: #000;
--color-neutral-400: lab(66.128% -.0000298023 .0000119209);
```

### Spacing

```css
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--os-text: #1d1d1f;
--os-text-dim: #00000073;
--text-2xl: 1.5rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-lg: 1.125rem;
--text-2xl--line-height: calc(2 / 1.5);
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--tracking-wider: .05em;
--tracking-wide: .025em;
--text-xl--line-height: calc(1.75 / 1.25);
--font-weight-semibold: 600;
--text-sm: .875rem;
--text-lg--line-height: calc(1.75 / 1.125);
--leading-tight: 1.25;
--font-weight-extrabold: 800;
--font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--text-4xl: 2.25rem;
--font-weight-bold: 700;
--tracking-normal: 0em;
--text-sm--line-height: calc(1.25 / .875);
--text-3xl--line-height: calc(2.25 / 1.875);
--text-3xl: 1.875rem;
--text-xs--line-height: calc(1 / .75);
--font-weight-light: 300;
--default-font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-xs: .75rem;
--text-4xl--line-height: calc(2.5 / 2.25);
--text-xl: 1.25rem;
--default-mono-font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--tracking-tight: -.025em;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--drop-shadow-md: 0 3px 3px #0000001f;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--drop-shadow-sm: 0 1px 2px #00000026;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-sm: .25rem;
--radius-xl: .75rem;
--radius-2xl: 1rem;
--radius-md: .375rem;
--radius-lg: .5rem;
```

### Other

```css
--win-divider: #00000014;
--tl-dim: #c9c9cd;
--container-md: 28rem;
--aspect-video: 16 / 9;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--animate-ping: ping 1s cubic-bezier(0, 0, .2, 1) infinite;
--container-3xl: 48rem;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--animate-spin: spin 1s linear infinite;
--blur-xl: 24px;
--tw-divide-x-reverse: 0;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-content: "";
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-divide-y-reverse: 0;
--tw-scale-z: 1;
--blur-2xl: 40px;
--container-2xl: 42rem;
--tw-translate-x: 0;
--container-sm: 24rem;
--tw-gradient-via-position: 50%;
--tw-scroll-snap-strictness: proximity;
--tw-scale-x: 1;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-bounce: bounce 1s infinite;
--container-xl: 36rem;
--container-xs: 20rem;
--container-7xl: 80rem;
--tw-gradient-from-position: 0%;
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
| md | 767px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.2s ease-out;
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**saver-drift**
```css
@keyframes saver-drift {
  0% { background-position: 0px 0px; }
  100% { background-position: 100% 100%; }
}
```

**static-boot-fill**
```css
@keyframes static-boot-fill {
  0% { width: 0%; }
  70% { width: 58%; }
  100% { width: 86%; }
}
```

**party-spin**
```css
@keyframes party-spin {
  0% { filter: hue-rotate() saturate(1.6); }
  100% { filter: hue-rotate(360deg) saturate(1.6); }
}
```

**glitch-shake**
```css
@keyframes glitch-shake {
  0%, 100% { filter: none; transform: translate(0px); }
  20% { filter: invert() hue-rotate(90deg); transform: translate(-6px, 3px) skew(3deg); }
  40% { filter: contrast(2) saturate(3); transform: translate(5px, -4px); }
  60% { filter: invert(); transform: translate(-4px, -2px) skewY(-2deg); }
  80% { filter: hue-rotate(180deg); transform: translate(3px, 4px); }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**ping**
```css
@keyframes ping {
  75%, 100% { opacity: 0; transform: scale(2); }
}
```

**bounce**
```css
@keyframes bounce {
  0%, 100% { animation-timing-function: cubic-bezier(0.8, 0, 1, 1); transform: translateY(-25%); }
  50% { animation-timing-function: cubic-bezier(0, 0, 0.2, 1); transform: none; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (55 instances)

```css
.button {
  background-color: oklab(0.999994 0.0000455678 0.0000200868 / 0.18);
  color: rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (9 instances)

```css
.card {
  background-color: lab(13.9388 1.37861 -4.67547 / 0.6);
  border-radius: 18px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: oklab(0.999994 0.0000455678 0.0000200868 / 0.1);
  color: rgb(245, 245, 247);
  border-color: rgba(255, 255, 255, 0.09);
  border-radius: 6px;
  font-size: 12px;
  padding-top: 4px;
  padding-right: 8px;
}
```

### Links (77 instances)

```css
.link {
  color: rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (4 instances)

```css
.navigatio {
  color: rgb(245, 245, 247);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Modals (1 instances)

```css
.modal {
  background-color: rgb(35, 35, 39);
  border-radius: 10px;
  box-shadow: rgba(0, 0, 0, 0.45) 0px 22px 70px 4px, rgba(0, 0, 0, 0.3) 0px 0px 1px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (14 instances)

```css
.dropdown {
  background-color: rgba(40, 40, 44, 0.8);
  border-radius: 6px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px;
  border-color: oklab(0.999994 0.0000455678 0.0000200868 / 0.1);
  padding-top: 4px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 14 instances, 2 variants

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 0px 10px 0px 10px;
  border-radius: 4px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 13px;
  font-weight: 400;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
```

### Button — 13 instances, 3 variants

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 0px 10px 0px 10px;
  border-radius: 4px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 13px;
  font-weight: 400;
```

**Variant 2** (8 instances)

```css
  background: oklab(0.999994 0.0000455678 0.0000200868 / 0.18);
  color: rgb(10, 132, 255);
  padding: 5px 20px 5px 20px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(10, 132, 255);
  font-size: 13px;
  font-weight: 700;
```

**Variant 3** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(13, 110, 253);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(13, 110, 253);
  font-size: 11px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 0px 10px 0px 10px;
  border-radius: 4px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 13px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 14px 14px 14px 14px;
  border-radius: 0px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 14px 14px 14px 14px;
  border-radius: 0px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
```

### Button — 12 instances, 1 variant

**Variant 1** (12 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(245, 245, 247);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(245, 245, 247);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**1 grid containers** and **78 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 768px | 24px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 137px 137px;
gap: 12px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 59x |
| column/nowrap | 19x |

**Gap values:** `10px`, `12px`, `2px`, `4px`, `6px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 0 | No | 812px |
| tablet (768px) | 16px | Yes | 0 | No | 1024px |
| desktop (1280px) | 16px | Yes | 0 | No | 800px |
| wide (1920px) | 16px | Yes | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 82/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 644 duplicate CSS declarations

## Gradients

**7 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| radial | — | 3 | bold |
| linear | 160deg | 2 | brand |
| conic | — | 4 | bold |
| radial | circle at 34% 28% | 3 | bold |
| radial | circle at 32% 24% | 2 | brand |

```css
background: radial-gradient(1440px 960px at 110% -10%, rgba(243, 53, 12, 0.45), rgba(0, 0, 0, 0) 60%);
background: radial-gradient(1120px 800px at -10% 40%, rgba(86, 38, 118, 0.42), rgba(0, 0, 0, 0) 55%);
background: radial-gradient(960px 800px at 50% 125%, rgba(28, 56, 114, 0.4), rgba(0, 0, 0, 0) 65%);
background: linear-gradient(160deg, rgb(18, 18, 20) 0%, rgb(27, 25, 31) 100%);
background: conic-gradient(rgb(243, 53, 12), rgb(255, 217, 168), rgb(123, 44, 191), rgb(243, 53, 12));
```

## Z-Index Map

**7 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1010,1090 | div.f.i.x.e.d. .l.e.f.t.-.1./.2. .t.o.p.-.1.0. .z.-.[.1.0.1.0.]. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .r.o.u.n.d.e.d.-.f.u.l.l. .b.o.r.d.e.r. .b.o.r.d.e.r.-.b.l.a.c.k./.1.0. .b.g.-.(.-.-.m.e.n.u.-.b.g.). .p.x.-.4. .p.y.-.2. .t.e.x.t.-.[.1.3.p.x.]. .f.o.n.t.-.m.e.d.i.u.m. .t.e.x.t.-.(.-.-.o.s.-.t.e.x.t.). .s.h.a.d.o.w.-.x.l. .b.a.c.k.d.r.o.p.-.b.l.u.r.-.2.x.l. .d.a.r.k.:.b.o.r.d.e.r.-.w.h.i.t.e./.1.0, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.[.1.0.9.0.]. .b.g.-.b.l.a.c.k. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.2.0.0 |
| dropdown | 100,950 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.[.1.0.0.], div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.a.u.t.o. .a.b.s.o.l.u.t.e. .l.e.f.t.-.0. .t.o.p.-.0. .f.l.e.x. .f.l.e.x.-.c.o.l. .o.v.e.r.f.l.o.w.-.h.i.d.d.e.n. .r.o.u.n.d.e.d.-.[.1.0.p.x.]. .b.g.-.(.-.-.w.i.n.-.b.g.). .t.e.x.t.-.(.-.-.o.s.-.t.e.x.t.). .r.i.n.g.-.1. .r.i.n.g.-.b.l.a.c.k./.1.5. .d.a.r.k.:.r.i.n.g.-.w.h.i.t.e./.1.0, nav.f.i.x.e.d. .i.n.s.e.t.-.x.-.0. .b.o.t.t.o.m.-.1...5. .z.-.[.9.0.0.]. .f.l.e.x. .j.u.s.t.i.f.y.-.c.e.n.t.e.r |
| sticky | 20,50 | div.a.b.s.o.l.u.t.e. .z.-.2.0. .t.o.p.-.[.-.4.p.x.]. .l.e.f.t.-.2. .r.i.g.h.t.-.2. .h.-.2. .c.u.r.s.o.r.-.n.s.-.r.e.s.i.z.e, div.a.b.s.o.l.u.t.e. .z.-.2.0. .b.o.t.t.o.m.-.[.-.4.p.x.]. .l.e.f.t.-.2. .r.i.g.h.t.-.2. .h.-.2. .c.u.r.s.o.r.-.n.s.-.r.e.s.i.z.e, div.a.b.s.o.l.u.t.e. .z.-.2.0. .r.i.g.h.t.-.[.-.4.p.x.]. .t.o.p.-.2. .b.o.t.t.o.m.-.2. .w.-.2. .c.u.r.s.o.r.-.e.w.-.r.e.s.i.z.e |

## SVG Icons

**20 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 10 |
| sm | 6 |
| md | 1 |
| xl | 3 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `url(#fold)`, `#8ed4f9`, `#fdfdfd`, `#d8d8de`, `#c3c3cb`, `#7d1d17`, `#8d5a10`, `#0d5e1c`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 19 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (19x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |

### Easing Families

- **custom** (39 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-in-out** (12 uses) — `ease`

## Component Anatomy

### button — 47 instances

**Slots:** label, icon
**Variants:** outline
**Sizes:** md · medium

| variant | count | sample label |
|---|---|---|
| default | 32 | File |
| outline | 15 | Projects |

## Brand Voice

**Tone:** neutral · **Pronoun:** we→you · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **get** (5)
- **try** (3)
- **journal** (2)
- **file** (1)
- **edit** (1)
- **window** (1)
- **help** (1)
- **k** (1)

### Button Copy Patterns

- "get" (5×)
- "try" (3×)
- "file" (1×)
- "edit" (1×)
- "window" (1×)
- "help" (1×)
- "9.0k/m" (1×)
- "projects" (1×)
- "journal" (1×)
- "readme.txt" (1×)

### Sample Headings

> Displace OS, the Displace Agency portfolio as an operating system
> Selected work
> About Displace
> About Displace
> How we work
> Selected work
> About Displace
> About Displace
> How we work
> Services

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Websites that move. Displace is a web engineering studio in Madrid and Miami building fast, custom sites and platforms in Next.js and TypeScript.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): content → steps → content → comparison → pricing → content → nav → sidebar → nav → nav → content → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | Displace OS, the Displace Agency portfolio as an operating system | 0.3 |
| 1 | content | Selected work | 0.3 |
| 2 | steps | About Displace | 0.75 |
| 3 | content | Live client sites | 0.3 |
| 4 | comparison | Journal | 0.7 |
| 5 | pricing | Open source apps we built | 0.4 |
| 6 | content | Contact | 0.3 |
| 7 | nav | Displace Agency | 0.9 |
| 8 | nav | Apps | 0.9 |
| 9 | nav | — | 0.4 |
| 10 | sidebar | — | 0.4 |
| 11 | nav | — | 0.9 |
| 12 | nav | — | 0.9 |

## Material Language

**Label:** `skeuomorphic` (confidence 0.35)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.515 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 23px |
| backdrop-filter in use | no |
| Gradients | 7 |

## Imagery Style

**Label:** `3d-render` (confidence 0.105)
**Counts:** total 19, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.685)

Evidence:
- tailwind-like class density 67%

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| about | https://displace.agency/notes | ok |

## Quick Start

To recreate this design in a new project:

2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
