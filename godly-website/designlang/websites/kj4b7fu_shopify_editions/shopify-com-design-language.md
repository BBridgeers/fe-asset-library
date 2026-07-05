# Design Language: Shopify Editions | Winter '26

> Extracted from `https://www.shopify.com/editions/winter2026` on July 5, 2026
> 4151 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f7f7ee` | rgb(247, 247, 238) | hsl(60, 36%, 95%) | 1128 |
| Secondary | `#292919` | rgb(41, 41, 25) | hsl(60, 24%, 13%) | 2184 |
| Accent | `#8051ff` | rgb(128, 81, 255) | hsl(256, 100%, 66%) | 6 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2463 |
| `#dcdcd0` | hsl(60, 15%, 84%) | 1357 |
| `#909083` | hsl(60, 6%, 54%) | 632 |
| `#ffffff` | hsl(0, 0%, 100%) | 416 |
| `#5c5c4e` | hsl(60, 8%, 33%) | 338 |
| `#303030` | hsl(0, 0%, 19%) | 72 |
| `#434343` | hsl(0, 0%, 26%) | 9 |
| `#c9c9c9` | hsl(0, 0%, 79%) | 6 |
| `#6a7282` | hsl(220, 10%, 46%) | 2 |
| `#9a9a92` | hsl(60, 4%, 59%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#ffffff`, `#f7f7ee`, `#dcdcd0`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#8c8c8c`, `#2a2a2a`, `#c9c9c9`, `#f7f7ee`, `#292919`, `#303030`, `#5c5c4e`, `#dcdcd0`

### Gradients

```css
background-image: linear-gradient(in oklab, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(in oklab, rgb(220, 220, 208) 0%, rgba(0, 0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 2463 |
| `#292919` | text, border, background | 2184 |
| `#dcdcd0` | border, text, background | 1357 |
| `#f7f7ee` | background, text, border | 1128 |
| `#909083` | text, border | 632 |
| `#ffffff` | text, border, background | 416 |
| `#5c5c4e` | text, border | 338 |
| `#303030` | border, text | 72 |
| `#5433eb` | background | 20 |
| `#434343` | border | 9 |
| `#c9c9c9` | text, background, border | 6 |
| `#8051ff` | background | 6 |
| `#6a7282` | border | 2 |
| `#9a9a92` | background | 1 |

## Typography

### Font Families

- **NeueMontreal** — used for all (1700 elements)
- **HWCigars** — used for all (381 elements)
- **Inter-Variable** — used for body (74 elements)
- **PP Neue Montreal** — used for body (12 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 176.14px | 11.0087rem | 700 | 158.526px | -5.28421px | h2, span |
| 59.6141px | 3.7259rem | 700 | 53.6527px | -1.19228px | h3 |
| 40.9825px | 2.5614rem | 400 | 39.3432px | -2.04912px | div, p, h3, img |
| 32px | 2rem | 700 | 30.4px | -0.96px | h2, a, span, svg |
| 27.2456px | 1.7028rem | 400 | 26.4283px | -1.36228px | div, p |
| 24px | 1.5rem | 700 | 22.8px | -0.48px | span |
| 20px | 1.25rem | 400 | 19.4px | -0.8px | div, p, span, a |
| 18px | 1.125rem | 700 | 17.1px | -0.36px | a, span, h4, div |
| 17px | 1.0625rem | 400 | 16.49px | -0.68px | p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, title |
| 14px | 0.875rem | 400 | 21px | normal | body, div, header, nav |
| 13px | 0.8125rem | 500 | 19.5px | normal | div, p |
| 12px | 0.75rem | 400 | 12px | 0% | p, a, div |
| 11px | 0.6875rem | 500 | 11px | 0% | button, p, span |
| 10px | 0.625rem | 400 | 15px | normal | p, a |

### Heading Scale

```css
h2 { font-size: 176.14px; font-weight: 700; line-height: 158.526px; }
h3 { font-size: 59.6141px; font-weight: 700; line-height: 53.6527px; }
h3 { font-size: 40.9825px; font-weight: 400; line-height: 39.3432px; }
h2 { font-size: 32px; font-weight: 700; line-height: 30.4px; }
h4 { font-size: 18px; font-weight: 700; line-height: 17.1px; }
h1 { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Font Weights in Use

`400` (2383x), `700` (1646x), `500` (122x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-0 | 0px | 0rem |
| spacing-30 | 30px | 1.875rem |
| spacing-39 | 39px | 2.4375rem |
| spacing-50 | 50px | 3.125rem |
| spacing-60 | 60px | 3.75rem |
| spacing-80 | 80px | 5rem |
| spacing-88 | 88px | 5.5rem |
| spacing-100 | 100px | 6.25rem |
| spacing-112 | 112px | 7rem |
| spacing-120 | 120px | 7.5rem |
| spacing-130 | 130px | 8.125rem |
| spacing-152 | 152px | 9.5rem |
| spacing-160 | 160px | 10rem |
| spacing-200 | 200px | 12.5rem |
| spacing-216 | 216px | 13.5rem |
| spacing-230 | 230px | 14.375rem |
| spacing-240 | 240px | 15rem |
| spacing-256 | 256px | 16rem |
| spacing-280 | 280px | 17.5rem |
| spacing-400 | 400px | 25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 60 |
| md | 6px | 6 |
| lg | 12px | 24 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.13) 3px 6px 12px 0px;
```

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--color-gray-800: oklch(27.8% .033 256.848);
--color-red-300: oklch(80.8% .114 19.571);
--color-yellow-800: oklch(47.6% .114 61.907);
--color-green-100: oklch(96.2% .044 156.743);
--tw-inset-ring-shadow: 0 0 #0000;
--color-red-200: oklch(88.5% .062 18.334);
--color-yellow-400: oklch(85.2% .199 91.936);
--color-green-800: oklch(44.8% .119 151.328);
--color-red-700: oklch(50.5% .213 27.518);
--color-green-400: oklch(79.2% .209 151.711);
--color-blue-500: oklch(62.3% .214 259.815);
--color-gray-900: oklch(21% .034 264.665);
--tw-ring-offset-color: #fff;
--color-red-400: oklch(70.4% .191 22.216);
--color-white: #fff;
--color-yellow-200: oklch(94.5% .129 101.54);
--color-red-100: oklch(93.6% .032 17.717);
--color-blue-600: oklch(54.6% .245 262.881);
--color-yellow-300: oklch(90.5% .182 98.111);
--color-green-200: oklch(92.5% .084 155.995);
--tw-border-style: solid;
--color-gray-100: oklch(96.7% .003 264.542);
--color-red-800: oklch(44.4% .177 26.899);
--color-red-600: oklch(57.7% .245 27.325);
--color-green-300: oklch(87.1% .15 154.449);
--tw-ring-offset-width: 0px;
--color-red-500: oklch(63.7% .237 25.331);
--color-black: #000;
--color-yellow-100: oklch(97.3% .071 103.193);
```

### Spacing

```css
--spacing: .25rem;
--spacing-grid-spacing: 12px;
--spacing-grid-spacing-md: clamp(12px, 1vw, 16px);
--tw-space-x-reverse: 0;
--tw-space-y-reverse: 0;
```

### Typography

```css
--text-base--line-height: 1.5;
--tracking-wider: .05em;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--font-weight-semibold: 600;
--text-sm: .875rem;
--font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--font-weight-bold: 700;
--text-sm--line-height: calc(1.25 / .875);
--text-xs--line-height: calc(1 / .75);
--default-font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--text-xs: .75rem;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-base: 1rem;
--default-mono-font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-sm: .25rem;
--radius-xs: .125rem;
--radius-xl: .75rem;
--radius-md: .375rem;
--radius-lg: .5rem;
```

### Other

```css
--orbital-dot-glow-blur: 20px;
--orbital-dot-focus-outline-offset: 4px;
--aspect-video: 16 / 9;
--orbital-dot-focus-outline-width: 2px;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-outline-style: solid;
--ease-in: cubic-bezier(.4, 0, 1, 1);
--tw-translate-z: 0;
--orbital-dot-glow-opacity: .8;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--orbital-dot-focus-outline-opacity: .5;
--container-4xl: 56rem;
--tw-content: "";
--tw-gradient-from: rgba(0, 0, 0, 0);
--orbital-dot-z-behind: 10;
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-scale-z: 1;
--container-2xl: 42rem;
--tw-translate-x: 0;
--tw-gradient-via-position: 50%;
--tw-scroll-snap-strictness: proximity;
--tw-scale-x: 1;
--tw-gradient-to-position: 100%;
--orbital-dot-z-front: 16;
--default-transition-duration: .15s;
--tw-gradient-from-position: 0%;
--blur-sm: 8px;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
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
| xs | 300px | min-width |
| xs | 375px | min-width |
| sm | 430px | min-width |
| sm | 600px | min-width |
| sm | 640px | min-width |
| md | 769px | min-width |
| 939px | 939px | min-width |
| 940px | 940px | min-width |
| lg | 1080px | min-width |
| xl | 1280px | min-width |
| 1680px | 1680px | min-width |
| 1712px | 1712px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.6s`, `0.3s`, `0.15s`, `0.2s`, `0.52s`, `3s`, `2.1s`, `0.02s`, `0.04s`, `0.06s`, `0.08s`, `0.1s`, `0.12s`, `0.14s`, `0.16s`, `0.18s`, `0.22s`, `0.24s`, `0.4s`, `1s`, `0.5s`, `0.05s`, `0s`, `0.7s`

### Common Transitions

```css
transition: all;
transition: color 0.6s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.6s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.6s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.6s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.6s cubic-bezier(0.4, 0, 0.2, 1), fill 0.6s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.6s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.6s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.6s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.6s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color cubic-bezier(0.4, 0, 0.2, 1), background-color cubic-bezier(0.4, 0, 0.2, 1), border-color cubic-bezier(0.4, 0, 0.2, 1), outline-color cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color cubic-bezier(0.4, 0, 0.2, 1), fill cubic-bezier(0.4, 0, 0.2, 1), stroke cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s cubic-bezier(0.4, 0, 0.2, 1), translate 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.2s cubic-bezier(0, 0, 0.2, 1), translate 0.2s cubic-bezier(0, 0, 0.2, 1), scale 0.2s cubic-bezier(0, 0, 0.2, 1), rotate 0.2s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color cubic-bezier(0, 0, 0.2, 1), background-color cubic-bezier(0, 0, 0.2, 1), border-color cubic-bezier(0, 0, 0.2, 1), outline-color cubic-bezier(0, 0, 0.2, 1), text-decoration-color cubic-bezier(0, 0, 0.2, 1), fill cubic-bezier(0, 0, 0.2, 1), stroke cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to cubic-bezier(0, 0, 0.2, 1);
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (67 instances)

```css
.button {
  background-color: rgb(41, 41, 25);
  color: rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (253 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.13) 3px 6px 12px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(0, 0, 0);
  border-color: rgb(106, 114, 130);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 8px;
  padding-right: 16px;
}
```

### Links (294 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 700;
}
```

### Navigation (20 instances)

```css
.navigatio {
  background-color: rgb(247, 247, 238);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Modals (23 instances)

```css
.modal {
  background-color: rgb(41, 41, 25);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 400px;
}
```

### Dropdowns (16 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 20px;
}
```

### Badges (51 instances)

```css
.badge {
  background-color: rgb(220, 220, 208);
  color: rgb(41, 41, 25);
  font-size: 40.9825px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Tooltips (54 instances)

```css
.tooltip {
  background-color: rgb(41, 41, 25);
  color: rgb(247, 247, 238);
  font-size: 11px;
  border-radius: 3px;
  padding-top: 8px;
  padding-right: 8px;
}
```

### Switches (1 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 5px 8px 5px 8px;
  border-radius: 4px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 500;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 8px 16px 8px 16px;
  border-radius: 0px;
  border: 0px none rgb(106, 114, 130);
  font-size: 14px;
  font-weight: 400;
```

### Button — 13 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(236, 236, 236);
  color: rgb(42, 42, 42);
  padding: 0px 8px 0px 8px;
  border-radius: 4px;
  border: 0px solid rgb(42, 42, 42);
  font-size: 11px;
  font-weight: 500;
```

**Variant 2** (12 instances)

```css
  background: rgb(41, 41, 25);
  color: rgb(247, 247, 238);
  padding: 8px 16px 8px 16px;
  border-radius: 8px;
  border: 0px none rgb(247, 247, 238);
  font-size: 11px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Button — 5 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(247, 247, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(247, 247, 238);
  font-size: 14px;
  font-weight: 400;
```

### Button — 12 instances, 3 variants

**Variant 1** (2 instances)

```css
  background: rgba(41, 41, 25, 0.3);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 2px solid rgb(220, 220, 208);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (7 instances)

```css
  background: oklab(0 0 0 / 0.05);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

**Variant 3** (3 instances)

```css
  background: rgba(41, 41, 25, 0.3);
  color: rgb(247, 247, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 2px solid rgb(220, 220, 208);
  font-size: 14px;
  font-weight: 400;
```

### Button — 6 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(247, 247, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(247, 247, 238);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Card — 9 instances, 2 variants

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(247, 247, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(247, 247, 238);
  font-size: 14px;
  font-weight: 400;
```

### Card — 14 instances, 2 variants

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 12px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (7 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(41, 41, 25);
  padding: 13px 13px 10px 13px;
  border-radius: 12px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 3px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Card — 48 instances, 2 variants

**Variant 1** (47 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(247, 247, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(247, 247, 238);
  font-size: 14px;
  font-weight: 400;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 700;
```

### Card — 46 instances, 1 variant

**Variant 1** (46 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Button — 20 instances, 1 variant

**Variant 1** (20 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(41, 41, 25);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(41, 41, 25);
  font-size: 14px;
  font-weight: 400;
```

### Card — 40 instances, 2 variants

**Variant 1** (39 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 700;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(247, 247, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(247, 247, 238);
  font-size: 32px;
  font-weight: 700;
```

## Layout System

**212 grid containers** and **310 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1680px | 0px |
| 336px | 12.8px |
| 80% | 0px |
| 100% | 0px |
| 1100px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 5-column | 137x |
| 12-column | 42x |
| 1-column | 20x |
| 14-column | 12x |

### Grid Templates

```css
grid-template-columns: 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px;
gap: 64px 12.8px;
grid-template-columns: 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px;
gap: 64px 12.8px;
grid-template-columns: 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px 71.4688px;
gap: 64px 12.8px;
grid-template-columns: 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.6094px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.6094px;
gap: 64px 12.8px;
grid-template-columns: 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px 72.5938px;
gap: 64px 12.8px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 273x |
| column/nowrap | 36x |
| row/wrap | 1x |

**Gap values:** `0px 12.8px`, `10px`, `10px 12.8px`, `12px`, `20px`, `24px`, `2px`, `30px 12.8px`, `4px`, `5px`, `64px 12.8px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 14px | Yes | 4 | Yes | 57082px |
| tablet (768px) | 14px | Yes | 4 | Yes | 57340px |
| desktop (1280px) | 14px | Yes | 14 | Yes | 50401px |
| wide (1920px) | 14px | Yes | 14 | Yes | 60763px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `57082px` → `57340px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `4` → `14`
- Page height: `57340px` → `50401px`

**1280px → 1920px** (desktop → wide):
- Page height: `50401px` → `60763px`

## Interaction States

### Button States

**"Editions"**
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgba(0, 0, 0, 0) → rgb(255, 255, 255);
border-color: rgb(255, 255, 255) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) auto 1px;
```

**"Search"**
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgba(0, 0, 0, 0) → rgb(255, 255, 255);
border-color: rgb(255, 255, 255) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) auto 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 36 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#292919` | `#dcdcd0` | 10.66:1 | AAA |
| `#f7f7ee` | `#292919` | 13.68:1 | AAA |
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#2a2a2a` | `#ececec` | 12.15:1 | AAA |

## Design System Score

**Overall: 87/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 73 !important rules — prefer specificity over overrides
- 1595 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 3 | bold |
| linear | — | 3 | bold |

```css
background: linear-gradient(in oklab, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(in oklab, rgb(220, 220, 208) 0%, rgba(0, 0, 0, 0) 100%);
```

## Z-Index Map

**10 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,10004 | div.f.i.x.e.d. .t.o.p.-.0. .l.e.f.t.-.0. .w.-.f.u.l.l. .z.-.9.9.9.9. .[.&.>.a.].:.n.o.-.u.n.d.e.r.l.i.n.e. .p.r.i.n.t.:.h.i.d.d.e.n, div.m.e.r.c.h.-.m.o.d.a.l. .f.i.x.e.d. .m.a.x.-.m.d.:.m.a.x.-.h.-.[.1.0.0.v.h.]. .l.e.f.t.-.0. .b.o.t.t.o.m.-.0. .m.a.x.-.w.-.f.u.l.l. .m.d.:.m.-.a.u.t.o. .w.-.f.u.l.l. .m.d.:.m.a.x.-.w.-.[.m.i.n.(.4.0.0.p.x.,.c.a.l.c.(.1.0.0.v.w.-.2.4.p.x.).).]. .z.-.[.1.0.0.0.0.]. .b.g.-.l.i.g.h.t. .m.d.:.r.o.u.n.d.e.d.-.3. .t.e.x.t.-.d.a.r.k. .o.v.e.r.f.l.o.w.-.a.u.t.o. .m.a.x.-.m.d.:.m.i.n.-.h.-.s.c.r.e.e.n. .p.l.a.c.e.-.c.o.n.t.e.n.t.-.e.n.d. .m.d.:.i.n.s.e.t.-.a.u.t.o. .m.d.:.t.o.p.-.1./.2. .m.d.:.l.e.f.t.-.3./.4. .m.d.:.-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .m.d.:.-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2, div.t.o.g.g.l.e. .c.o.n.t.a.i.n.-.l.a.y.o.u.t. .n.e.w.-.v.i.e.w. .f.i.x.e.d. .l.e.f.t.-.0. .t.o.p.-.0. .z.-.1.0.0.0.4. .s.i.z.e.-.f.u.l.l. .h.i.d.d.e.n. .o.v.e.r.f.l.o.w.-.h.i.d.d.e.n |
| dropdown | 100,100 | aside.p.y.-.1.2. .w.-.1./.5. .a.b.s.o.l.u.t.e. .g.l.o.b.a.l.-.l.g.:.f.i.x.e.d. .t.o.p.-.0. .b.o.t.t.o.m.-.0. .l.e.f.t.-.0. .z.-.1.0.0. .s.a.f.e.-.h.-.s.v.h. .x.l.:.l.e.f.t.-.[.c.a.l.c.(.(.1.0.0.%.-.1.0.5.r.e.m.)./.2.).]. .g.r.i.d.-.p.a.d.d.i.n.g. .m.a.x.-.w.-.[.c.a.l.c.(.1.0.5.r.e.m.*.0...2.).]. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .t.e.x.t.-.w.h.i.t.e, div.w.-.[.c.a.l.c.(.1.0.0.%.-.2.4.p.x.).]. .m.a.x.-.w.-.5.0.0. .a.b.s.o.l.u.t.e. .t.o.p.-.0. .z.-.[.1.0.0.]. .t.e.x.t.-.w.h.i.t.e. .t.r.a.n.s.i.t.i.o.n.-.[.s.c.a.l.e.,.o.p.a.c.i.t.y.]. .e.a.s.e.-.o.u.t.-.b.a.c.k. .d.u.r.a.t.i.o.n.-.3.0.0. .o.p.a.c.i.t.y.-.0. .s.c.a.l.e.-.8.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e, div.w.-.[.c.a.l.c.(.1.0.0.%.-.2.4.p.x.).]. .m.a.x.-.w.-.5.0.0. .a.b.s.o.l.u.t.e. .t.o.p.-.0. .z.-.[.1.0.0.]. .t.e.x.t.-.w.h.i.t.e. .t.r.a.n.s.i.t.i.o.n.-.[.s.c.a.l.e.,.o.p.a.c.i.t.y.]. .e.a.s.e.-.o.u.t.-.b.a.c.k. .d.u.r.a.t.i.o.n.-.3.0.0. .o.p.a.c.i.t.y.-.0. .s.c.a.l.e.-.8.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e |
| sticky | 10,50 | a.-.t.r.a.n.s.l.a.t.e.-.y.-.f.u.l.l. .a.b.s.o.l.u.t.e. .z.-.1.0. .f.l.e.x. .h.-.f.u.l.l. .p.x.-.2.0. .i.t.e.m.s.-.c.e.n.t.e.r. .n.o.-.u.n.d.e.r.l.i.n.e. .r.o.u.n.d.e.d.-.t.-.n.o.n.e. .t.o.p.-.0. .t.r.a.n.s.i.t.i.o.n.-.a.l.l. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.r.a.n.s.l.a.t.e.-.y.-.0. .f.o.c.u.s.-.r.i.n.g. .b.g.-.g.1. .t.e.x.t.-.g.7, button.f.i.x.e.d. .s.i.z.e.-.s.c.r.e.e.n. .i.n.s.e.t.-.0. .b.g.-.g.7. .g.l.o.b.a.l.-.l.g.:.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .z.-.1.0. .f.o.c.u.s.-.r.i.n.g. .h.i.d.d.e.n. .o.p.a.c.i.t.y.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e, button.f.i.x.e.d. .s.i.z.e.-.s.c.r.e.e.n. .i.n.s.e.t.-.0. .b.g.-.g.7. .g.l.o.b.a.l.-.l.g.:.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .z.-.1.0. .f.o.c.u.s.-.r.i.n.g. .h.i.d.d.e.n. .o.p.a.c.i.t.y.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e |
| base | 0,2 | canvas.a.b.s.o.l.u.t.e. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.7.0.0. .e.a.s.e.-.i.n.-.o.u.t. .i.n.s.e.t.-.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .z.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .o.p.a.c.i.t.y.-.0, div.c.l.o.u.d.-.c.a.r.d. .c.l.o.u.d.-.c.a.r.d.-.p.a.r.a.l.l.a.x. .a.b.s.o.l.u.t.e. .l.e.f.t.-.[.-.6.c.q.i.]. .t.o.p.-.[.8.c.q.i.]. .h.i.d.d.e.n. .l.g.:.b.l.o.c.k. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.1. .w.-.3.4.0, div.s.i.d.e.k.i.c.k.-.c.a.r.d. .g.r.o.u.p. .a.s.p.e.c.t.-.[.2.4.5./.1.0.7.]. .m.d.:.a.s.p.e.c.t.-.[.3.4.0./.1.0.0.]. .w.-.f.u.l.l. .s.h.a.d.o.w.-.[.3.p.x._.6.p.x._.1.2.p.x._.r.g.b.a.(.0.,.0.,.0.,.0...1.3.).]. .r.o.u.n.d.e.d.-.1.2. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .r.e.l.a.t.i.v.e. .z.-.1 |

**Issues:**
- [object Object]

## SVG Icons

**25 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 17 |
| sm | 5 |
| md | 2 |
| xl | 1 |

**Icon colors:** `currentColor`, `white`, `freeze`, `#cfcfd5`, `#1c004f`, `#7126ff`, `#ffffff`, `rgb(0, 0, 0)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter-Variable | self-hosted | 400, normal | normal |
| NeueMontreal | self-hosted | 700 | normal |
| HWCigars | self-hosted | 400 | normal |
| ImperialScript | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 301 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 57 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 14 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 4 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (312x), 4:3 (28x), 16:9 (11x), 2:3 (8x), 9:16 (6x), 3:4 (4x), 3:2 (3x), 1.17:1 (3x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `20ms` | 20 |
| `xs` | `100ms` | 100 |
| `sm` | `160ms` | 160 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |
| `xxl` | `2.1s` | 2100 |

### Easing Families

- **custom** (425 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`, `cubic-bezier(0.72, 0.16, 0.19, 0.96)`, `cubic-bezier(0.34, 0.22, 0.47, 0.84)`
- **ease-out** (70 uses) — `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, `cubic-bezier(0.215, 0.61, 0.355, 1)`
- **spring** (92 uses) — `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **ease-in-out** (39 uses) — `ease`

### Spring / Overshoot Easings

- `cubic-bezier(0.34, 1.56, 0.64, 1)`

## Component Anatomy

### card — 177 instances

**Slots:** media
**Sizes:** lg · md · medium · sm

### button — 64 instances

**Slots:** label
**Variants:** outline
**Sizes:** sm · lg · xs · medium

| variant | count | sample label |
|---|---|---|
| default | 54 | Editions |
| outline | 10 | Play Video |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **try** (19)
- **back** (12)
- **play** (5)
- **create** (5)
- **search** (2)
- **editions** (1)
- **clear** (1)
- **build** (1)

### Button Copy Patterns

- "back to navigation" (12×)
- "play video" (5×)
- "search" (2×)
- "editions" (1×)
- "clear" (1×)
- "create an app that recommends which products i need to reorder." (1×)
- "create a task tracker for my whole team." (1×)
- "create an app that checks returns and cancellation eligibility for orders." (1×)
- "create an event prep app that generates discounted checkout links for selected products." (1×)
- "create a bulk b2b company importer that uploads companies from a csv file." (1×)

### Sample Headings

> Shopify Editions
Winter ’26
> Shopify Editions
Winter ’26
> The Renaissance Edition
> Sidekick
> The Renaissance Edition
> The Renaissance Edition
> Sidekick
> Agentic
> Online
> Retail

## Page Intent

**Type:** `legal` (confidence 0.4)
**Description:** The commerce renaissance is here. Explore 150+ product updates across AI, retail, and more.

## Section Roles

Reading order (top→bottom): nav → nav → testimonials → feature-grid → nav → content → content → content → content → content → logo-wall → content → content → content → content → content → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | Shopify Editions
Winter ’26 | 0.4 |
| 1 | nav | Shopify Editions
Winter ’26 | 0.9 |
| 2 | testimonials | The Renaissance Edition | 0.4 |
| 3 | feature-grid | The Renaissance Edition | 0.8 |
| 4 | nav | The Renaissance Edition | 0.9 |
| 5 | content | Sidekick | 0.3 |
| 6 | content | Agentic | 0.3 |
| 7 | content | Online | 0.3 |
| 8 | content | Retail | 0.3 |
| 9 | content | Marketing | 0.3 |
| 10 | logo-wall | Checkout | 0.85 |
| 11 | content | Operations | 0.3 |
| 12 | content | Shop app | 0.3 |
| 13 | content | B2B | 0.3 |
| 14 | content | Finance | 0.3 |
| 15 | content | Shipping | 0.3 |
| 16 | content | Developer | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.173 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 12px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `photography` (confidence 0.012)
**Counts:** total 376, svg 59, icon 301, screenshot-like 0, photo-like 9
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.582)

Evidence:
- tailwind-like class density 59%

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `NeueMontreal` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
