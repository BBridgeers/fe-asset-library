# Design Language: central icon system

> Extracted from `https://iconists.co/central` on July 4, 2026
> 2333 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#82ff8f` | rgb(130, 255, 143) | hsl(126, 100%, 75%) | 2 |
| Secondary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 372 |
| Accent | `#ff7a7a` | rgb(255, 122, 122) | hsl(0, 100%, 74%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 4107 |
| `#ffffff` | hsl(0, 0%, 100%) | 185 |
| `#bfbfbf` | hsl(0, 0%, 75%) | 46 |
| `#999999` | hsl(0, 0%, 60%) | 32 |
| `#8c8c8c` | hsl(0, 0%, 55%) | 12 |
| `#444444` | hsl(0, 0%, 27%) | 5 |
| `#f0f0f0` | hsl(0, 0%, 94%) | 3 |
| `#121212` | hsl(0, 0%, 7%) | 3 |
| `#575757` | hsl(0, 0%, 34%) | 3 |
| `#1c1c1c` | hsl(0, 0%, 11%) | 1 |
| `#d1d1d1` | hsl(0, 0%, 82%) | 1 |
| `#6b6b6b` | hsl(0, 0%, 42%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#ffffff`, `#ff7a7a`, `#121212`, `#1c1c1c`, `#d1d1d1`, `#3d3d3d`, `#6b6b6b`, `#2e2e2e`, `#171717`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#ffffff`, `#bfbfbf`, `#8c8c8c`, `#999999`, `#444444`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 4107 |
| `#0000ee` | text, border | 372 |
| `#ffffff` | text, border, background | 185 |
| `#bfbfbf` | text, border | 46 |
| `#999999` | text, border | 32 |
| `#8c8c8c` | text, border | 12 |
| `#444444` | background, text, border | 5 |
| `#f0f0f0` | background | 3 |
| `#121212` | background | 3 |
| `#575757` | background | 3 |
| `#82ff8f` | background | 2 |
| `#ff7a7a` | background | 1 |
| `#1c1c1c` | background | 1 |
| `#d1d1d1` | background | 1 |
| `#6b6b6b` | background | 1 |
| `#2e2e2e` | background | 1 |

## Typography

### Font Families

- **Inter** — used for all (121 elements)
- **Times New Roman** — used for body (34 elements)
- **Inter-Medium** — used for body (3 elements)
- **Inter-Black** — used for headings (1 elements)
- **Inter-SemiBold** — used for body (1 elements)
- **Inter Medium** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 72px | 4.5rem | 900 | 86.4px | normal | h1 |
| 56px | 3.5rem | 900 | 67.2px | normal | h1 |
| 24px | 1.5rem | 900 | 33.6px | -0.5px | h2, p |
| 20px | 1.25rem | 400 | 32px | normal | p, a, strong |
| 18px | 1.125rem | 400 | 28.8px | normal | p |
| 17px | 1.0625rem | 400 | 20.4px | normal | p |
| 16px | 1rem | 400 | normal | normal | html, head, script, meta |
| 15.1px | 0.9437rem | 700 | 22.65px | normal | p |
| 14px | 0.875rem | 600 | 22.4px | normal | p, a, span, input |
| 12px | 0.75rem | 400 | normal | normal | body, noscript, script, div |
| 11px | 0.6875rem | 300 | 6.82px | normal | p |
| 10px | 0.625rem | 600 | 12px | normal | p |

### Heading Scale

```css
h1 { font-size: 72px; font-weight: 900; line-height: 86.4px; }
h1 { font-size: 56px; font-weight: 900; line-height: 67.2px; }
h2 { font-size: 24px; font-weight: 900; line-height: 33.6px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (2255x), `500` (29x), `800` (14x), `700` (13x), `600` (12x), `900` (6x), `300` (4x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-23 | 23px | 1.4375rem |
| spacing-28 | 28px | 1.75rem |
| spacing-40 | 40px | 2.5rem |
| spacing-56 | 56px | 3.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-72 | 72px | 4.5rem |
| spacing-80 | 80px | 5rem |
| spacing-92 | 92px | 5.75rem |
| spacing-100 | 100px | 6.25rem |
| spacing-120 | 120px | 7.5rem |
| spacing-140 | 140px | 8.75rem |
| spacing-200 | 200px | 12.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 2 |
| sm | 4px | 1 |
| md | 7px | 1 |
| md | 10px | 10 |
| lg | 14px | 1 |
| xl | 20px | 3 |
| full | 32px | 1 |
| full | 55px | 2 |
| full | 64px | 2 |
| full | 77px | 6 |
| full | 99px | 4 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset;
```

**sm (inset)** — blur: 3.5px
```css
box-shadow: rgb(1, 68, 6) 0px -1px 3.5px 0px inset, rgb(13, 252, 33) 0px -1px 0.75px 0px inset, rgb(154, 255, 172) 0px 1px 1.5px 0px inset, rgb(38, 255, 0) 0px 0px 9px 0px;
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
| md | 809px | max-width |
| md | 810px | min-width |
| 1199px | 1199px | max-width |
| xl | 1280px | max-width |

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

### Buttons (1 instances)

```css
.button {
  background-color: rgba(0, 153, 255, 0);
  color: rgba(255, 255, 255, 0);
  font-size: 16px;
  font-weight: 500;
  padding-top: 15px;
  padding-right: 15px;
  border-radius: 8px;
}
```

### Cards (2 instances)

```css
.card {
  background-color: rgb(130, 255, 143);
  border-radius: 100%;
  box-shadow: rgb(1, 68, 6) 0px -1px 3.5px 0px inset, rgb(13, 252, 33) 0px -1px 0.75px 0px inset, rgb(154, 255, 172) 0px 1px 1.5px 0px inset, rgb(38, 255, 0) 0px 0px 9px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: rgb(238, 238, 238);
  color: rgb(68, 68, 68);
  border-color: rgb(68, 68, 68);
  border-radius: 8px;
  font-size: 14px;
  padding-top: 10px;
  padding-right: 10px;
}
```

### Links (47 instances)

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
  background-color: rgb(0, 0, 0);
  color: rgb(0, 0, 0);
  padding-top: 12px;
  padding-bottom: 12px;
  padding-left: 0px;
  padding-right: 0px;
  position: fixed;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(0, 0, 0);
  padding-top: 60px;
  padding-bottom: 30px;
  font-size: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 153, 255, 0);
  color: rgba(255, 255, 255, 0);
  padding: 15px 15px 15px 15px;
  border-radius: 8px;
  border: 0px none rgba(255, 255, 255, 0);
  font-size: 16px;
  font-weight: 500;
```

## Layout System

**0 grid containers** and **344 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 920px | 0px |
| 100% | 0px |
| 70% | 0px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 217x |
| row/wrap | 3x |
| row/nowrap | 124x |

**Gap values:** `10.4571px`, `10.5866px`, `10px`, `120px`, `12px`, `14px`, `15px`, `16px`, `17.6444px`, `1px`, `200px`, `20px`, `23px`, `24px`, `28px`, `2px`, `3.48571px`, `3.52888px`, `30px`, `32px`, `40px`, `41px`, `42px`, `4px`, `60px`, `62px`, `64px`, `6px`, `72px`, `8.27629px`, `8px`, `92px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | Yes | 0 | No | 16093px |
| tablet (768px) | 12px | Yes | 0 | No | 16823px |
| desktop (1280px) | 12px | Yes | 0 | No | 13427px |
| wide (1920px) | 12px | Yes | 0 | No | 13707px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `16093px` → `16823px`

**768px → 1280px** (tablet → desktop):
- H1 size: `40px` → `56px`
- Page height: `16823px` → `13427px`

**1280px → 1920px** (desktop → wide):
- Page height: `13427px` → `13707px`

## Interaction States

### Link Hover

```css
background-color: rgb(0, 0, 0) → rgb(6, 6, 6);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 80/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 65/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Strong accessibility compliance

**Issues:**
- 6 font families — consider limiting to 2 (heading + body)
- 13 !important rules — prefer specificity over overrides
- 65% of CSS is unused — consider purging
- 6645 duplicate CSS declarations

## Z-Index Map

**7 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483647,2147483647 | iframe.s.t.a.t.u.s._.h.i.d.d.e.n |
| dropdown | 100,100 | div |
| sticky | 10,10 | div |
| base | 0,3 | div.f.r.a.m.e.r.-.l.8.9.c.d.m, div, nav.f.r.a.m.e.r.-.1.q.7.5.s.l.1 |

**Issues:**
- [object Object]

## SVG Icons

**253 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| sm | 6 |
| md | 224 |
| lg | 10 |
| xl | 11 |

**Icon colors:** `rgb(0, 0, 0)`, `currentColor`, `rgb(255, 255, 255)`, `rgb(255,255,255)`, `white`, `#AAAAAA`, `black`, `#323232`, `#000`, `#fff`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Castoro | cdn | 400 | normal |
| Geist Mono | cdn | 400 | normal |
| Inter | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |
| Inter Variable | self-hosted | 400 | normal, italic |
| Inter Display | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 23 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 6 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 2 | objectFit: cover, borderRadius: 16px, shape: rounded |
| gallery | 1 | objectFit: contain, borderRadius: 0px, shape: square |

**Aspect ratios:** 9:16 (18x), 3:4 (8x), 1:1 (2x), 16:9 (2x), 0.4:1 (1x), 3:2 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** all-lowercase (tight)

### Sample Headings

> the icons.
> the grid.
> the system.

## Page Intent

**Type:** `blog-post` (confidence 0.23)
**Description:** The central icon system was designed to be as universally applicable as possible and utilizes Figma variants and properties to offer a completely customizable icon set. 

Made by iconists

Alternates: landing (0.3)

## Section Roles

Reading order (top→bottom): hero → pricing → content → pricing → content → content → pricing → content → content → pricing → faq → nav → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | hero | — | 0.85 |
| 2 | pricing | the icons. | 0.4 |
| 3 | content | — | 0.3 |
| 4 | pricing | the grid. | 0.4 |
| 5 | content | the system. | 0.3 |
| 6 | content | — | 0.3 |
| 7 | pricing | — | 0.4 |
| 8 | content | — | 0.3 |
| 9 | content | — | 0.3 |
| 10 | pricing | — | 0.4 |
| 11 | faq | — | 0.85 |
| 12 | content | — | 0.3 |
| 13 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.126 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 99px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.01)
**Counts:** total 32, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** tall
**Radius profile on images:** square

## Component Library

**Detected:** `vuetify` (confidence 0.58)

Evidence:
- 14 v-* classes

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 32 × 33 | `screenshots/button-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
