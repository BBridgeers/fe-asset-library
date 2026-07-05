# Design Language: Rive — the interactive experience engine

> Extracted from `https://rive.app` on July 4, 2026
> 965 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 750 |
| Secondary | `#ffa41c` | rgb(255, 164, 28) | hsl(36, 100%, 55%) | 4 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 804 |
| `#ffffff` | hsl(0, 0%, 100%) | 145 |
| `#f1f1f1` | hsl(0, 0%, 95%) | 113 |
| `#999999` | hsl(0, 0%, 60%) | 84 |
| `#aaaaaa` | hsl(0, 0%, 67%) | 36 |
| `#121212` | hsl(0, 0%, 7%) | 20 |
| `#262626` | hsl(0, 0%, 15%) | 11 |
| `#1d1d1d` | hsl(0, 0%, 11%) | 5 |
| `#767676` | hsl(0, 0%, 46%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#262626`, `#111111`, `#121212`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#ffffff`, `#ffa41c`, `#f1f1f1`, `#f2f0f0`, `#aaaaaa`, `#999999`

### Gradients

```css
background-image: linear-gradient(90deg in oklch, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 30%, rgb(48, 132, 255) 35%, rgb(25, 242, 255) 45%, rgb(255, 164, 28) 50%, rgb(243, 0, 88) 55%, rgb(255, 72, 60) 60%, rgb(243, 0, 88) 65%, rgb(0, 0, 0) 70%, rgb(0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 804 |
| `#0000ee` | text, border | 750 |
| `#ffffff` | text, border, background | 145 |
| `#f1f1f1` | text, border, background | 113 |
| `#999999` | text, border | 84 |
| `#aaaaaa` | text, border | 36 |
| `#121212` | background | 20 |
| `#262626` | background | 11 |
| `#1d1d1d` | background | 5 |
| `#ffa41c` | text, border | 4 |
| `#767676` | border | 1 |

## Typography

### Font Families

- **Inter** — used for body (92 elements)
- **Tomorrow** — used for all (62 elements)
- **Times New Roman** — used for body (41 elements)
- **Inter Display** — used for body (18 elements)
- **Inter Regular** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 40px | 2.5rem | 500 | 48px | 0.4px | h1 |
| 24px | 1.5rem | 500 | 33.6px | -0.8px | h2 |
| 20px | 1.25rem | 500 | 24px | 0.2px | h2 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, script |
| 14px | 0.875rem | 500 | 14px | 1.4px | h3, p |
| 13px | 0.8125rem | 500 | 22.1px | normal | p |
| 12px | 0.75rem | 400 | normal | normal | body, script, div, style |
| 11px | 0.6875rem | 400 | 17.6px | 0.11px | p |

### Heading Scale

```css
h1 { font-size: 40px; font-weight: 500; line-height: 48px; }
h2 { font-size: 24px; font-weight: 500; line-height: 33.6px; }
h2 { font-size: 20px; font-weight: 500; line-height: 24px; }
h3 { font-size: 14px; font-weight: 500; line-height: 14px; }
h2 { font-size: 12px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (854x), `500` (110x), `600` (1x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-8 | 8px | 0.5rem |
| spacing-24 | 24px | 1.5rem |
| spacing-27 | 27px | 1.6875rem |
| spacing-30 | 30px | 1.875rem |
| spacing-38 | 38px | 2.375rem |
| spacing-50 | 50px | 3.125rem |
| spacing-60 | 60px | 3.75rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 54 |
| md | 8px | 45 |
| xl | 20px | 1 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 1px inset;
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
| 389px | 389px | max-width |
| sm | 639px | max-width |
| sm | 640px | max-width |
| sm | 641px | min-width |
| 948px | 948px | max-width |
| 949px | 949px | max-width |
| 950px | 950px | max-width |

## Transitions & Animations

### Common Transitions

```css
transition: all;
```

### Keyframe Animations

**__framer-loading-spin**
```css
@keyframes __framer-loading-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (4 instances)

```css
.button {
  background-color: rgb(29, 29, 29);
  color: rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 16px;
  border-radius: 8px;
}
```

### Inputs (3 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  border-color: rgb(118, 118, 118);
  border-radius: 8px;
  font-size: 16px;
  padding-top: 15px;
  padding-right: 15px;
}
```

### Links (95 instances)

```css
.link {
  color: rgb(0, 0, 238);
  font-size: 12px;
  font-weight: 400;
}
```

### Navigation (1 instances)

```css
.navigatio {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: relative;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(0, 0, 0);
  padding-top: 60px;
  padding-bottom: 60px;
  font-size: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(29, 29, 29);
  color: rgb(0, 0, 0);
  padding: 0px 16px 0px 16px;
  border-radius: 8px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
```

### Input — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 1px 2px 1px 2px;
  border-radius: 0px;
  border: 2px inset rgb(118, 118, 118);
  font-size: 12px;
  font-weight: 400;
```

## Layout System

**3 grid containers** and **343 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1000px | 0px |
| 100% | 0px |
| 405px | 0px |
| 730px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 5-column | 1x |
| 3-column | 1x |
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 313.328px 313.328px 313.344px;
gap: 30px;
grid-template-columns: 70px 70px 70px 70px 70px;
gap: 30px;
grid-template-columns: 511px 89px;
gap: 15px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 231x |
| row/nowrap | 92x |
| row/wrap | 2x |
| column/wrap | 18x |

**Gap values:** `10px`, `12px`, `15px`, `1px`, `20px`, `24px`, `27px`, `30px`, `39px`, `40px`, `5px`, `60px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | Yes | 4 | No | 8064px |
| tablet (768px) | 12px | Yes | 4 | No | 6390px |
| desktop (1280px) | 12px | Yes | 5 | No | 5051px |
| wide (1920px) | 12px | Yes | 5 | No | 5891px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `21px` → `35px`
- Page height: `8064px` → `6390px`

**768px → 1280px** (tablet → desktop):
- H1 size: `35px` → `40px`
- Max grid columns: `4` → `5`
- Page height: `6390px` → `5051px`

**1280px → 1920px** (desktop → wide):
- Page height: `5051px` → `5891px`

## Interaction States

### Button States

**"learn more"**
```css
/* Hover */
background-color: rgb(29, 29, 29) → rgb(33, 33, 33);
```
```css
/* Focus */
background-color: rgb(29, 29, 29) → rgb(34, 34, 34);
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"Features"**
```css
/* Hover */
background-color: rgb(29, 29, 29) → rgb(33, 33, 33);
```
```css
/* Focus */
background-color: rgb(29, 29, 29) → rgb(34, 34, 34);
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"learn more"**
```css
/* Hover */
background-color: rgb(29, 29, 29) → rgb(33, 33, 33);
```
```css
/* Focus */
background-color: rgb(29, 29, 29) → rgb(34, 34, 34);
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

### Link Hover

```css
color: rgb(0, 0, 238) → ;
background-color: rgba(0, 0, 0, 0) → ;
border-color: rgb(0, 0, 238) → ;
box-shadow: none → ;
transform: none → ;
opacity: 1 → ;
outline: rgb(0, 0, 238) none 3px → ;
text-decoration: none → ;
scale: none → ;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 81/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 5 font families — consider limiting to 2 (heading + body)
- 14 !important rules — prefer specificity over overrides
- 79% of CSS is unused — consider purging
- 3725 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 90deg in oklch | 10 | complex |

```css
background: linear-gradient(90deg in oklch, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 30%, rgb(48, 132, 255) 35%, rgb(25, 242, 255) 45%, rgb(255, 164, 28) 50%, rgb(243, 0, 88) 55%, rgb(255, 72, 60) 60%, rgb(243, 0, 88) 65%, rgb(0, 0, 0) 70%, rgb(0, 0, 0) 100%);
```

## Z-Index Map

**8 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483647,2147483647 | iframe.s.t.a.t.u.s._.h.i.d.d.e.n |
| sticky | 10,10 | div.f.r.a.m.e.r.-.1.d.p.y.k.8.8.-.c.o.n.t.a.i.n.e.r, div.f.r.a.m.e.r.-.f.e.z.l.4.7 |
| base | -1,9 | div.f.r.a.m.e.r.-.1.y.b.m.n.i.3, div.f.r.a.m.e.r.-.l.6.0.g.i.s, div |

**Issues:**
- [object Object]

## SVG Icons

**8 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 3 |
| md | 2 |
| xl | 2 |

**Icon colors:** `rgb(0, 0, 0)`, `rgb(255, 255, 255)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Be Vietnam Pro | cdn | 700 | normal |
| Roboto | cdn | 400 | normal |
| Roboto Flex | cdn | 400 | normal |
| Tomorrow | cdn | 300, 400, 500, 600, 700 | italic, normal |
| Fragment Mono | cdn | 400 | normal |
| JetBrains Mono | self-hosted | 400, 500, 600, 700 | normal |
| Zodiak Extrabold | self-hosted | 400, normal | normal |
| Inter | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |
| Inter Display | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |
| Inter Variable | self-hosted | 400 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 46 | objectFit: contain, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (31x), 3.4:1 (2x), 4.05:1 (2x), 2.95:1 (2x), 0.38:1 (1x), 2.76:1 (1x), 2.9:1 (1x), 4.6:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

## Component Anatomy

### button — 4 instances

**Slots:** label, icon

### input — 2 instances


## Brand Voice

**Tone:** technical · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **learn** (2)
- **features** (1)
- **docs** (1)

### Button Copy Patterns

- "learn more" (2×)
- "features" (1×)
- "docs" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Behind Spotify Wrapped, Duolingo, and products reaching 2 billion users. Design, animate, and code in one place. Ship everywhere.

## Section Roles

Reading order (top→bottom): nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.172 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 20px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 46, svg 0, icon 18, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| pricing | https://rive.app/pricing | ok |

## Component Screenshots

4 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 147 × 40 | `screenshots/button-default-0.png` |
| button--default | 1 | 129 × 40 | `screenshots/button-default-1.png` |
| button--default | 2 | 147 × 40 | `screenshots/button-default-2.png` |
| input--default | 0 | 511 × 52 | `screenshots/input-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
