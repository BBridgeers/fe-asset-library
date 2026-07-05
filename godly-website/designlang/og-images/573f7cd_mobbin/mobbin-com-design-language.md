# Design Language: Mobbin — UI & UX design inspiration for mobile & web apps

> Extracted from `https://mobbin.com/` on July 4, 2026
> 1198 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 4 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2028 |
| `#141414` | hsl(0, 0%, 8%) | 251 |
| `#ffffff` | hsl(0, 0%, 100%) | 84 |
| `#717171` | hsl(0, 0%, 44%) | 43 |
| `#adadad` | hsl(0, 0%, 68%) | 23 |
| `#404040` | hsl(0, 0%, 25%) | 9 |
| `#ededed` | hsl(0, 0%, 93%) | 2 |

### Background Colors

Used on large-area elements: `#ffffff`, `#404040`, `#141414`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#141414`, `#717171`, `#ffffff`, `#adadad`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 2028 |
| `#141414` | background, text, border | 251 |
| `#ffffff` | background, text, border | 84 |
| `#717171` | background, text, border | 43 |
| `#adadad` | background, text, border | 23 |
| `#404040` | border, background | 9 |
| `#0000ee` | text, border | 4 |
| `#ededed` | background | 2 |

## Typography

### Font Families

- **M Saans Variable Light** — used for all (94 elements)
- **M Saans 652** — used for all (42 elements)
- **Times New Roman** — used for body (35 elements)
- **M Saans 600** — used for all (26 elements)
- **M Saans 456** — used for body (21 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 80px | 5rem | 652 | 80px | -0.6px | h1, span |
| 56px | 3.5rem | 652 | 56px | -0.6px | h1, span, br, h2 |
| 32px | 2rem | 652 | 36px | normal | p |
| 24px | 1.5rem | 652 | 30px | normal | h3 |
| 20px | 1.25rem | 300 | 26px | normal | h4, br |
| 16px | 1rem | 400 | normal | normal | html, head, meta, script |
| 14px | 0.875rem | 300 | 20px | 0.2px | p, span, a |
| 12px | 0.75rem | 400 | normal | normal | body, script, div, style |

### Heading Scale

```css
h1 { font-size: 80px; font-weight: 652; line-height: 80px; }
h1 { font-size: 56px; font-weight: 652; line-height: 56px; }
h3 { font-size: 24px; font-weight: 652; line-height: 30px; }
h4 { font-size: 20px; font-weight: 300; line-height: 26px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (1015x), `300` (94x), `652` (42x), `600` (26x), `456` (21x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-48 | 48px | 3rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-120 | 120px | 7.5rem |
| spacing-160 | 160px | 10rem |
| spacing-180 | 180px | 11.25rem |
| spacing-200 | 200px | 12.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| lg | 16px | 6 |
| xl | 20px | 2 |
| xl | 24px | 116 |
| full | 30px | 1 |
| full | 99px | 2 |
| full | 999px | 5 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 2px;
```

**xs** — blur: 2px
```css
box-shadow: rgba(0, 0, 0, 0.04) 0px 1px 2px 0px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(0, 0, 0, 0.04) 0px 8px 40px 0px;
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
| md | 720px | min-width |
| md | 809px | max-width |
| md | 810px | min-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | max-width |

## Transitions & Animations

**Durations:** `0.2s`

### Common Transitions

```css
transition: all;
transition: color 0.2s, background 0.2s;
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

### Cards (1 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 99px;
  box-shadow: rgba(0, 0, 0, 0.04) 0px 1px 2px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (25 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 300;
}
```

### Navigation (1 instances)

```css
.navigatio {
  background-color: rgba(237, 237, 237, 0.64);
  color: rgb(0, 0, 0);
  padding-top: 18px;
  padding-bottom: 18px;
  padding-left: 24px;
  padding-right: 24px;
  position: relative;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(20, 20, 20);
  color: rgb(0, 0, 0);
  padding-top: 72px;
  padding-bottom: 28px;
  font-size: 12px;
}
```

## Layout System

**1 grid containers** and **458 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 960px | 0px |
| 1440px | 0px |
| 100% | 0px |
| 1280px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 4-column | 1x |

### Grid Templates

```css
grid-template-columns: 286px 286px 286px 286px;
gap: 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 275x |
| row/nowrap | 183x |

**Gap values:** `10px`, `12px`, `160px`, `16px`, `20px`, `24px`, `24px normal`, `32px`, `40px`, `48px`, `4px`, `64px`, `6px`, `80px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | Yes | 1 | No | 10070px |
| tablet (768px) | 12px | Yes | 1 | No | 11318px |
| desktop (1280px) | 12px | Yes | 4 | No | 10164px |
| wide (1920px) | 12px | Yes | 4 | No | 11470px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `10070px` → `11318px`

**768px → 1280px** (tablet → desktop):
- H1 size: `44px` → `80px`
- Max grid columns: `1` → `4`
- Page height: `11318px` → `10164px`

**1280px → 1920px** (desktop → wide):
- Page height: `10164px` → `11470px`

## Interaction States

### Link Hover

```css
background-color: rgb(20, 20, 20) → rgb(30, 30, 30);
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
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 5 font families — consider limiting to 2 (heading + body)
- 88 !important rules — prefer specificity over overrides
- 1961 duplicate CSS declarations

## Z-Index Map

**8 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,2147483647 | div, iframe.s.t.a.t.u.s._.h.i.d.d.e.n |
| base | -2,9 | div, div, div |

**Issues:**
- [object Object]

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist Mono | cdn | 400 | normal |
| M Saans 600 | self-hosted | 600 | normal |
| M Saans Variable Light | self-hosted | 300 | normal |
| M Saans 456 | self-hosted | 456 | normal |
| M Saans 652 | self-hosted | 652 | normal |
| M Saans Medium Italic | self-hosted | 570 | italic |
| M Saans Heavy | self-hosted | 900 | normal |
| M Saans Heavy Italic | self-hosted | 900 | italic |
| M Saans Regular | self-hosted | 380 | normal |
| Inter | self-hosted | 400, 600, 700, 900 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 39 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 30 | objectFit: cover, borderRadius: 24px, shape: pill |
| avatar | 22 | objectFit: cover, borderRadius: 1000px, shape: circular |

**Aspect ratios:** 1:1 (61x), 9:16 (30x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Save hours of UI & UX research with our library of 400,000+ fully searchable mobile & web app screenshots.

Alternates: legal (0.4), auth (0.35)

## Section Roles

Reading order (top→bottom): nav → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.125 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 91, svg 0, icon 10, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** rounded

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| nav | 0 | 584 × 60 | `screenshots/nav-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `M Saans Variable Light` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
