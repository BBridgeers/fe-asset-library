# Design Language: Jitter · A fast and simple motion design tool on the web

> Extracted from `https://jitter.video` on July 4, 2026
> 550 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f5ff63` | rgb(245, 255, 99) | hsl(64, 100%, 69%) | 2 |
| Secondary | `#da0000` | rgb(218, 0, 0) | hsl(0, 100%, 43%) | 1 |
| Accent | `#17082c` | rgb(23, 8, 44) | hsl(265, 69%, 10%) | 28 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#19171c` | hsl(264, 10%, 10%) | 532 |
| `#ffffff` | hsl(0, 0%, 100%) | 448 |
| `#000000` | hsl(0, 0%, 0%) | 109 |
| `#f2f1f3` | hsl(270, 8%, 95%) | 3 |
| `#97979b` | hsl(240, 2%, 60%) | 2 |

### Background Colors

Used on large-area elements: `#17082c`, `#ffffff`, `#da0000`, `#f5ff63`, `#000000`

### Text Colors

Text color palette: `#000000`, `#19171c`, `#ffffff`, `#17082c`, `#97979b`, `#1d1f27`

### Gradients

```css
background-image: linear-gradient(rgb(169, 129, 255) 0%, rgb(208, 186, 254) 100%);
```

```css
background-image: linear-gradient(rgb(0, 14, 101) 0%, rgb(7, 41, 130) 25%, rgb(2, 121, 225) 70.19%, rgb(137, 225, 248) 100%);
```

```css
background-image: linear-gradient(rgb(41, 10, 103) 0%, rgb(54, 13, 135) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#19171c` | text, border | 532 |
| `#ffffff` | background, text, border | 448 |
| `#000000` | text, border, background | 109 |
| `#17082c` | background, text, border | 28 |
| `#f2f1f3` | background | 3 |
| `#f5ff63` | background | 2 |
| `#97979b` | text, border | 2 |
| `#da0000` | background | 1 |

## Typography

### Font Families

- **Inter** — used for all (504 elements)
- **TWK Lausanne** — used for all (45 elements)
- **Helvetica Neue** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 80px | 5rem | 800 | 76px | -2.4px | h1, h2 |
| 48px | 3rem | 800 | 48px | -1.92px | h2 |
| 30px | 1.875rem | 800 | 30px | -0.6px | h3 |
| 21px | 1.3125rem | 800 | 19.95px | -0.42px | h3, br |
| 20px | 1.25rem | 600 | 30px | -0.4px | p, a, span |
| 18px | 1.125rem | 600 | 18px | -0.36px | a, span, header, div |
| 17px | 1.0625rem | 600 | 24px | -0.34px | div, svg, path |
| 16px | 1rem | 600 | 24px | -0.352px | a, svg, path, span |
| 15px | 0.9375rem | 600 | 24px | -0.3px | span |
| 12px | 0.75rem | 400 | 16.8px | normal | body, div, main, section |
| 10px | 0.625rem | 400 | normal | normal | html, head, meta, link |

### Heading Scale

```css
h1 { font-size: 80px; font-weight: 800; line-height: 76px; }
h2 { font-size: 48px; font-weight: 800; line-height: 48px; }
h3 { font-size: 30px; font-weight: 800; line-height: 30px; }
h3 { font-size: 21px; font-weight: 800; line-height: 19.95px; }
h2 { font-size: 18px; font-weight: 600; line-height: 18px; }
h2 { font-size: 12px; font-weight: 400; line-height: 16.8px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 400; line-height: 16.8px; }
```

### Font Weights in Use

`400` (457x), `600` (73x), `800` (20x)

## Spacing

**Base unit:** 5px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-5 | 5px | 0.3125rem |
| spacing-30 | 30px | 1.875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-70 | 70px | 4.375rem |
| spacing-80 | 80px | 5rem |
| spacing-98 | 98px | 6.125rem |
| spacing-120 | 120px | 7.5rem |
| spacing-160 | 160px | 10rem |
| spacing-180 | 180px | 11.25rem |
| spacing-190 | 190px | 11.875rem |
| spacing-200 | 200px | 12.5rem |
| spacing-210 | 210px | 13.125rem |
| spacing-265 | 265px | 16.5625rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xl | 20px | 13 |
| full | 40px | 6 |
| full | 50px | 6 |
| full | 60px | 2 |

## Box Shadows

**xl** — blur: 19px
```css
box-shadow: rgba(25, 23, 28, 0) 0px 69px 19px 0px, rgba(25, 23, 28, 0.01) 0px 44px 18px 0px, rgba(25, 23, 28, 0.05) 0px 25px 15px 0px, rgba(25, 23, 28, 0.09) 0px 11px 11px 0px, rgba(25, 23, 28, 0.1) 0px 3px 6px 0px;
```

## CSS Custom Properties

### Colors

```css
--tw-inset-ring-shadow: 0 0 #0000;
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--tw-border-style: solid;
--tw-ring-offset-width: 0px;
--tw-ring-offset-color: #fff;
```

### Spacing

```css
--tw-space-x-reverse: 0;
--tw-space-y-reverse: 0;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
--tw-inset-shadow: 0 0 #0000;
```

### Other

```css
--virtual-scrollbar-width: 0px;
--tw-translate-z: 0;
--gradient-end-plain: rgb(141, 93, 239);
--tw-divide-y-reverse: 0;
--tw-translate-y: 0;
--tw-translate-x: 0;
--ease-overshoot-linear: linear(0, .255, .4449, .6018, .7355, .8513, .9525, 1.0413, 1.1195, 1.1881, 1.2484, 1.3011, 1.3468, 1.3862, 1.4198, 1.4479, 1.4709, 1.4892, 1.503, 1.5126, 1.5182, 1.52, 1.5189, 1.5156, 1.5101, 1.5025, 1.4929, 1.4817, 1.469, 1.4552, 1.4406, 1.4254, 1.4099, 1.3943, 1.3787, 1.3633, 1.3481, 1.3333, 1.3188, 1.3048, 1.2912, 1.278, 1.2653, 1.253, 1.2412, 1.2298, 1.2188, 1.2083, 1.1981, 1.1883, 1.1789, 1.1698, 1.1611, 1.1528, 1.1447, 1.137, 1.1296, 1.1225, 1.1156, 1.1091, 1.1028, 1.0967, 1.0909, 1.0854, 1.0801, 1.075, 1.0701, 1.0654, 1.061, 1.0567, 1.0526, 1.0488, 1.0451, 1.0415, 1.0382, 1.035, 1.032, 1.0292, 1.0265, 1.0239, 1.0215, 1.0193, 1.0172, 1.0152, 1.0134, 1.0117, 1.0101, 1.0086, 1.0073, 1.0061, 1.005, 1.004, 1.0032, 1.0024, 1.0018, 1.0012, 1.0008, 1.0004, 1.0002, 1, 1);
--tw-outline-style: solid;
--gradient-start-plain: rgb(122, 64, 237);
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
| md | 768px | min-width |
| lg | 1024px | min-width |
| xl | 1280px | min-width |
| 2xl | 1536px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `1.2s`, `0.5s`, `0.8s`, `0.2s`, `0.1s`, `0.4s`, `0.9s`, `0.6s`, `0.16s`, `0.01s`, `0.25s`

### Common Transitions

```css
transition: all;
transition: background-color 0.3s linear;
transition: transform 0.3s linear(0 0%, 0.255 1%, 0.4449 2%, 0.6018 3%, 0.7355 4%, 0.8513 5%, 0.9525 6%, 1.0413 7%, 1.1195 8%, 1.1881 9%, 1.2484 10%, 1.3011 11%, 1.3468 12%, 1.3862 13%, 1.4198 14%, 1.4479 15%, 1.4709 16%, 1.4892 17%, 1.503 18%, 1.5126 19%, 1.5182 20%, 1.52 21%, 1.5189 22%, 1.5156 23%, 1.5101 24%, 1.5025 25%, 1.4929 26%, 1.4817 27%, 1.469 28%, 1.4552 29%, 1.4406 30%, 1.4254 31%, 1.4099 32%, 1.3943 33%, 1.3787 34%, 1.3633 35%, 1.3481 36%, 1.3333 37%, 1.3188 38%, 1.3048 39%, 1.2912 40%, 1.278 41%, 1.2653 42%, 1.253 43%, 1.2412 44%, 1.2298 45%, 1.2188 46%, 1.2083 47%, 1.1981 48%, 1.1883 49%, 1.1789 50%, 1.1698 51%, 1.1611 52%, 1.1528 53%, 1.1447 54%, 1.137 55%, 1.1296 56%, 1.1225 57%, 1.1156 58%, 1.1091 59%, 1.1028 60%, 1.0967 61%, 1.0909 62%, 1.0854 63%, 1.0801 64%, 1.075 65%, 1.0701 66%, 1.0654 67%, 1.061 68%, 1.0567 69%, 1.0526 70%, 1.0488 71%, 1.0451 72%, 1.0415 73%, 1.0382 74%, 1.035 75%, 1.032 76%, 1.0292 77%, 1.0265 78%, 1.0239 79%, 1.0215 80%, 1.0193 81%, 1.0172 82%, 1.0152 83%, 1.0134 84%, 1.0117 85%, 1.0101 86%, 1.0086 87%, 1.0073 88%, 1.0061 89%, 1.005 90%, 1.004 91%, 1.0032 92%, 1.0024 93%, 1.0018 94%, 1.0012 95%, 1.0008 96%, 1.0004 97%, 1.0002 98%, 1 99%, 1 100%), color 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
transition: transform 1.2s cubic-bezier(0.19, 1, 0.22, 1);
transition: border-radius 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
transition: transform 0.8s cubic-bezier(0.33, 1.42, 0.05, 0.96), opacity 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
transition: opacity 0.1s linear;
transition: color 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.4s cubic-bezier(0.22, 0.73, 0.3, 1.39);
transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

### Keyframe Animations

**_overlayShow_1fq9z_1**
```css
@keyframes _overlayShow_1fq9z_1 {
  0% { opacity: 0; }
  100% { opacity: 0.18; }
}
```

**_contentShow_1fq9z_1**
```css
@keyframes _contentShow_1fq9z_1 {
  0% { opacity: 0; transform: translate(-50%, 10px) scale(0.96); }
  100% { opacity: 1; transform: translate(-50%) scale(1); }
}
```

**_slideDown_zqko4_1**
```css
@keyframes _slideDown_zqko4_1 {
  0% { height: 0px; }
  100% { height: var(--radix-collapsible-content-height); }
}
```

**_slideUp_zqko4_1**
```css
@keyframes _slideUp_zqko4_1 {
  0% { height: var(--radix-collapsible-content-height); }
  100% { height: 0px; }
}
```

**_fade-in_15sft_1**
```css
@keyframes _fade-in_15sft_1 {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**_overlayShow_16wza_1**
```css
@keyframes _overlayShow_16wza_1 {
  0% { opacity: 0; }
  100% { opacity: var(--overlay-opacity,.18); }
}
```

**_contentShow_16wza_1**
```css
@keyframes _contentShow_16wza_1 {
  0% { opacity: 0; transform: translate(calc(-50% - var(--removed-body-scroll-bar-size,0px) / 2), 10px) scale(.96); }
  100% { opacity: 1; transform: translate(calc(-50% - var(--removed-body-scroll-bar-size,0px) / 2), 0) scale(1); }
}
```

**_contentHide_16wza_1**
```css
@keyframes _contentHide_16wza_1 {
  0% { opacity: 1; transform: translate(calc(-50% - var(--removed-body-scroll-bar-size,0px) / 2), 0) scale(1); }
  100% { opacity: 0; transform: translate(calc(-50% - var(--removed-body-scroll-bar-size,0px) / 2), 10px) scale(.96); }
}
```

**_show_1wr62_1**
```css
@keyframes _show_1wr62_1 {
  0% { opacity: 0; }
  100% { opacity: 0.5; }
}
```

**_hide_1wr62_1**
```css
@keyframes _hide_1wr62_1 {
  0% { opacity: 0.5; }
  100% { opacity: 0; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (10 instances)

```css
.button {
  color: rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 600;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (43 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (71 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (17 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(25, 23, 28);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (4 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(25, 23, 28);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 18px;
}
```

### Dropdowns (52 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(25, 23, 28);
  padding-top: 0px;
}
```

### Badges (6 instances)

```css
.badge {
  background-color: rgb(255, 255, 255);
  color: rgb(25, 23, 28);
  font-size: 17px;
  font-weight: 600;
  padding-top: 0px;
  padding-right: 6px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(25, 23, 28);
  padding: 10px 10px 10px 10px;
  border-radius: 0px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 600;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgb(242, 241, 243);
  color: rgb(25, 23, 28);
  padding: 8px 50px 8px 50px;
  border-radius: 50px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 600;
```

### Link — 7 instances, 2 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
```

**Variant 2** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(23, 8, 44);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(23, 8, 44);
  font-size: 18px;
  font-weight: 600;
```

### Card — 3 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(25, 23, 28);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 400;
```

### Card — 3 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(25, 23, 28);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(25, 23, 28);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(25, 23, 28);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 600;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(25, 23, 28);
  padding: 0px 0px 0px 0px;
  border-radius: 50px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 600;
```

### Button — 4 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(25, 23, 28);
  padding: 18px 50px 18px 50px;
  border-radius: 0px;
  border: 0px none rgb(25, 23, 28);
  font-size: 18px;
  font-weight: 600;
```

**Variant 2** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(255, 255, 255, 0.35);
  padding: 18px 50px 18px 50px;
  border-radius: 0px;
  border: 0px none rgba(255, 255, 255, 0.35);
  font-size: 18px;
  font-weight: 600;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 20px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
```

## Layout System

**2 grid containers** and **160 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 1x |
| 10-column | 1x |

### Grid Templates

```css
grid-template-columns: 68px 68px 68px 68px 68px 68px 68px 68px 68px 68px;
gap: 20px;
grid-template-columns: 64px 64px 64px 64px 64px 64px 64px 64px 64px 64px 0px 0px;
gap: 20px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 117x |
| column/nowrap | 40x |
| row/wrap | 3x |

**Gap values:** `10px`, `120px`, `15px`, `20px`, `24px`, `30px`, `30px normal`, `50px 22px`, `5px`, `6px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | No | 0 | Yes | 18147px |
| tablet (768px) | 12px | No | 0 | Yes | 18536px |
| desktop (1280px) | 12px | Yes | 12 | Yes | 16154px |
| wide (1920px) | 12px | Yes | 20 | Yes | 20075px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `18147px` → `18536px`

**768px → 1280px** (tablet → desktop):
- H1 size: `64px` → `80px`
- Nav visibility: `hidden` → `visible`
- Max grid columns: `0` → `12`
- Page height: `18536px` → `16154px`

**1280px → 1920px** (desktop → wide):
- H1 size: `80px` → `140px`
- Max grid columns: `12` → `20`
- Page height: `16154px` → `20075px`

## Interaction States

### Link Hover

```css
opacity: 1 → 0.685018;
```

### Input Focus

```css
border-color: rgba(255, 255, 255, 0.1) → rgba(255, 255, 255, 0.56);
outline: rgb(255, 255, 255) none 0px → rgb(255, 255, 255) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 5 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#19171c` | `#f2f1f3` | 15.8:1 | AAA |
| `#19171c` | `#ffffff` | 17.79:1 | AAA |
| `#19171c` | `#f5ff63` | 16.4:1 | AAA |

## Design System Score

**Overall: 91/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 110 !important rules — prefer specificity over overrides
- 97% of CSS is unused — consider purging
- 61485 duplicate CSS declarations

## Gradients

**3 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | — | 4 | bold |
| linear | — | 2 | brand |

```css
background: linear-gradient(rgb(169, 129, 255) 0%, rgb(208, 186, 254) 100%);
background: linear-gradient(rgb(0, 14, 101) 0%, rgb(7, 41, 130) 25%, rgb(2, 121, 225) 70.19%, rgb(137, 225, 248) 100%);
background: linear-gradient(rgb(41, 10, 103) 0%, rgb(54, 13, 135) 100%);
```

## Z-Index Map

**9 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1001 | a._.l.i.n.k._.w.l.s.q.n._.1. .l.i.n.k. .b.u.t.t.o.n. ._.b.u.t.t.o.n._.r.u.o.p.i._.1. ._.g.r.a.y._.r.u.o.p.i._.1.0.1. ._.s.m.a.l.l._.r.u.o.p.i._.1.5.0. ._.s.k.i.p.T.o.M.a.i.n.C.o.n.t.e.n.t._.o.7.v.m.5._.1.0.8, div._.c.o.l.u.m.n.R.i.g.h.t._.o.7.v.m.5._.4.6 |
| sticky | 10,15 | div._.p.r.e.B.u.r.g.e.r.B.u.t.t.o.n._.o.7.v.m.5._.5.0, div._.i.n.n.e.r._.i.3.h.6.3._.1.2. ._.f.o.o.t.e.r.I.n.n.e.r._.1.w.e.b.7._.4.7, header._.h.e.a.d.e.r._.o.7.v.m.5._.2. ._.i.s.S.t.i.c.k.y._.o.7.v.m.5._.3.8. ._.w.a.s.S.t.i.c.k.y._.o.7.v.m.5._.1.5.4. ._.i.s.M.i.n.i.m.i.z.e.d._.o.7.v.m.5._.3.8. ._.a.n.i.m.a.t.e.I.n._.o.7.v.m.5._.3.4. ._.l.i.g.h.t._.o.7.v.m.5._.9.3 |
| base | 1,4 | a._.c.a.r.d.L.i.n.k._.o.7.v.m.5._.9.6.9, a._.c.a.r.d.L.i.n.k._.o.7.v.m.5._.9.6.9, a._.c.a.r.d.L.i.n.k._.o.7.v.m.5._.9.6.9 |

## SVG Icons

**11 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| md | 4 |
| lg | 1 |
| xl | 4 |

**Icon colors:** `currentColor`, `#00B2FF`, `white`, `#DA0000`, `#30F7EE`, `rgb(0, 0, 0)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |
| Euclid Circular B | self-hosted | 500 | normal |
| TWK Lausanne | self-hosted | 600, 700, 750, 800 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 36 | objectFit: contain, borderRadius: 0px, shape: square |
| general | 6 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 2.83:1 (33x), 3:2 (6x), 4.24:1 (1x), 4:3 (1x), 2.5:1 (1x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `10ms` | 10 |
| `xs` | `100ms` | 100 |
| `sm` | `160ms` | 160 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `800ms` | 800 |

### Easing Families

- **linear** (9 uses) — `linear`
- **ease-out** (174 uses) — `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, `cubic-bezier(0.19, 1, 0.22, 1)`
- **spring** (22 uses) — `cubic-bezier(0.33, 1.42, 0.05, 0.96)`, `cubic-bezier(0.22, 0.73, 0.3, 1.39)`
- **ease-in-out** (6 uses) — `ease`

### Spring / Overshoot Easings

- `cubic-bezier(0.33, 1.42, 0.05, 0.96)`
- `cubic-bezier(0.22, 0.73, 0.3, 1.39)`

## Component Anatomy

### button — 14 instances

**Slots:** label
**Variants:** link

| variant | count | sample label |
|---|---|---|
| default | 11 | Skip to main content |
| link | 3 | Skip to main content |

### link — 7 instances


### card — 6 instances

**Slots:** media

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **try** (3)
- **get** (3)
- **skip** (2)
- **all** (1)
- **companies** (1)
- **agencies** (1)
- **studios** (1)

### Button Copy Patterns

- "get started for free" (3×)
- "skip to main content" (2×)
- "try for free" (2×)
- "log in
try for free" (1×)
- "all" (1×)
- "companies" (1×)
- "agencies" (1×)
- "studios" (1×)

### Sample Headings

> Main navigation
> Import
from Figma
> A brand-new way to design and animate
> Import from Figma
> A brand-new way to design and animate
> Main navigation
> Import
from Figma
> A brand-new way to design and animate
> Import from Figma
> A brand-new way to design and animate

## Page Intent

**Type:** `landing` (confidence 0.59)
**Description:** Jitter is a collaborative motion design tool that lets you create professional animations in minutes, no matter your experience with motion.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): testimonials → hero → testimonials → logo-wall → hero → footer → cta → nav → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | cta | Main navigation | 0.75 |
| 1 | nav | Main navigation | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | nav | — | 0.9 |
| 4 | testimonials | Customer stories | 0.4 |
| 5 | hero | Customer stories | 0.85 |
| 6 | testimonials | Customer stories listing | 0.4 |
| 7 | logo-wall | Trusted by over 20,000 brands and agencies. | 0.85 |
| 8 | hero | Trusted by over 20,000 brands and agencies. | 0.85 |
| 9 | footer | Try Jitter today | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.33 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 60px |
| backdrop-filter in use | no |
| Gradients | 3 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.46)
**Counts:** total 42, svg 36, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** ultra-wide
**Radius profile on images:** square

## Component Screenshots

7 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 272 × 52 | `screenshots/button-default-0.png` |
| button--default | 1 | 860 × 52 | `screenshots/button-default-1.png` |
| button--default | 2 | 158 × 52 | `screenshots/button-default-2.png` |
| card--default | 0 | 298 × 213 | `screenshots/card-default-0.png` |
| card--default | 1 | 298 × 213 | `screenshots/card-default-1.png` |
| card--default | 2 | 298 × 213 | `screenshots/card-default-2.png` |
| input--default | 0 | 440 × 52 | `screenshots/input-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
