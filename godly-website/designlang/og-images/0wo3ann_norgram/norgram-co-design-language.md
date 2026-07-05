# Design Language: Norgram — Design Studio

> Extracted from `https://www.norgram.co/` on July 4, 2026
> 1901 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ff4000` | rgb(255, 64, 0) | hsl(15, 100%, 50%) | 3 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 3492 |
| `#777777` | hsl(0, 0%, 47%) | 167 |
| `#efefef` | hsl(0, 0%, 94%) | 107 |
| `#1a1a1a` | hsl(0, 0%, 10%) | 71 |
| `#cecece` | hsl(0, 0%, 81%) | 12 |
| `#f3f3f3` | hsl(0, 0%, 95%) | 12 |
| `#232323` | hsl(0, 0%, 14%) | 10 |
| `#ffffff` | hsl(0, 0%, 100%) | 8 |
| `#555555` | hsl(0, 0%, 33%) | 6 |
| `#5e5e5e` | hsl(0, 0%, 37%) | 4 |
| `#3f3f3f` | hsl(0, 0%, 25%) | 3 |

### Background Colors

Used on large-area elements: `#ffffff`, `#141414`

### Text Colors

Text color palette: `#000000`, `#777777`, `#cecece`, `#f3f3f3`, `#ffffff`, `#efefef`, `#141414`, `#232323`, `#5e5e5e`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 3492 |
| `#777777` | text, border, background | 167 |
| `#efefef` | background, text, border | 107 |
| `#1a1a1a` | background, text, border | 71 |
| `#cecece` | text, border | 12 |
| `#f3f3f3` | text, border | 12 |
| `#232323` | text, border | 10 |
| `#ffffff` | background, text, border | 8 |
| `#555555` | background | 6 |
| `#5e5e5e` | text, border | 4 |
| `#ff4000` | background | 3 |
| `#3f3f3f` | background | 3 |

## Typography

### Font Families

- **Helvetica Now Display - Regular** — used for body (1664 elements)
- **Times New Roman** — used for body (190 elements)
- **Helvetica Now Display - Medium** — used for body (47 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 77.4589px | 4.8412rem | 400 | 85.2048px | -0.72px | p |
| 36px | 2.25rem | 400 | 39.6px | -0.72px | p, b |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 20px | normal | div |
| 12px | 0.75rem | 400 | 14px | -0.065px | section, div, img, mux-video |
| 10px | 0.625rem | 400 | 11px | normal | p |

### Body Text

```css
body { font-size: 12px; font-weight: 400; line-height: 14px; }
```

### Font Weights in Use

`400` (1891x), `500` (10x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-25 | 25px | 1.5625rem |
| spacing-30 | 30px | 1.875rem |
| spacing-50 | 50px | 3.125rem |
| spacing-60 | 60px | 3.75rem |
| spacing-68 | 68px | 4.25rem |
| spacing-80 | 80px | 5rem |
| spacing-90 | 90px | 5.625rem |
| spacing-100 | 100px | 6.25rem |
| spacing-118 | 118px | 7.375rem |
| spacing-230 | 230px | 14.375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 13 |
| sm | 5px | 235 |
| md | 10px | 3 |
| full | 26px | 5 |
| full | 50px | 3 |

## CSS Custom Properties

### Colors

```css
--color-foreground: #000;
--color-foreground-faded: #777;
--color-foreground-faded-light: #aaa;
--color-foreground-faded-dark: #909090;
--color-number: #000;
--color-background: #fff;
--color-background-faded: #fff;
--color-card: #f5f5f5;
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
| sm | 425px | max-width |
| sm | 700px | min-width |
| lg | 1000px | min-width |
| 1200px | 1200px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.4s`, `0.6s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: opacity 0.4s ease-in-out;
transition: top 0.6s cubic-bezier(0.87, 0, 0.13, 1) 0.1s, transform 0.6s cubic-bezier(0.87, 0, 0.13, 1) 0.1s;
```

### Keyframe Animations

**svelte-1rbicyv-blink**
```css
@keyframes svelte-1rbicyv-blink {
  0%, 100% { opacity: 0; }
  50% { opacity: 1; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (21 instances)

```css
.button {
  background-color: rgba(63, 63, 63, 0.4);
  color: rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Links (14 instances)

```css
.link {
  color: rgb(119, 119, 119);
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
  font-size: 16px;
}
```

### Accordions (36 instances)

```css
.accordion {
  color: rgb(0, 0, 0);
  font-size: 12px;
  padding-top: 0px;
  padding-right: 12px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 18 instances, 1 variant

**Variant 1** (18 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(63, 63, 63, 0.4);
  color: rgb(243, 243, 243);
  padding: 5px 7px 5px 7px;
  border-radius: 7px;
  border: 0px none rgb(243, 243, 243);
  font-size: 12px;
  font-weight: 400;
```

## Layout System

**47 grid containers** and **506 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 43x |
| 2-column | 2x |
| 6-column | 1x |
| 1-column | 1x |

### Grid Templates

```css
grid-template-columns: 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px;
gap: normal 8px;
grid-template-columns: 616px;
gap: 1px;
grid-template-columns: 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px;
gap: 1px 8px;
grid-template-columns: 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px;
gap: normal 8px;
grid-template-columns: 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px 44px;
gap: normal 8px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 117x |
| column/nowrap | 389x |

**Gap values:** `10.24px`, `16px`, `16px 8px`, `1px`, `1px 8px`, `6.77249px`, `6px`, `8px`, `normal 11px`, `normal 8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 2 | No | 4158px |
| tablet (768px) | 16px | No | 12 | No | 1024px |
| desktop (1280px) | 16px | No | 12 | No | 800px |
| wide (1920px) | 16px | No | 12 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `2` → `12`
- Page height: `4158px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 91/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 75/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 5 !important rules — prefer specificity over overrides
- 519 duplicate CSS declarations

## Z-Index Map

**5 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.c.o.n.t.a.i.n.e.r. .s.v.e.l.t.e.-.1.7.m.k.e.v, div.i.t.e.m. .s.v.e.l.t.e.-.1.7.m.k.e.v |
| dropdown | 998,999 | div.i.t.e.m. .s.v.e.l.t.e.-.1.7.m.k.e.v, div.i.t.e.m. .s.v.e.l.t.e.-.1.7.m.k.e.v |
| base | 0,1 | img.v.i.d.e.o.-.t.h.u.m.b.n.a.i.l. .s.v.e.l.t.e.-.1.9.5.s.o.2.p, img.v.i.d.e.o.-.t.h.u.m.b.n.a.i.l. .s.v.e.l.t.e.-.1.9.5.s.o.2.p, img.v.i.d.e.o.-.t.h.u.m.b.n.a.i.l. .s.v.e.l.t.e.-.1.9.5.s.o.2.p |

## SVG Icons

**7 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| sm | 4 |
| xl | 1 |

**Icon colors:** `#E9E9E9`, `#1C1C1C`, `var(--color-foreground)`, `var(--color-foreground-faded)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Helvetica Now Display - Medium | self-hosted | 500 | normal |
| Helvetica Now Display - Regular | self-hosted | 500 | normal |
| PS Times Trial | self-hosted | 500 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 126 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 7 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (98x), 3:4 (29x), 1:1 (7x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `md` | `400ms` | 400 |
| `lg` | `600ms` | 600 |

### Easing Families

- **ease-in-out** (122 uses) — `ease`
- **custom** (3 uses) — `cubic-bezier(0.87, 0, 0.13, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `svelte-1rbicyv-blink` | fade | opacity | 3 |

## Component Anatomy

### button — 21 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** unknown (tight)

### Top CTA Verbs

- **close** (3)

### Button Copy Patterns

- "close" (3×)

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Norgram® is a design studio based in Denmark—working internationally to design iconic brands and digital experiences with focus on what’s essential.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): content → content → testimonial → content → content → content → content → testimonial → content → content → content → content → testimonial → content → content → content → testimonial → content → content → content → content → testimonial → content → content → content → content → testimonial → footer → content → content → content → content → content → content → content → content → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | — | 0.3 |
| 1 | content | — | 0.3 |
| 2 | content | — | 0.3 |
| 3 | content | — | 0.3 |
| 4 | content | — | 0.3 |
| 5 | content | — | 0.3 |
| 6 | content | — | 0.3 |
| 7 | content | — | 0.3 |
| 8 | content | — | 0.3 |
| 9 | content | — | 0.3 |
| 10 | content | — | 0.3 |
| 11 | content | — | 0.3 |
| 12 | content | — | 0.3 |
| 13 | content | — | 0.3 |
| 14 | content | — | 0.3 |
| 15 | content | — | 0.3 |
| 16 | content | — | 0.3 |
| 17 | content | — | 0.3 |
| 18 | content | — | 0.3 |
| 19 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.083 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.381)
**Counts:** total 134, svg 0, icon 0, screenshot-like 0, photo-like 100
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 22 × 22 | `screenshots/button-default-0.png` |
| button--default | 1 | 22 × 22 | `screenshots/button-default-1.png` |
| button--default | 2 | 22 × 22 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Helvetica Now Display - Regular` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
