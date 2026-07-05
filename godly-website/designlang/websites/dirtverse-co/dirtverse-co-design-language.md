# Design Language: Dirt | Global Creative Studio for Real World Brands

> Extracted from `https://dirtverse.co/` on July 4, 2026
> 486 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ebff00` | rgb(235, 255, 0) | hsl(65, 100%, 50%) | 1 |
| Secondary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 242 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 695 |
| `#ffffff` | hsl(0, 0%, 100%) | 29 |
| `#f2f2ef` | hsl(60, 10%, 94%) | 17 |
| `#352e22` | hsl(38, 22%, 17%) | 10 |
| `#808080` | hsl(0, 0%, 50%) | 6 |

### Background Colors

Used on large-area elements: `#ffffff`, `#f7f7f7`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#808080`, `#f2f2ef`, `#ffffff`, `#352e22`

### Gradients

```css
background-image: linear-gradient(rgba(255, 255, 255, 0) 70%, rgba(0, 0, 0, 0.39) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 695 |
| `#0000ee` | text, border | 242 |
| `#ffffff` | background, text, border | 29 |
| `#f2f2ef` | background, text, border | 17 |
| `#352e22` | text, border | 10 |
| `#808080` | text, border | 6 |
| `#ebff00` | background | 1 |

## Typography

### Font Families

- **Times New Roman** — used for body (34 elements)
- **Inter Tight** — used for body (24 elements)
- **font Regular** — used for all (16 elements)
- **Chivo Mono** — used for body (16 elements)
- **Inter tight Medium** — used for body (4 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 55px | 3.4375rem | 400 | 55px | normal | h1 |
| 40px | 2.5rem | 400 | 40px | normal | p |
| 29px | 1.8125rem | 400 | 26.1px | normal | p |
| 22px | 1.375rem | 400 | 24px | normal | p, br |
| 20px | 1.25rem | 400 | 20px | normal | p |
| 18px | 1.125rem | 400 | 19.8px | normal | h1 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 15px | 0.9375rem | 400 | 15px | normal | p, div |
| 14px | 0.875rem | 500 | 19.6px | normal | input, textarea |
| 13px | 0.8125rem | 400 | 13px | normal | p |
| 12px | 0.75rem | 400 | normal | normal | body, script, div, style |
| 10px | 0.625rem | 400 | 10px | normal | p |

### Heading Scale

```css
h1 { font-size: 55px; font-weight: 400; line-height: 55px; }
h1 { font-size: 18px; font-weight: 400; line-height: 19.8px; }
```

### Body Text

```css
body { font-size: 13px; font-weight: 400; line-height: 13px; }
```

### Font Weights in Use

`400` (479x), `500` (6x), `600` (1x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-15 | 15px | 0.9375rem |
| spacing-18 | 18px | 1.125rem |
| spacing-24 | 24px | 1.5rem |
| spacing-30 | 30px | 1.875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-100 | 100px | 6.25rem |
| spacing-120 | 120px | 7.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 5 |
| md | 8px | 30 |
| full | 999px | 10 |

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
| md | 809px | max-width |
| md | 810px | max-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | max-width |

## Transitions & Animations

### Common Transitions

```css
transition: all;
```

### Keyframe Animations

**__c3db**
```css
@keyframes __c3db {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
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

### Inputs (4 instances)

```css
.input {
  background-color: rgb(247, 247, 247);
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 8px;
  font-size: 14px;
  padding-top: 11px;
  padding-right: 0px;
}
```

### Links (23 instances)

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
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 100px;
  padding-bottom: 15px;
  font-size: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Input — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(247, 247, 247);
  color: rgb(0, 0, 0);
  padding: 11px 0px 12px 12px;
  border-radius: 8px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(247, 247, 247);
  color: rgb(0, 0, 0);
  padding: 11px 0px 12px 12px;
  border-radius: 8px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

## Layout System

**2 grid containers** and **208 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 2x |

### Grid Templates

```css
grid-template-columns: 617.5px;
gap: 12px;
grid-template-columns: 617.5px;
gap: 12px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 125x |
| row/nowrap | 80x |
| row/wrap | 3x |

**Gap values:** `100px`, `10px`, `120px`, `12px`, `15px`, `18px`, `20px`, `2px`, `30px`, `32px`, `3px`, `40px`, `5px`, `6px`, `7.5px`, `9px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | Yes | 1 | No | 7514px |
| tablet (768px) | 12px | Yes | 1 | No | 10498px |
| desktop (1280px) | 12px | Yes | 1 | No | 5087px |
| wide (1920px) | 12px | Yes | 1 | No | 6163px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `7514px` → `10498px`

**768px → 1280px** (tablet → desktop):
- H1 size: `35px` → `55px`
- Page height: `10498px` → `5087px`

**1280px → 1920px** (desktop → wide):
- Page height: `5087px` → `6163px`

## Interaction States

### Link Hover

```css
background-color: rgb(242, 242, 239) → rgb(239, 248, 174);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 84/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 5 font families — consider limiting to 2 (heading + body)
- 15 !important rules — prefer specificity over overrides
- 83% of CSS is unused — consider purging
- 3657 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |

```css
background: linear-gradient(rgba(255, 255, 255, 0) 70%, rgba(0, 0, 0, 0.39) 100%);
```

## Z-Index Map

**9 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483647,2147483647 | iframe.s.t.a.t.u.s._.h.i.d.d.e.n |
| sticky | 10,10 | div.f.r.a.m.e.r.-.9.x.x.p.x.c.-.c.o.n.t.a.i.n.e.r. .h.i.d.d.e.n.-.h.8.y.y.8.w. .h.i.d.d.e.n.-.1.k.3.9.h.9.d |
| base | 0,9 | section.f.r.a.m.e.r.-.1.m.s.o.i.6.p, div.f.r.a.m.e.r.-.3.n.z.8.j.q, div.f.r.a.m.e.r.-.1.8.v.y.9.3.p.-.c.o.n.t.a.i.n.e.r |

**Issues:**
- [object Object]

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter Tight | cdn | 400, 500, 600, 700 | italic, normal |
| Chivo Mono | cdn | 400, 700 | italic, normal |
| Fragment Mono | cdn | 400 | normal |
| font Regular | self-hosted | 400 | normal |
| Inter | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |
| Inter Variable | self-hosted | 400 | normal, italic |
| Inter Display | self-hosted | 100, 200, 300, 400, 500, 600, 700, 800, 900 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 20 | objectFit: fill, borderRadius: 999px, shape: circular |

**Aspect ratios:** 3:4 (9x), 1:1 (6x), 9:16 (3x), 2:3 (2x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `__c3db` | slide-y | transform | 10 |

## Component Anatomy

### input — 3 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (verbose)

### Sample Headings

> Dirt is a global creative studio building for the deeply invested, the sick start-ups and the cool giants.
> Campaign Brief sits down with Dirt
> Dirt unveils Bace for Move With Nicole
> Female-led studio Dirt launches after a year in stealth
> Dirt is a global creative studio building for the deeply invested, the sick start-ups and the cool giants.
> Campaign Brief sits down with Dirt
> Dirt unveils Bace for Move With Nicole
> Female-led studio Dirt launches after a year in stealth

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Welcome to the Dirtverse. A global creative studio and tangible benchmark for the ambitious. From sick start-ups to cool giants, we build what can’t be ignored.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): nav → testimonial → content → content → content → content → content → testimonial → nav → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | testimonial | Dirt is a global creative studio building for the deeply invested, the sick star | 0.8 |
| 2 | content | — | 0.3 |
| 3 | content | — | 0.3 |
| 4 | content | Dirt is a global creative studio building for the deeply invested, the sick star | 0.3 |
| 5 | content | — | 0.3 |
| 6 | content | — | 0.3 |
| 7 | testimonial | Campaign Brief sits down with Dirt | 0.8 |
| 8 | nav | — | 0.4 |
| 9 | content | — | 0.3 |
| 10 | footer | — | 0.95 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.339 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.1)
**Counts:** total 20, svg 0, icon 0, screenshot-like 0, photo-like 4
**Dominant aspect:** square-ish
**Radius profile on images:** rounded

## Component Library

**Detected:** `vuetify` (confidence 0.6)

Evidence:
- 15 v-* classes

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| input--default | 0 | 618 × 43 | `screenshots/input-default-0.png` |
| input--default | 1 | 618 × 43 | `screenshots/input-default-1.png` |
| input--default | 2 | 618 × 136 | `screenshots/input-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times New Roman` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
