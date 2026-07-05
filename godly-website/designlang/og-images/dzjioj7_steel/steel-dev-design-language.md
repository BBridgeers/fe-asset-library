# Design Language: Steel | Open-source Headless Browser API

> Extracted from `https://steel.dev/` on July 5, 2026
> 1740 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f5d90a` | rgb(245, 217, 10) | hsl(53, 92%, 50%) | 15 |
| Secondary | `#0091ff` | rgb(0, 145, 255) | hsl(206, 100%, 50%) | 5 |
| Accent | `#fbe32d` | rgb(251, 227, 45) | hsl(53, 96%, 58%) | 3 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2631 |
| `#eeeeec` | hsl(60, 6%, 93%) | 273 |
| `#b5b3ad` | hsl(45, 5%, 69%) | 108 |
| `#a0a0a0` | hsl(0, 0%, 63%) | 108 |
| `#505050` | hsl(0, 0%, 31%) | 96 |
| `#0f0f0f` | hsl(0, 0%, 6%) | 61 |
| `#282828` | hsl(0, 0%, 16%) | 37 |
| `#7c7b74` | hsl(53, 3%, 47%) | 34 |
| `#191918` | hsl(60, 2%, 10%) | 31 |
| `#3a3a3a` | hsl(0, 0%, 23%) | 21 |
| `#ffffff` | hsl(0, 0%, 100%) | 18 |
| `#6f6d66` | hsl(47, 4%, 42%) | 10 |

### Background Colors

Used on large-area elements: `#0f0f0f`, `#111110`, `#191918`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#f5d90a`, `#6f6d66`, `#b5b3ad`, `#eeeeec`, `#7c7b74`, `#0f0f0f`, `#ededed`, `#a0a0a0`

### Gradients

```css
background-image: linear-gradient(180deg, rgba(15, 15, 15, 0.8) 0%, rgba(15, 15, 15, 0) 50%, rgba(15, 15, 15, 0.8) 100%);
```

```css
background-image: linear-gradient(-90deg, rgba(17, 17, 16, 0) 64.9553%, rgba(17, 17, 16, 0.8) 100%);
```

```css
background-image: linear-gradient(-90deg, rgba(15, 15, 15, 0.8) 0%, rgba(15, 15, 15, 0) 50%, rgba(15, 15, 15, 0.8) 100%);
```

```css
background-image: linear-gradient(180deg, rgba(17, 17, 16, 0) 0%, rgba(17, 17, 16, 0.8) 100%);
```

```css
background-image: linear-gradient(rgba(15, 15, 15, 0.8) 0%, rgba(15, 15, 15, 0) 50%, rgba(15, 15, 15, 0.8) 100%);
```

```css
background-image: linear-gradient(rgba(17, 17, 16, 0) 0%, rgba(17, 17, 16, 0.8) 86%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 2631 |
| `#eeeeec` | text, border, background | 273 |
| `#0000ee` | text, border | 138 |
| `#b5b3ad` | text, border | 108 |
| `#a0a0a0` | text, border, background | 108 |
| `#505050` | text, border | 96 |
| `#0f0f0f` | background, text, border | 61 |
| `#282828` | background, border | 37 |
| `#7c7b74` | text, border | 34 |
| `#191918` | background | 31 |
| `#52a9ff` | text, border | 26 |
| `#3a3a3a` | background | 21 |
| `#ffffff` | text, border | 18 |
| `#68ddfd` | background, text, border | 17 |
| `#f5d90a` | text, border, background | 15 |
| `#f0c000` | text, border, background | 15 |
| `#30a46c` | background, text, border | 13 |
| `#dba16e` | background, text, border | 13 |
| `#9e8cfc` | background, text, border | 12 |
| `#4cc38a` | text, border, background | 11 |
| `#6f6d66` | text, border | 10 |
| `#f76808` | background, text, border | 10 |
| `#d6409f` | background, text, border | 10 |
| `#e5484d` | background, text, border | 10 |
| `#f65cb6` | text, border | 8 |
| `#fffad1` | text, border | 8 |
| `#2ec8ee` | text, border | 6 |
| `#0091ff` | text, border, background | 5 |
| `#ff8b3e` | text, border | 4 |
| `#fbe32d` | text, border, background | 3 |

## Typography

### Font Families

- **Geist Mono** — used for body (156 elements)
- **Geist Regular** — used for body (105 elements)
- **Geist** — used for all (90 elements)
- **Times New Roman** — used for body (44 elements)
- **Geist Medium** — used for all (5 elements)
- **Kode Mono** — used for body (4 elements)
- **Arial** — used for body (3 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 56px | 3.5rem | 500 | 60px | -1.2px | h1, br |
| 40px | 2.5rem | 400 | 47px | -1.2px | p |
| 32px | 2rem | 500 | 40px | -1px | h2 |
| 24px | 1.5rem | 500 | 24px | -0.7px | h3 |
| 22px | 1.375rem | 500 | 22px | -1px | h4 |
| 18px | 1.125rem | 400 | 24px | -0.54px | p |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 14px | 0.875rem | 400 | 20px | normal | p, div, span, a |
| 12px | 0.75rem | 400 | normal | normal | body, script, noscript, div |

### Heading Scale

```css
h1 { font-size: 56px; font-weight: 500; line-height: 60px; }
h2 { font-size: 32px; font-weight: 500; line-height: 40px; }
h3 { font-size: 24px; font-weight: 500; line-height: 24px; }
h4 { font-size: 22px; font-weight: 500; line-height: 22px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (1644x), `500` (96x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-3 | 3px | 0.1875rem |
| spacing-16 | 16px | 1rem |
| spacing-24 | 24px | 1.5rem |
| spacing-32 | 32px | 2rem |
| spacing-48 | 48px | 3rem |
| spacing-64 | 64px | 4rem |
| spacing-128 | 128px | 8rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 5 |
| sm | 4px | 2 |
| lg | 12px | 1 |
| lg | 16px | 3 |
| full | 100px | 35 |
| full | 1000px | 19 |
| full | 5556px | 3 |
| full | 10000px | 21 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(76, 196, 138, 0.12) 0px 0px 0px 0px, rgb(76, 196, 138) 0px 0px 0px 0px;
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
| 1px | 1px | min-width |
| md | 768px | max-width |
| md | 809px | max-width |
| md | 810px | min-width |
| lg | 1024px | max-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | max-width |

## Transitions & Animations

**Durations:** `0.18s`

### Common Transitions

```css
transition: all;
transition: background-color 0.18s, color 0.18s, border-color 0.18s;
transition: opacity 0.18s;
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
  background-color: rgb(34, 34, 33);
  color: rgb(238, 238, 236);
  font-size: 16px;
  font-weight: 500;
  padding-top: 12px;
  padding-right: 20px;
  border-radius: 0px;
}
```

### Links (43 instances)

```css
.link {
  color: rgb(0, 0, 238);
  font-size: 12px;
  font-weight: 400;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(34, 34, 33);
  color: rgb(238, 238, 236);
  padding: 12px 20px 12px 20px;
  border-radius: 0px;
  border: 1px solid rgb(40, 40, 38);
  font-size: 16px;
  font-weight: 500;
```

## Layout System

**2 grid containers** and **482 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1168px | 0px |
| 64% | 0px |
| 100% | 0px |
| 380px | 24px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 1x |
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 20.0156px 1081.98px;
gap: normal 16px;
grid-template-columns: 283px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 304x |
| row/nowrap | 178x |

**Gap values:** `10px`, `128px`, `12px`, `16px`, `24px`, `32px`, `3px`, `4px`, `64px`, `6px`, `8px`, `normal 16px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | No | 2 | No | 12201px |
| tablet (768px) | 12px | No | 2 | No | 9037px |
| desktop (1280px) | 12px | No | 2 | No | 6852px |
| wide (1920px) | 12px | No | 2 | No | 6852px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `12201px` → `9037px`

**768px → 1280px** (tablet → desktop):
- H1 size: `n/a` → `56px`
- Page height: `9037px` → `6852px`

## Interaction States

### Button States

**"Copy Agent PromptCopied Prompt"**
```css
/* Focus */
color: rgba(238, 238, 236, 0.9) → rgb(238, 238, 236);
background-color: rgb(25, 25, 24) → rgb(34, 34, 33);
border-color: rgb(34, 34, 33) → rgb(40, 40, 38);
outline: rgba(238, 238, 236, 0.9) none 3px → rgb(238, 238, 236) none 3px;
```

### Link Hover

```css
color: rgb(181, 179, 173) → rgb(238, 238, 236);
border-color: rgb(181, 179, 173) → rgb(238, 238, 236);
outline: rgb(181, 179, 173) none 3px → rgb(238, 238, 236) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 80/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 80/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Well-defined spacing scale, Clean elevation system, Strong accessibility compliance

**Issues:**
- 7 font families — consider limiting to 2 (heading + body)
- 14 !important rules — prefer specificity over overrides
- 53% of CSS is unused — consider purging
- 4830 duplicate CSS declarations

## Gradients

**6 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 180deg | 3 | bold |
| linear | — | 3 | bold |
| linear | — | 4 | bold |
| linear | 180deg | 2 | brand |
| linear | — | 3 | bold |
| linear | — | 2 | brand |

```css
background: linear-gradient(180deg, rgba(15, 15, 15, 0.8) 0%, rgba(15, 15, 15, 0) 50%, rgba(15, 15, 15, 0.8) 100%);
background: linear-gradient(-90deg, rgba(17, 17, 16, 0) 64.9553%, rgba(17, 17, 16, 0.8) 100%);
background: linear-gradient(-90deg, rgba(15, 15, 15, 0.8) 0%, rgba(15, 15, 15, 0) 50%, rgba(15, 15, 15, 0.8) 100%);
background: linear-gradient(180deg, rgba(17, 17, 16, 0) 0%, rgba(17, 17, 16, 0.8) 100%);
background: linear-gradient(rgba(15, 15, 15, 0.8) 0%, rgba(15, 15, 15, 0) 50%, rgba(15, 15, 15, 0.8) 100%);
```

## Z-Index Map

**10 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483647,2147483647 | iframe.s.t.a.t.u.s._.h.i.d.d.e.n |
| sticky | 10,10 | div.f.r.a.m.e.r.-.m.1.b.4.9.u.-.c.o.n.t.a.i.n.e.r |
| base | 0,9 | div.f.r.a.m.e.r.-.u.h.i.9.r.r, div.f.r.a.m.e.r.-.k.0.0.y.1.t, div.f.r.a.m.e.r.-.1.e.d.y.a.t.m |

**Issues:**
- [object Object]

## SVG Icons

**46 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 3 |
| sm | 7 |
| md | 7 |
| lg | 7 |
| xl | 22 |

**Icon colors:** `rgb(0, 0, 0)`, `currentColor`, `rgb(15, 15, 15)`, `#EDEDED`, `#A0A0A0`, `#4CC38A`, `#343434`, `#2EC8EE`, `white`, `#0F0F0F`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist | cdn | 400, 500, 700 | italic, normal |
| Geist Mono | cdn | 400, 500, 600 | normal |
| Kode Mono | cdn | 500 | normal |
| Geist Regular | self-hosted | 400 | normal |
| Geist Medium | self-hosted | 400, 500, normal | normal |
| Inter | self-hosted | 400, 600, 700 | normal, italic |
| JetBrains Mono | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 15 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 11 | objectFit: cover, borderRadius: 0px, shape: square |
| avatar | 4 | objectFit: cover, borderRadius: 1000px, shape: circular |
| gallery | 2 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (13x), 1.97:1 (9x), 21:9 (7x), 4:3 (2x), 3:2 (1x), 2.92:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `180ms` | 180 |

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **copy** (1)

### Button Copy Patterns

- "copy agent prompt
copied prompt
copy agent prompt" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Steel is an open-source browser API purpose-built for AI agents.

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.488 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 10000px |
| backdrop-filter in use | no |
| Gradients | 6 |

## Imagery Style

**Label:** `photography` (confidence 0.015)
**Counts:** total 33, svg 0, icon 9, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** rounded

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 325 × 42 | `screenshots/button-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist Mono` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
