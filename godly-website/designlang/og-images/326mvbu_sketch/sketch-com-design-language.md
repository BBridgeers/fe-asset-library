# Design Language: Sketch · Design, prototype, collaborate and handoff

> Extracted from `https://www.sketch.com/` on July 4, 2026
> 1210 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 64 |
| Secondary | `#ff7843` | rgb(255, 120, 67) | hsl(17, 100%, 63%) | 12 |
| Accent | `#ff0000` | rgb(255, 0, 0) | hsl(0, 100%, 50%) | 9 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 1562 |
| `#212123` | hsl(240, 3%, 13%) | 712 |
| `#ffffff` | hsl(0, 0%, 100%) | 108 |
| `#5c5c5c` | hsl(0, 0%, 36%) | 12 |
| `#151515` | hsl(0, 0%, 8%) | 8 |
| `#f5f5f5` | hsl(0, 0%, 96%) | 5 |
| `#adadad` | hsl(0, 0%, 68%) | 1 |

### Background Colors

Used on large-area elements: `#f5f5f5`, `#ffffff`, `#000000`, `#fafafa`, `#ff7843`

### Text Colors

Text color palette: `#000000`, `#212123`, `#0000ee`, `#ffffff`, `#5c5c5c`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.15) 100%), none;
```

```css
background-image: linear-gradient(rgb(255, 255, 255) 65%, rgba(255, 255, 255, 0) 100%);
```

```css
background-image: linear-gradient(104deg, rgb(252, 122, 155) 0%, rgb(180, 126, 238) 100%);
```

```css
background-image: linear-gradient(90deg, rgb(50, 173, 247) 20%, rgb(116, 75, 208) 40%, rgb(233, 127, 66) 50%, rgb(50, 173, 247) 75%);
```

```css
background-image: linear-gradient(191deg, rgb(247, 229, 198) 0%, rgb(239, 211, 215) 100%);
```

```css
background-image: linear-gradient(29deg, rgb(185, 232, 222) 0%, rgba(0, 199, 184, 0.27) 100%);
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 0%, rgb(20, 29, 51) 50%);
```

```css
background-image: linear-gradient(204deg, rgb(220, 238, 254) 0%, rgb(210, 216, 249) 100%);
```

```css
background-image: linear-gradient(104deg, rgb(247, 189, 47) 0%, rgb(248, 165, 126) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 1562 |
| `#212123` | text, border | 712 |
| `#ffffff` | background, text, border | 108 |
| `#0000ee` | text, border | 64 |
| `#5c5c5c` | text, border | 12 |
| `#ff7843` | background | 12 |
| `#ff0000` | background | 9 |
| `#151515` | background | 8 |
| `#f5f5f5` | background | 5 |
| `#555dff` | background | 2 |
| `#adadad` | background | 1 |
| `#03cbbc` | background | 1 |
| `#4389e6` | background | 1 |

## Typography

### Font Families

- **InterVariable** — used for all (1124 elements)
- **Times New Roman** — used for body (80 elements)
- **Reckless** — used for headings (6 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 76px | 4.75rem | 500 | 76px | -1.5px | h1, h2 |
| 44px | 2.75rem | 500 | 48px | -1px | h3, h2 |
| 24px | 1.5rem | 400 | 32px | normal | p |
| 22px | 1.375rem | 600 | 24px | normal | h3 |
| 20px | 1.25rem | 500 | 28px | normal | p |
| 17px | 1.0625rem | 300 | 24px | normal | div, h3, h2 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 15px | 0.9375rem | 500 | 20px | normal | a, div, svg, path |
| 14px | 0.875rem | 400 | 20px | normal | div, time, a, svg |
| 12px | 0.75rem | 500 | 14px | normal | span, div |
| 11px | 0.6875rem | 600 | 12px | normal | div |
| 10px | 0.625rem | 600 | 12px | normal | span |

### Heading Scale

```css
h1 { font-size: 76px; font-weight: 500; line-height: 76px; }
h3 { font-size: 44px; font-weight: 500; line-height: 48px; }
h3 { font-size: 22px; font-weight: 600; line-height: 24px; }
h3 { font-size: 17px; font-weight: 300; line-height: 24px; }
h3 { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (956x), `500` (110x), `300` (79x), `600` (65x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-52 | 52px | 3.25rem |
| spacing-76 | 76px | 4.75rem |
| spacing-88 | 88px | 5.5rem |
| spacing-96 | 96px | 6rem |
| spacing-110 | 110px | 6.875rem |
| spacing-128 | 128px | 8rem |
| spacing-212 | 212px | 13.25rem |
| spacing-244 | 244px | 15.25rem |
| spacing-352 | 352px | 22rem |
| spacing-376 | 376px | 23.5rem |
| spacing-424 | 424px | 26.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 1 |
| md | 8px | 6 |
| lg | 12px | 52 |
| lg | 16px | 1 |
| xl | 20px | 35 |
| xl | 24px | 8 |
| full | 28px | 2 |
| full | 50px | 2 |
| full | 9999px | 14 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(230, 230, 230) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 1px 2px 0px inset;
```

**xs (inset)** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 0.5px 1px 0.5px inset;
```

**xs (inset)** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.5) 0px 1px 4px 0px inset, rgba(0, 0, 0, 0.94) 0px -2px 4px 0px inset, rgba(0, 0, 0, 0.2) 0px 1px 4px 0px;
```

**xs** — blur: 2px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;
```

**sm** — blur: 3px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 1px 3px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 4px 0px, rgba(0, 0, 0, 0.02) 0px 4px 8px 0px, rgba(0, 0, 0, 0.08) 0px 1px 2px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px;
```

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 8px 0px;
```

**xl** — blur: 200px
```css
box-shadow: rgb(200, 171, 173) 0px 40px 200px 0px;
```

## CSS Custom Properties

### Colors

```css
--swiper-theme-color: #007aff;
```

### Other

```css
--rotationAmount: 3deg;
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
| xs | 359px | max-width |
| xs | 360px | min-width |
| 389px | 389px | max-width |
| 390px | 390px | min-width |
| sm | 419px | max-width |
| sm | 420px | min-width |
| sm | 450px | min-width |
| sm | 500px | min-width |
| sm | 639px | max-width |
| sm | 640px | min-width |
| sm | 694px | min-width |
| md | 767px | max-width |
| md | 768px | min-width |
| 883px | 883px | max-width |
| lg | 976px | min-width |
| lg | 1023px | max-width |
| lg | 1024px | min-width |
| 1105px | 1105px | max-width |
| xl | 1219px | max-width |
| xl | 1220px | min-width |
| 1439px | 1439px | max-width |
| 1440px | 1440px | min-width |
| 2xl | 1599px | max-width |
| 2xl | 1600px | min-width |
| 1919px | 1919px | max-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.125s`, `0.2s`, `0.25s`, `0s`, `0.4s`, `0.6s`

### Common Transitions

```css
transition: all;
transition: background-color 0.125s cubic-bezier(0.455, 0.03, 0.515, 0.955), opacity 0.125s cubic-bezier(0.455, 0.03, 0.515, 0.955), visibility 0.125s cubic-bezier(0.455, 0.03, 0.515, 0.955);
transition: color 0.2s;
transition: 0.125s cubic-bezier(0.25, 0.46, 0.45, 0.94);
transition: opacity 0.2s;
transition: stroke 0.125s cubic-bezier(0.455, 0.03, 0.515, 0.955), fill 0.125s cubic-bezier(0.455, 0.03, 0.515, 0.955), transform 0.125s cubic-bezier(0.455, 0.03, 0.515, 0.955);
transition: background-color 0.2s;
transition: background-color 0.2s, color 0.2s;
transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.25s cubic-bezier(0.19, 1, 0.22, 1), visibility 0s linear 0.25s;
```

### Keyframe Animations

**swiper-preloader-spin**
```css
@keyframes swiper-preloader-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**wipe**
```css
@keyframes wipe {
  100% { transform: scaleX(1); }
}
```

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**fadeIn**
```css
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**visibilityIn**
```css
@keyframes visibilityIn {
  0% { visibility: hidden; }
  100% { visibility: visible; }
}
```

**fadeOut**
```css
@keyframes fadeOut {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**fadeInDown**
```css
@keyframes fadeInDown {
  0% { opacity: 0; transform: translateY(-2rem); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**fadeInUp**
```css
@keyframes fadeInUp {
  0% { opacity: 0; transform: translateY(2rem); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**blink**
```css
@keyframes blink {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}
```

**flash**
```css
@keyframes flash {
  0%, 50%, 100% { opacity: 1; }
  25%, 75% { opacity: 0; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (10 instances)

```css
.button {
  background-color: rgb(21, 21, 21);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 600;
  padding-top: 11px;
  padding-right: 24px;
  border-radius: 24px;
}
```

### Cards (4 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 50%;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 2px 4px 0px;
  padding-top: 6px;
  padding-right: 6px;
}
```

### Inputs (3 instances)

```css
.input {
  background-color: rgb(249, 249, 249);
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (100 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 15px;
  font-weight: 400;
}
```

### Navigation (232 instances)

```css
.navigatio {
  background-color: rgba(0, 0, 0, 0.08);
  color: rgb(33, 33, 35);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 8px 0px;
}
```

### Footer (82 instances)

```css
.foote {
  background-color: rgb(250, 250, 250);
  color: rgba(0, 0, 0, 0.64);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (2 instances)

```css
.modal {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (10 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.08) 0px 4px 8px 0px;
  border-color: rgb(33, 33, 35);
  padding-top: 0px;
}
```

### Badges (9 instances)

```css
.badge {
  background-color: rgb(85, 93, 255);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 600;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 9999px;
}
```

### Switches (10 instances)

```css
.switche {
  background-color: rgb(0, 0, 0);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(21, 21, 21);
  color: rgb(255, 255, 255);
  padding: 11px 16px 12px 24px;
  border-radius: 24px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 600;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(21, 21, 21);
  color: rgb(255, 255, 255);
  padding: 9px 16px 10px 16px;
  border-radius: 24px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 600;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(33, 33, 35);
  padding: 4px 4px 4px 4px;
  border-radius: 28px;
  border: 0px none rgb(33, 33, 35);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(33, 33, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(33, 33, 35);
  font-size: 16px;
  font-weight: 400;
```

### Button — 6 instances, 2 variants

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0.04);
  color: rgb(33, 33, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 0px none rgb(33, 33, 35);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 238);
  padding: 6px 6px 6px 6px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.1);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(21, 21, 21);
  color: rgb(255, 255, 255);
  padding: 11px 24px 12px 24px;
  border-radius: 24px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 600;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(255, 255, 255, 0.48);
  color: rgb(33, 33, 35);
  padding: 100px 100px 78px 78px;
  border-radius: 20px;
  border: 0px none rgb(33, 33, 35);
  font-size: 16px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(249, 249, 249);
  color: rgb(0, 0, 0);
  padding: 12px 14px 12px 14px;
  border-radius: 16px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(21, 21, 21);
  color: rgb(255, 255, 255);
  padding: 11px 24px 12px 24px;
  border-radius: 24px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 600;
```

## Layout System

**8 grid containers** and **216 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1200px | 0px |
| 570px | 0px |
| 792px | 0px |
| 1152px | 0px |
| 996px | 78px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 5x |
| 4-column | 2x |
| 12-column | 1x |

### Grid Templates

```css
grid-template-columns: 282px 282px 282px 282px;
gap: 24px;
grid-template-columns: 282px 282px 282px 282px;
gap: 24px;
grid-template-columns: 78px 78px 78px 78px 78px 78px 78px 78px 78px 78px 78px 78px;
gap: normal 24px;
grid-template-columns: 556px 556px;
gap: 24px;
grid-template-columns: 556px 556px;
gap: 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 29x |
| row/nowrap | 172x |
| column/wrap | 6x |
| row/wrap | 9x |

**Gap values:** `12px`, `24px`, `32px 24px`, `4px 12px`, `60px`, `88px`, `8px`, `96px`, `normal 24px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 2 | Yes | 13065px |
| tablet (768px) | 16px | Yes | 2 | Yes | 8706px |
| desktop (1280px) | 16px | Yes | 4 | Yes | 8250px |
| wide (1920px) | 16px | Yes | 4 | Yes | 8547px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `48px` → `56px`
- Page height: `13065px` → `8706px`

**768px → 1280px** (tablet → desktop):
- H1 size: `56px` → `76px`
- Max grid columns: `2` → `4`
- Page height: `8706px` → `8250px`

**1280px → 1920px** (desktop → wide):
- H1 size: `76px` → `96px`
- Page height: `8250px` → `8547px`

## Interaction States

### Button States

**"Sign up"**
```css
/* Hover */
box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.5) 0px 1px 4px 0px inset, rgba(0, 0, 0, 0.94) 0px -2px 4px 0px inset, rgba(0, 0, 0, 0.2) 0px 1px 4px 0px → rgba(0, 0, 0, 0.05) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.5) 0px 1px 4px 0px inset, rgba(0, 0, 0, 0.94) 0px -2px 4px 0px inset, rgba(0, 0, 0, 0.11) 0px 1px 4px 0px;
```
```css
/* Focus */
box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.5) 0px 1px 4px 0px inset, rgba(0, 0, 0, 0.94) 0px -2px 4px 0px inset, rgba(0, 0, 0, 0.2) 0px 1px 4px 0px → rgba(0, 0, 0, 0.05) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.5) 0px 1px 4px 0px inset, rgba(0, 0, 0, 0.94) 0px -2px 4px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 4px 0px;
```

### Input Focus

```css
background-color: rgb(249, 249, 249) → rgb(255, 255, 255);
box-shadow: rgb(230, 230, 230) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 1px 2px 0px inset → rgba(0, 0, 0, 0.1) 0px 0px 1px 0px inset, rgb(85, 93, 255) 0px 0px 0px 2px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 8 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#151515` | 18.26:1 | AAA |
| `#ffffff` | `#555dff` | 4.78:1 | AA |

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Strong accessibility compliance

**Issues:**
- 15 !important rules — prefer specificity over overrides
- 85% of CSS is unused — consider purging
- 6263 duplicate CSS declarations

## Gradients

**9 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 3 | bold |
| linear | — | 2 | brand |
| linear | 104deg | 2 | brand |
| linear | 90deg | 4 | bold |
| linear | 191deg | 2 | brand |
| linear | 29deg | 2 | brand |
| linear | — | 2 | brand |
| linear | 204deg | 2 | brand |
| linear | 104deg | 2 | brand |

```css
background: linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.15) 100%);
background: linear-gradient(rgb(255, 255, 255) 65%, rgba(255, 255, 255, 0) 100%);
background: linear-gradient(104deg, rgb(252, 122, 155) 0%, rgb(180, 126, 238) 100%);
background: linear-gradient(90deg, rgb(50, 173, 247) 20%, rgb(116, 75, 208) 40%, rgb(233, 127, 66) 50%, rgb(50, 173, 247) 75%);
background: linear-gradient(191deg, rgb(247, 229, 198) 0%, rgb(239, 211, 215) 100%);
```

## Z-Index Map

**7 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,100000 | header.m.a.i.n.-.n.a.v. .m.a.i.n.-.n.a.v.-.-.t.r.a.n.s.p.a.r.e.n.t. .w.a.s.-.s.t.i.c.k.y, div.o.v.e.r.l.a.y. .j.s.-.o.v.e.r.l.a.y. .o.v.e.r.l.a.y.-.-.n.a.v.i.g.a.t.i.o.n, div.g.r.i.d.-.l.a.y.o.u.t |
| dropdown | 100,100 | div.m.o.b.i.l.e.-.n.a.v, div.m.o.b.i.l.e.-.n.a.v._._.a.c.t.i.o.n.s, div.t.o.p.-.b.a.r |
| sticky | 10,10 | a.p.r.o.m.o._._.b.a.n.n.e.r._._.l.i.n.k, a.i.t.e.m._._.l.i.n.k |
| base | -1,1 | div.h.e.r.o._._.o.r.b.s.-.w.r.a.p.p.e.r, img.h.e.r.o._._.o.r.b.s, mave-clip.v.i.d.e.o.-.p.l.a.y.e.r. .i.t.e.m._._.a.s.s.e.t |

**Issues:**
- [object Object]

## SVG Icons

**38 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 2 |
| md | 10 |
| xl | 26 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `#858585`, `currentcolor`, `#EBEBEB`, `#fff`, `#000`, `url(#b)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Marfa | self-hosted | 100 900 | normal |
| Marfa Mono | self-hosted | 400 | normal |
| Caveat | self-hosted | 400, 700 | normal |
| Reckless | self-hosted | 500, 600 | normal |
| Meshed Display | self-hosted | 100 900 | normal |
| InterVariable | self-hosted | 100 900 | normal, italic |
| Inter var | self-hosted | 100 900 | normal, italic |
| Inter | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |
| InterDisplay | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 7 | objectFit: fill, borderRadius: 12px, shape: rounded |
| thumbnail | 7 | objectFit: fill, borderRadius: 8px, shape: rounded |
| gallery | 4 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (9x), 9:16 (5x), 3:2 (2x), 21:9 (1x), 4:3 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `125ms` | 125 |
| `sm` | `200ms` | 200 |
| `md` | `400ms` | 400 |
| `lg` | `600ms` | 600 |

### Easing Families

- **custom** (67 uses) — `cubic-bezier(0.455, 0.03, 0.515, 0.955)`, `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (7 uses) — `cubic-bezier(0.25, 0.46, 0.45, 0.94)`, `cubic-bezier(0.19, 1, 0.22, 1)`, `cubic-bezier(0.165, 0.84, 0.44, 1)`
- **linear** (2 uses) — `linear`
- **ease-in-out** (4 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `fadeInDown` | slide-y | opacity, transform | 11 |
| `scaleInDown` | slide-y | opacity, transform, visibility | 3 |
| `tiltInUp` | reveal | opacity, transform | 1 |
| `shimmer` | custom | background-position | 3 |
| `shimmer` | custom | background-position | 3 |
| `marquee` | slide | transform | 2 |

## Component Anatomy

### button — 19 instances

**Slots:** label, icon
**Variants:** primary
**Sizes:** sm

| variant | count | sample label |
|---|---|---|
| default | 11 | icon-close |
| primary | 8 | Get started |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **get** (6)
- **icon** (1)
- **designing** (1)
- **prototyping** (1)
- **collaboration** (1)
- **sign** (1)

### Button Copy Patterns

- "get started for free" (4×)
- "get started" (2×)
- "icon-close" (1×)
- "designing in sketch" (1×)
- "prototyping in sketch" (1×)
- "collaboration in sketch" (1×)
- "sign up" (1×)

### Sample Headings

> Designers, welcome home.
> New in Sketch: Multi-paste, Perceptual and Vibrant gradients, and more
> Design without distractions
> Flexible foundations
> Every point perfect
> Designers, welcome home.
> Design without distractions
> Flexible foundations
> Every point perfect
> Zero to done

## Page Intent

**Type:** `landing` (confidence 0.59)
**Description:** Sketch puts the focus back on you and your work. Made by designers, for designers.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): cta → nav → steps → hero → content → steps → pricing → nav → testimonial → nav → pricing → nav → pricing → testimonial → logo-wall → footer → cta → feature-grid → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | cta | — | 0.75 |
| 1 | nav | — | 0.9 |
| 2 | steps | Designers, welcome home. | 0.75 |
| 3 | hero | Designers, welcome home. | 0.85 |
| 4 | content | — | 0.3 |
| 5 | steps | — | 0.75 |
| 6 | pricing | Design without distractions | 0.4 |
| 7 | nav | Design without distractions | 0.4 |
| 8 | testimonial | Test your ideas faster | 0.8 |
| 9 | nav | Test your ideas faster | 0.4 |
| 10 | pricing | Take your work further | 0.4 |
| 11 | nav | Take your work further | 0.4 |
| 12 | pricing | Made by a different kind of company | 0.4 |
| 13 | testimonial | Discover a better way to design | 0.8 |
| 14 | logo-wall | — | 0.85 |
| 15 | footer | Never miss an update | 0.95 |
| 16 | cta | Never miss an update | 0.75 |
| 17 | feature-grid | Product | 0.8 |
| 18 | nav | Product | 0.9 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.397 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 9 |

## Imagery Style

**Label:** `photography` (confidence 0.259)
**Counts:** total 18, svg 0, icon 1, screenshot-like 0, photo-like 9
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Screenshots

8 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--primary | 0 | 157 × 47 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 227 × 47 | `screenshots/button-primary-1.png` |
| button--primary | 2 | 203 × 47 | `screenshots/button-primary-2.png` |
| button--default | 0 | 235 × 55 | `screenshots/button-default-0.png` |
| button--default | 1 | 1036 × 32 | `screenshots/button-default-1.png` |
| button--default | 2 | 32 × 32 | `screenshots/button-default-2.png` |
| card--default | 0 | 996 × 470 | `screenshots/card-default-0.png` |
| input--default | 0 | 342 × 48 | `screenshots/input-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `InterVariable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
