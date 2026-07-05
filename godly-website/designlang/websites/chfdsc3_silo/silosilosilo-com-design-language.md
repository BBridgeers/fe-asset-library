# Design Language: Silo

> Extracted from `https://www.silosilosilo.com/` on July 4, 2026
> 351 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 400 |
| `#666666` | hsl(0, 0%, 40%) | 174 |
| `#ffffff` | hsl(0, 0%, 100%) | 55 |
| `#707070` | hsl(0, 0%, 44%) | 39 |
| `#362e3d` | hsl(272, 14%, 21%) | 3 |
| `#222222` | hsl(0, 0%, 13%) | 1 |
| `#5b5b5b` | hsl(0, 0%, 36%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#616161`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#222222`, `#666666`, `#707070`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 400 |
| `#666666` | text, border, background | 174 |
| `#ffffff` | background, text, border | 55 |
| `#707070` | text, border | 39 |
| `#362e3d` | background | 3 |
| `#222222` | text | 1 |
| `#5b5b5b` | border | 1 |

## Typography

### Font Families

- **Kantumruy Pro Variable** — used for body (336 elements)
- **Times New Roman** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 96px | 6rem | 400 | 105.6px | normal | div |
| 64px | 4rem | 300 | 76.8px | normal | div |
| 56px | 3.5rem | 400 | 56px | normal | div |
| 48px | 3rem | 300 | 57.6px | normal | div |
| 40px | 2.5rem | 400 | 48px | normal | div |
| 24px | 1.5rem | 400 | 36px | normal | div |
| 16px | 1rem | 400 | 24px | normal | body, div, header, a |
| 10px | 0.625rem | 400 | normal | normal | html, head, style, meta |
| 7.68px | 0.48rem | 400 | 11.52px | normal | div, img |
| 0px | 0rem | 400 | 0px | normal | div |

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (342x), `300` (9x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-80 | 80px | 5rem |
| spacing-100 | 100px | 6.25rem |
| spacing-192 | 192px | 12rem |
| spacing-373 | 373px | 23.3125rem |
| spacing-392 | 392px | 24.5rem |
| spacing-403 | 403px | 25.1875rem |
| spacing-420 | 420px | 26.25rem |

## CSS Custom Properties

### Colors

```css
--swiper-theme-color: #007aff;
```

### Spacing

```css
--swiper-navigation-size: 44px;
```

### Other

```css
--gray_200: #666;
--gray_300: #616161;
--white: white;
--gray_100: #707070;
--gray_400: #5b5b5b;
--black: black;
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
| sm | 479px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 991px | max-width |
| 1440px | 1440px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.45s`

### Common Transitions

```css
transition: all;
transition: border-color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), background-color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1);
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0); }
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (2 instances)

```css
.button {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
  padding-top: 8px;
  padding-right: 24px;
  border-radius: 0px;
}
```

### Links (7 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (10 instances)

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

### Footer (10 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (1 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (5 instances)

```css
.dropdown {
  background-color: rgb(54, 46, 61);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

## Layout System

**5 grid containers** and **85 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 800px | 0px |
| 100% | 0px |
| 340px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 5x |

### Grid Templates

```css
grid-template-columns: 129.031px 331.766px 129.031px;
gap: 12.288px;
grid-template-columns: 129.031px 331.766px 129.031px;
gap: 12.288px;
grid-template-columns: 129.031px 331.766px 129.031px;
gap: 12.288px;
grid-template-columns: 129.031px 331.766px 129.031px;
gap: 12.288px;
grid-template-columns: 129.031px 331.766px 129.031px;
gap: 12.288px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 52x |
| column/nowrap | 24x |
| row/wrap | 9x |

**Gap values:** `12.288px`, `16px`, `20px`, `24px 48px`, `28px`, `40px`, `4px`, `64px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 3 | No | 4224px |
| tablet (768px) | 16px | No | 3 | No | 6379px |
| desktop (1280px) | 16px | No | 3 | No | 7636px |
| wide (1920px) | 16px | No | 3 | No | 8416px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `4224px` → `6379px`

**768px → 1280px** (tablet → desktop):
- Page height: `6379px` → `7636px`

**1280px → 1920px** (desktop → wide):
- Page height: `7636px` → `8416px`

## Interaction States

### Link Hover

```css
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 255) none 0px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 92/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 75/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 97 !important rules — prefer specificity over overrides
- 90% of CSS is unused — consider purging
- 2098 duplicate CSS declarations

## Z-Index Map

**7 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.n.a.v.b.a.r. .w.-.n.a.v |
| base | -100,5 | video, div.h.p._.h.e.r.o.-.b.g. .w.-.b.a.c.k.g.r.o.u.n.d.-.v.i.d.e.o. .w.-.b.a.c.k.g.r.o.u.n.d.-.v.i.d.e.o.-.a.t.o.m, div.h.p._.s.t.o.r.a.g.e.-.b.o.x._.i.n.n.e.r. .i.s.-.5 |

## SVG Icons

**3 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xl | 3 |

**Icon colors:** `white`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| webflow-icons | self-hosted | normal | normal |
| Kantumruy Pro Variable | self-hosted | 100 700 | normal |
| Helvetica Neue | self-hosted | 300, 400, 500 | normal |
| swiper-icons | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 10 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 3 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (3x), 16:9 (2x), 3:2 (2x), 2.87:1 (1x), 4:3 (1x), 3:4 (1x), 12.7:1 (1x), 4.49:1 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `lg` | `450ms` | 450 |

### Easing Families

- **ease-out** (1 uses) — `cubic-bezier(0.215, 0.61, 0.355, 1)`

## Page Intent

**Type:** `landing` (confidence 0.45)

## Section Roles

Reading order (top→bottom): nav → nav → nav → content → hero → content → content → content → content → content → content → content → content → content → content → content → content → content → content → content → content → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | content | — | 0.3 |
| 4 | hero | — | 0.85 |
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

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.035 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.321)
**Counts:** total 13, svg 0, icon 0, screenshot-like 0, photo-like 6
**Dominant aspect:** ultra-wide
**Radius profile on images:** square

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| hero | 0 | 1280 × 720 | `screenshots/hero-0.png` |
| hero | 1 | 1280 × 720 | `screenshots/hero-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Kantumruy Pro Variable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
