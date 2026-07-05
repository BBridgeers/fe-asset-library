# Design Language: 60fps - UI/UX animation inspiration for mobile & web apps

> Extracted from `https://60fps.design/` on July 4, 2026
> 5000 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 1894 |
| Secondary | `#0061fe` | rgb(0, 97, 254) | hsl(217, 100%, 50%) | 10 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#eeeeee` | hsl(0, 0%, 93%) | 4496 |
| `#000000` | hsl(0, 0%, 0%) | 2938 |
| `#5c5c5c` | hsl(0, 0%, 36%) | 958 |
| `#ffffff` | hsl(0, 0%, 100%) | 201 |
| `#adadad` | hsl(0, 0%, 68%) | 64 |
| `#9d968e` | hsl(32, 7%, 59%) | 44 |
| `#eaeaea` | hsl(0, 0%, 92%) | 1 |

### Background Colors

Used on large-area elements: `#f5f5f5`, `#fafafa`, `#ffffff`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#5c5c5c`, `#adadad`, `#0061fe`, `#eeeeee`, `#9d968e`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#eeeeee` | background, text, border | 4496 |
| `#000000` | text, border | 2938 |
| `#0000ee` | text, border | 1894 |
| `#5c5c5c` | text, border, background | 958 |
| `#ffffff` | background | 201 |
| `#adadad` | text, border | 64 |
| `#9d968e` | text, border | 44 |
| `#0061fe` | text, border | 10 |
| `#eaeaea` | background | 1 |

## Typography

### Font Families

- **helvetica neue** — used for body (1562 elements)
- **Times New Roman** — used for body (590 elements)
- **Inter** — used for all (220 elements)
- **Arial** — used for body (22 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 20px | 1.25rem | 500 | 28px | normal | h1, br |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 14px | 0.875rem | 500 | 19.6px | normal | p, a, media-play-button, style |
| 13.3333px | 0.8333rem | 400 | normal | normal | input |
| 13px | 0.8125rem | 400 | 18px | normal | media-tooltip, style, slot, div |
| 12px | 0.75rem | 400 | normal | normal | body, script, noscript, div |
| 10px | 0.625rem | 500 | 14px | normal | p, span |
| 4px | 0.25rem | 500 | 5.6px | normal | p, br |

### Heading Scale

```css
h1 { font-size: 20px; font-weight: 500; line-height: 28px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 500; line-height: 19.6px; }
```

### Font Weights in Use

`400` (3922x), `700` (863x), `500` (215x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-3 | 3px | 0.1875rem |
| spacing-30 | 30px | 1.875rem |
| spacing-80 | 80px | 5rem |
| spacing-146 | 146px | 9.125rem |
| spacing-200 | 200px | 12.5rem |
| spacing-328 | 328px | 20.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 138 |
| md | 10px | 24 |
| xl | 20px | 158 |
| full | 48px | 22 |
| full | 9999px | 22 |

## Box Shadows

**xs** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0) 1px 1px 1px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 4px 0px;
```

## CSS Custom Properties

### Other

```css
--one-if-corner-shape-supported: 1;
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
| md | 810px | max-width |
| 1200px | 1200px | max-width |
| 2xl | 1563px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.2s`, `0.25s`, `0.15s`, `0.3s`, `0s`, `9s`, `0.5s`

### Common Transitions

```css
transition: all;
transition: color 0.2s cubic-bezier(0.44, 0, 0.56, 1);
transition: opacity 0.25s;
transition: opacity 0.15s;
transition: visibility 0.15s;
transition: background 0.15s linear;
transition: opacity 0.3s, max-width 0s 9s;
transition: 0.15s ease-out;
transition: clip-path 0.15s ease-out;
transition: opacity 0.5s;
```

### Keyframe Animations

**__framer-blink-input**
```css
@keyframes __framer-blink-input {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**__framer-loading-spin**
```css
@keyframes __framer-loading-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (89 instances)

```css
.button {
  background-color: rgba(92, 92, 92, 0.8);
  color: rgb(238, 238, 238);
  font-size: 14px;
  font-weight: 700;
  padding-top: 10px;
  padding-right: 10px;
  border-radius: 0px;
}
```

### Cards (22 instances)

```css
.card {
  background-color: rgb(238, 238, 238);
  border-radius: 10px;
  box-shadow: rgba(0, 0, 0, 0) 1px 1px 1px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (22 instances)

```css
.input {
  color: rgb(157, 150, 142);
  border-color: rgb(157, 150, 142);
  border-radius: 0px;
  font-size: 13.3333px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (170 instances)

```css
.link {
  color: rgb(0, 0, 238);
  font-size: 12px;
  font-weight: 400;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 10px;
  border: 0px none rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(234, 234, 234);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 10px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
```

## Layout System

**25 grid containers** and **1200 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1088px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 25x |

### Grid Templates

```css
grid-template-columns: 360px 360px 360px;
gap: 4px;
grid-template-columns: 241.328px 241.328px 241.328px;
grid-template-columns: 241.328px 241.328px 241.328px;
grid-template-columns: 117.328px 117.328px 117.328px;
gap: 4px;
grid-template-columns: 117.328px 117.328px 117.328px;
gap: 4px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 589x |
| row/nowrap | 611x |

**Gap values:** `10px`, `16px`, `30px`, `3px`, `4px`, `6px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | No | 0 | No | 8288px |
| tablet (768px) | 12px | No | 0 | No | 8288px |
| desktop (1280px) | 12px | No | 0 | No | 6076px |
| wide (1920px) | 12px | No | 0 | No | 4872px |

### Breakpoint Changes

**768px → 1280px** (tablet → desktop):
- H1 size: `16px` → `20px`
- Page height: `8288px` → `6076px`

**1280px → 1920px** (desktop → wide):
- Page height: `6076px` → `4872px`

## Interaction States

### Button States

**""**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**""**
```css
/* Hover */
background-color: rgba(92, 92, 92, 0.8) → rgba(60, 60, 75, 0.725);
```
```css
/* Focus */
background-color: rgba(92, 92, 92, 0.8) → rgba(50, 50, 70, 0.7);
box-shadow: none → rgba(27, 127, 204, 0.9) 0px 0px 0px 2px inset;
outline: rgb(238, 238, 238) none 3px → rgb(238, 238, 238) none 0px;
```

**""**
```css
/* Hover */
background-color: rgba(92, 92, 92, 0.8) → rgba(60, 60, 75, 0.725);
```
```css
/* Focus */
background-color: rgba(92, 92, 92, 0.8) → rgba(50, 50, 70, 0.7);
box-shadow: none → rgba(27, 127, 204, 0.9) 0px 0px 0px 2px inset;
outline: rgb(238, 238, 238) none 3px → rgb(238, 238, 238) none 0px;
```

### Link Hover

```css
color: rgb(92, 92, 92) → rgba(92, 92, 92, 0.68);
border-color: rgb(92, 92, 92) → rgba(92, 92, 92, 0.68);
outline: rgb(92, 92, 92) none 3px → rgba(92, 92, 92, 0.68) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 82/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 932 !important rules — prefer specificity over overrides
- 93% of CSS is unused — consider purging
- 26461 duplicate CSS declarations

## Z-Index Map

**3 unique z-index values** across 1 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| base | 0,2 | div.f.r.a.m.e.r.-.z.4.6.e.2.h, div.f.r.a.m.e.r.-.z.4.6.e.2.h, div.f.r.a.m.e.r.-.z.4.6.e.2.h |

## SVG Icons

**7 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 4 |
| md | 2 |
| lg | 1 |

**Icon colors:** `rgb(0, 0, 0)`, `currentColor`, `rgb(92, 92, 92)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| DM Mono | cdn | 400 | normal |
| Geist Mono | cdn | 400 | normal |
| Inter | self-hosted | 400, 500, 600, 700, 900 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 142 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (142x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xxl` | `9s` | 9000 |

### Easing Families

- **custom** (9 uses) — `cubic-bezier(0.44, 0, 0.56, 1)`
- **linear** (110 uses) — `linear`
- **ease-in-out** (44 uses) — `ease`
- **spring** (88 uses) — `cubic-bezier(0.175, 0.885, 0.32, 1.275)`

### Spring / Overshoot Easings

- `cubic-bezier(0.175, 0.885, 0.32, 1.275)`

## Component Anatomy

### button — 2 instances

**Slots:** label, icon

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **load** (1)

### Button Copy Patterns

- "load more" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** 60fps is a curated collection of UI/UX animation and interaction design details from the world’s best iOS, and web apps.

## Section Roles

Reading order (top→bottom): footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.233 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 142, svg 0, icon 33, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `vuetify` (confidence 0.9)

Evidence:
- 60 v-* classes

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 20 × 20 | `screenshots/button-default-0.png` |
| button--default | 1 | 100 × 40 | `screenshots/button-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `helvetica neue` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
