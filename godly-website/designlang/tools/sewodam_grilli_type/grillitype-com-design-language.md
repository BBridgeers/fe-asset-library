# Design Language: Welcome to Grilli Type – Independent Swiss Type Foundry

> Extracted from `https://www.grillitype.com` on July 4, 2026
> 305 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 405 |
| `#8c8c8c` | hsl(0, 0%, 55%) | 203 |
| `#ffffff` | hsl(0, 0%, 100%) | 3 |
| `#a0a0a0` | hsl(0, 0%, 63%) | 1 |
| `#323232` | hsl(0, 0%, 20%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`

### Text Colors

Text color palette: `#000000`, `#8c8c8c`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 405 |
| `#8c8c8c` | text, border | 203 |
| `#ffffff` | background | 3 |
| `#a0a0a0` | border | 1 |
| `#323232` | border | 1 |

## Typography

### Font Families

- **GT-Corporate-Web** — used for all (220 elements)
- **Times New Roman** — used for body (45 elements)
- **GT-Mechanik-Semi-Regular** — used for body (2 elements)
- **GT-Canon-L-Standard-Medium** — used for body (2 elements)
- **GT-Era-Display-Regular** — used for body (2 elements)
- **GT-Standard-L-Standard-Regular** — used for body (2 elements)
- **GT-Flaire-Basic-Regular** — used for body (2 elements)
- **GT-Pantheon-Display-Medium** — used for body (2 elements)
- **GT-Pressura-Standard-Regular** — used for body (2 elements)
- **Planar-Regular** — used for body (2 elements)
- **Ultra-Standard-Regular** — used for body (2 elements)
- **Maru-Regular** — used for body (2 elements)
- **Flex-Stan-Regular** — used for body (2 elements)
- **Alp-Sta-Regular** — used for body (2 elements)
- **GT-Zirkon-Regular** — used for body (2 elements)
- **GT-Super-Display-Medium** — used for body (2 elements)
- **GT-Walsheim-Medium** — used for body (2 elements)
- **Amer-Stand-Regular** — used for body (2 elements)
- **Ee-Te-Regular** — used for body (2 elements)
- **GT-Cinetype-Regular** — used for body (2 elements)
- **GT-Haptik-Regular** — used for body (2 elements)
- **GT-Sectra-Regular** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 42.496px | 2.656rem | 400 | 42.496px | -0.63744px | div, ul, li, a |
| 20px | 1.25rem | 400 | 27px | normal | h5 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, base |

### Heading Scale

```css
h5 { font-size: 20px; font-weight: 400; line-height: 27px; }
h1 { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (305x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-9 | 9px | 0.5625rem |
| spacing-40 | 40px | 2.5rem |
| spacing-50 | 50px | 3.125rem |
| spacing-109 | 109px | 6.8125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 5px | 1 |

## CSS Custom Properties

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
| sm | 599px | max-width |
| sm | 600px | min-width |
| 1100px | 1100px | min-width |
| 1800px | 1800px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.1s`, `0.3s`, `0.15s`

### Common Transitions

```css
transition: all;
transition: 0.1s ease-out;
transition: transform 0.3s, -webkit-transform 0.3s;
transition: 0.15s ease-out;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (1 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(140, 140, 140);
  font-size: 16px;
  font-weight: 400;
  padding-top: 1px;
  padding-right: 20px;
  border-radius: 5px;
}
```

### Links (77 instances)

```css
.link {
  color: rgb(140, 140, 140);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (3 instances)

```css
.navigatio {
  color: rgb(140, 140, 140);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 40px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Dropdowns (7 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(140, 140, 140);
  padding: 1px 20px 1px 20px;
  border-radius: 5px;
  border: 1px solid rgb(160, 160, 160);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**37 grid containers** and **6 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 14-column | 11x |
| 1-column | 11x |
| 2-column | 2x |
| 4-column | 1x |

### Grid Templates

```css
grid-template-columns: 1062.41px;
gap: normal 20px;
grid-template-columns: 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px;
gap: 20px;
grid-template-columns: 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px;
gap: 20px;
grid-template-columns: 327.906px 327.922px;
gap: normal 20px;
grid-template-columns: 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px 57.3125px;
gap: 20px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 3x |
| column/nowrap | 3x |

**Gap values:** `20px`, `normal 20px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 14 | No | 2493px |
| tablet (768px) | 16px | Yes | 14 | No | 4482px |
| desktop (1280px) | 16px | Yes | 14 | No | 5264px |
| wide (1920px) | 16px | Yes | 14 | No | 7042px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `2493px` → `4482px`

**768px → 1280px** (tablet → desktop):
- Page height: `4482px` → `5264px`

**1280px → 1920px** (desktop → wide):
- Page height: `5264px` → `7042px`

## Interaction States

### Button States

**"Download trial fonts"**
```css
/* Hover */
color: rgb(140, 140, 140) → rgb(50, 50, 50);
border-color: rgb(160, 160, 160) → rgb(0, 0, 0);
outline: rgb(140, 140, 140) none 3px → rgb(50, 50, 50) none 3px;
```
```css
/* Focus */
color: rgb(140, 140, 140) → rgb(50, 50, 50);
border-color: rgb(160, 160, 160) → rgb(0, 0, 0);
outline: rgb(140, 140, 140) none 3px → rgb(50, 50, 50) none 3px;
```

### Link Hover

```css
color: rgb(140, 140, 140) → rgb(22, 22, 22);
border-color: rgb(140, 140, 140) → rgb(22, 22, 22);
outline: rgb(140, 140, 140) none 3px → rgb(22, 22, 22) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 0%** — 0 passing, 1 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#8c8c8c` | `#ffffff` | 3.36:1 | FAIL | button (1x) |

## Design System Score

**Overall: 56/100 (Grade: F)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 50/100 |
| Spacing System | 55/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 0/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii

**Issues:**
- No clear primary brand color detected
- 22 font families — consider limiting to 2 (heading + body)
- No consistent spacing base unit detected — values appear arbitrary
- 1 WCAG contrast failures
- 76 !important rules — prefer specificity over overrides
- 98% of CSS is unused — consider purging
- 5420 duplicate CSS declarations

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| GT-Corporate-Web | self-hosted | 400 | normal |
| GT-Corporate-Web-LCGV | self-hosted | 400 | normal |
| GT-Era-Text-Thin | self-hosted | 400 | normal |
| GT-Era-Text-Thin-Oblique | self-hosted | 400 | normal |
| GT-Era-Text-Light | self-hosted | 400 | normal |
| GT-Era-Text-Light-Oblique | self-hosted | 400 | normal |
| GT-Era-Text-Regular | self-hosted | 400 | normal |
| GT-Era-Text-Regular-Oblique | self-hosted | 400 | normal |
| GT-Era-Text-Medium | self-hosted | 400 | normal |
| GT-Era-Text-Medium-Oblique | self-hosted | 400 | normal |
| GT-Era-Text-Bold | self-hosted | 400 | normal |
| GT-Era-Text-Bold-Oblique | self-hosted | 400 | normal |
| GT-Era-Text-Heavy | self-hosted | 400 | normal |
| GT-Era-Text-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Era-Text-Black | self-hosted | 400 | normal |
| GT-Era-Text-Black-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Thin | self-hosted | 400 | normal |
| GT-Era-Display-Thin-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Light | self-hosted | 400 | normal |
| GT-Era-Display-Light-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Regular | self-hosted | 400 | normal |
| GT-Era-Display-Regular-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Medium | self-hosted | 400 | normal |
| GT-Era-Display-Medium-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Bold | self-hosted | 400 | normal |
| GT-Era-Display-Bold-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Heavy | self-hosted | 400 | normal |
| GT-Era-Display-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Era-Display-Black | self-hosted | 400 | normal |
| GT-Era-Display-Black-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Thin | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Thin-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Light | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Light-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Regular | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Regular-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Medium | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Medium-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Bold | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Bold-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Heavy | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Black | self-hosted | 400 | normal |
| GT-Mechanik-Mono-Black-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Thin | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Thin-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Light | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Light-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Regular | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Regular-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Medium | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Medium-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Bold | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Bold-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Heavy | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Black | self-hosted | 400 | normal |
| GT-Mechanik-Semi-Black-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Thin | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Thin-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Light | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Light-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Regular | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Regular-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Medium | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Medium-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Bold | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Bold-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Heavy | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Black | self-hosted | 400 | normal |
| GT-Mechanik-Poly-Black-Oblique | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Light | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Light | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Light | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Regular | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Regular | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Regular | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Medium | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Medium | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Medium | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Bold | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Bold | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Bold | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Black | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Black | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Black | self-hosted | 400 | normal |
| GT-Canon-S-Condensed-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Condensed-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Condensed-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Light | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Light | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Light | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Regular | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Regular | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Regular | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Medium | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Medium | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Medium | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Bold | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Bold | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Bold | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Black | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Black | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Black | self-hosted | 400 | normal |
| GT-Canon-S-Narrow-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Narrow-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Narrow-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Light | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Light | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Light | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Regular | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Regular | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Regular | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Medium | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Medium | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Medium | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Semibold | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Semibold | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Semibold | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Bold | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Bold | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Bold | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Heavy | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Heavy | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Heavy | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Black | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Black | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Black | self-hosted | 400 | normal |
| GT-Canon-S-Standard-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Standard-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Standard-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Light | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Light | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Light | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Regular | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Regular | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Regular | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Medium | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Medium | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Medium | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Semibold | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Semibold | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Semibold | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Bold | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Bold | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Bold | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Heavy | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Heavy | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Heavy | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Black | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Black | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Black | self-hosted | 400 | normal |
| GT-Canon-S-Extended-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Extended-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Extended-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Light | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Light | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Light | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Regular | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Regular | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Regular | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Medium | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Medium | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Medium | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Bold | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Bold | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Bold | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Black | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Black | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Black | self-hosted | 400 | normal |
| GT-Canon-S-Expanded-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-M-Expanded-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-L-Expanded-Black-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Light | self-hosted | 400 | normal |
| GT-Canon-Mono-Light-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Regular | self-hosted | 400 | normal |
| GT-Canon-Mono-Regular-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Medium | self-hosted | 400 | normal |
| GT-Canon-Mono-Medium-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Semibold | self-hosted | 400 | normal |
| GT-Canon-Mono-Semibold-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Bold | self-hosted | 400 | normal |
| GT-Canon-Mono-Bold-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Heavy | self-hosted | 400 | normal |
| GT-Canon-Mono-Heavy-Italic | self-hosted | 400 | normal |
| GT-Canon-Mono-Black | self-hosted | 400 | normal |
| GT-Canon-Mono-Black-Italic | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Light | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Light | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Light | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Regular | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Regular | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Regular | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Medium | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Medium | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Medium | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Semibold | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Semibold | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Semibold | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Bold | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Bold | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Bold | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Heavy | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Heavy | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Heavy | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Black | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Black | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Black | self-hosted | 400 | normal |
| GT-Standard-S-Compressed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Compressed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Compressed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Light | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Light | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Light | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Regular | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Regular | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Regular | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Medium | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Medium | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Medium | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Bold | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Bold | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Bold | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Black | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Black | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Black | self-hosted | 400 | normal |
| GT-Standard-S-Condensed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Condensed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Condensed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Light | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Light | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Light | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Regular | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Regular | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Regular | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Medium | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Medium | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Medium | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Bold | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Bold | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Bold | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Black | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Black | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Black | self-hosted | 400 | normal |
| GT-Standard-S-Narrow-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Narrow-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Narrow-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Light | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Light | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Light | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Regular | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Regular | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Regular | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Medium | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Medium | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Medium | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Semibold | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Semibold | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Semibold | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Bold | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Bold | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Bold | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Heavy | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Heavy | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Heavy | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Black | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Black | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Black | self-hosted | 400 | normal |
| GT-Standard-S-Standard-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Standard-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Standard-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Light | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Light | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Light | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Regular | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Regular | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Regular | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Medium | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Medium | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Medium | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Semibold | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Semibold | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Semibold | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Bold | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Bold | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Bold | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Heavy | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Heavy | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Heavy | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Black | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Black | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Black | self-hosted | 400 | normal |
| GT-Standard-S-Extended-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Extended-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Extended-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Light | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Light | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Light | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Regular | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Regular | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Regular | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Medium | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Medium | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Medium | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Bold | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Bold | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Bold | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Black | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Black | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Black | self-hosted | 400 | normal |
| GT-Standard-S-Expanded-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-M-Expanded-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-L-Expanded-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Light | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Regular | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Medium | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Semibold | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Bold | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Heavy | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Black | self-hosted | 400 | normal |
| GT-Standard-Mono-Compressed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Light | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Regular | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Medium | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Semibold | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Bold | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Heavy | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Black | self-hosted | 400 | normal |
| GT-Standard-Mono-Condensed-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Light | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Regular | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Medium | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Semibold | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Bold | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Heavy | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Black | self-hosted | 400 | normal |
| GT-Standard-Mono-Narrow-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Light | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Regular | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Medium | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Semibold | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Bold | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Heavy | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Black | self-hosted | 400 | normal |
| GT-Standard-Mono-Standard-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Light | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Regular | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Medium | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Semibold | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Bold | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Heavy | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Black | self-hosted | 400 | normal |
| GT-Standard-Mono-Extended-Black-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Light | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Light-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Regular | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Regular-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Medium | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Medium-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Semibold | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Semibold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Bold | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Bold-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Heavy | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Heavy-Oblique | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Black | self-hosted | 400 | normal |
| GT-Standard-Mono-Expanded-Black-Oblique | self-hosted | 400 | normal |
| GT-Flaire-Basic-Light | self-hosted | 400 | normal |
| GT-Flaire-Basic-Light-Italic | self-hosted | 400 | normal |
| GT-Flaire-Basic-Regular | self-hosted | 400 | normal |
| GT-Flaire-Basic-Regular-Italic | self-hosted | 400 | normal |
| GT-Flaire-Basic-Medium | self-hosted | 400 | normal |
| GT-Flaire-Basic-Medium-Italic | self-hosted | 400 | normal |
| GT-Flaire-Basic-Bold | self-hosted | 400 | normal |
| GT-Flaire-Basic-Bold-Italic | self-hosted | 400 | normal |
| GT-Flaire-Basic-Heavy | self-hosted | 400 | normal |
| GT-Flaire-Basic-Heavy-Italic | self-hosted | 400 | normal |
| GT-Flaire-Basic-Black | self-hosted | 400 | normal |
| GT-Flaire-Basic-Black-Italic | self-hosted | 400 | normal |
| GT-Flaire-Basic-Extra | self-hosted | 400 | normal |
| GT-Flaire-Basic-Extra-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Light | self-hosted | 400 | normal |
| GT-Flaire-Extra-Light-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Regular | self-hosted | 400 | normal |
| GT-Flaire-Extra-Regular-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Medium | self-hosted | 400 | normal |
| GT-Flaire-Extra-Medium-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Bold | self-hosted | 400 | normal |
| GT-Flaire-Extra-Bold-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Heavy | self-hosted | 400 | normal |
| GT-Flaire-Extra-Heavy-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Black | self-hosted | 400 | normal |
| GT-Flaire-Extra-Black-Italic | self-hosted | 400 | normal |
| GT-Flaire-Extra-Extra | self-hosted | 400 | normal |
| GT-Flaire-Extra-Extra-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Light | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Light-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Regular | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Regular-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Medium | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Medium-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Bold | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Bold-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Black | self-hosted | 400 | normal |
| GT-Pantheon-Micro-Black-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Text-Light | self-hosted | 400 | normal |
| GT-Pantheon-Text-Light-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Text-Regular | self-hosted | 400 | normal |
| GT-Pantheon-Text-Regular-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Text-Medium | self-hosted | 400 | normal |
| GT-Pantheon-Text-Medium-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Text-Bold | self-hosted | 400 | normal |
| GT-Pantheon-Text-Bold-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Text-Black | self-hosted | 400 | normal |
| GT-Pantheon-Text-Black-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Display-Light | self-hosted | 400 | normal |
| GT-Pantheon-Display-Light-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Display-Regular | self-hosted | 400 | normal |
| GT-Pantheon-Display-Regular-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Display-Medium | self-hosted | 400 | normal |
| GT-Pantheon-Display-Medium-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Display-Bold | self-hosted | 400 | normal |
| GT-Pantheon-Display-Bold-Italic | self-hosted | 400 | normal |
| GT-Pantheon-Display-Black | self-hosted | 400 | normal |
| GT-Pantheon-Display-Black-Italic | self-hosted | 400 | normal |
| Amer-Comp-ULight | self-hosted | 400 | normal |
| Amer-Comp-ULight-Italic | self-hosted | 400 | normal |
| Amer-Comp-Thin | self-hosted | 400 | normal |
| Amer-Comp-Thin-Italic | self-hosted | 400 | normal |
| Amer-Comp-Light | self-hosted | 400 | normal |
| Amer-Comp-Light-Italic | self-hosted | 400 | normal |
| Amer-Comp-Regular | self-hosted | 400 | normal |
| Amer-Comp-Regular-Italic | self-hosted | 400 | normal |
| Amer-Comp-Medium | self-hosted | 400 | normal |
| Amer-Comp-Medium-Italic | self-hosted | 400 | normal |
| Amer-Comp-Bold | self-hosted | 400 | normal |
| Amer-Comp-Bold-Italic | self-hosted | 400 | normal |
| Amer-Comp-Black | self-hosted | 400 | normal |
| Amer-Comp-Black-Italic | self-hosted | 400 | normal |
| Amer-Cond-ULight | self-hosted | 400 | normal |
| Amer-Cond-ULight-Italic | self-hosted | 400 | normal |
| Amer-Cond-Thin | self-hosted | 400 | normal |
| Amer-Cond-Thin-Italic | self-hosted | 400 | normal |
| Amer-Cond-Light | self-hosted | 400 | normal |
| Amer-Cond-Light-Italic | self-hosted | 400 | normal |
| Amer-Cond-Regular | self-hosted | 400 | normal |
| Amer-Cond-Regular-Italic | self-hosted | 400 | normal |
| Amer-Cond-Medium | self-hosted | 400 | normal |
| Amer-Cond-Medium-Italic | self-hosted | 400 | normal |
| Amer-Cond-Bold | self-hosted | 400 | normal |
| Amer-Cond-Bold-Italic | self-hosted | 400 | normal |
| Amer-Cond-Black | self-hosted | 400 | normal |
| Amer-Cond-Black-Italic | self-hosted | 400 | normal |
| Amer-Stand-ULight | self-hosted | 400 | normal |
| Amer-Stand-ULight-Italic | self-hosted | 400 | normal |
| Amer-Stand-Thin | self-hosted | 400 | normal |
| Amer-Stand-Thin-Italic | self-hosted | 400 | normal |
| Amer-Stand-Light | self-hosted | 400 | normal |
| Amer-Stand-Light-Italic | self-hosted | 400 | normal |
| Amer-Stand-Regular | self-hosted | 400 | normal |
| Amer-Stand-Regular-Italic | self-hosted | 400 | normal |
| Amer-Stand-Medium | self-hosted | 400 | normal |
| Amer-Stand-Medium-Italic | self-hosted | 400 | normal |
| Amer-Stand-Bold | self-hosted | 400 | normal |
| Amer-Stand-Bold-Italic | self-hosted | 400 | normal |
| Amer-Stand-Black | self-hosted | 400 | normal |
| Amer-Stand-Black-Italic | self-hosted | 400 | normal |
| Amer-Exte-ULight | self-hosted | 400 | normal |
| Amer-Exte-ULight-Italic | self-hosted | 400 | normal |
| Amer-Exte-Thin | self-hosted | 400 | normal |
| Amer-Exte-Thin-Italic | self-hosted | 400 | normal |
| Amer-Exte-Light | self-hosted | 400 | normal |
| Amer-Exte-Light-Italic | self-hosted | 400 | normal |
| Amer-Exte-Regular | self-hosted | 400 | normal |
| Amer-Exte-Regular-Italic | self-hosted | 400 | normal |
| Amer-Exte-Medium | self-hosted | 400 | normal |
| Amer-Exte-Medium-Italic | self-hosted | 400 | normal |
| Amer-Exte-Bold | self-hosted | 400 | normal |
| Amer-Exte-Bold-Italic | self-hosted | 400 | normal |
| Amer-Exte-Black | self-hosted | 400 | normal |
| Amer-Exte-Black-Italic | self-hosted | 400 | normal |
| Amer-Expa-ULight | self-hosted | 400 | normal |
| Amer-Expa-ULight-Italic | self-hosted | 400 | normal |
| Amer-Expa-Thin | self-hosted | 400 | normal |
| Amer-Expa-Thin-Italic | self-hosted | 400 | normal |
| Amer-Expa-Light | self-hosted | 400 | normal |
| Amer-Expa-Light-Italic | self-hosted | 400 | normal |
| Amer-Expa-Regular | self-hosted | 400 | normal |
| Amer-Expa-Regular-Italic | self-hosted | 400 | normal |
| Amer-Expa-Medium | self-hosted | 400 | normal |
| Amer-Expa-Medium-Italic | self-hosted | 400 | normal |
| Amer-Expa-Bold | self-hosted | 400 | normal |
| Amer-Expa-Bold-Italic | self-hosted | 400 | normal |
| Amer-Expa-Black | self-hosted | 400 | normal |
| Amer-Expa-Black-Italic | self-hosted | 400 | normal |
| Amer-Mono-ULight | self-hosted | 400 | normal |
| Amer-Mono-ULight-Italic | self-hosted | 400 | normal |
| Amer-Mono-Thin | self-hosted | 400 | normal |
| Amer-Mono-Thin-Italic | self-hosted | 400 | normal |
| Amer-Mono-Light | self-hosted | 400 | normal |
| Amer-Mono-Light-Italic | self-hosted | 400 | normal |
| Amer-Mono-Regular | self-hosted | 400 | normal |
| Amer-Mono-Regular-Italic | self-hosted | 400 | normal |
| Amer-Mono-Medium | self-hosted | 400 | normal |
| Amer-Mono-Medium-Italic | self-hosted | 400 | normal |
| Amer-Mono-Bold | self-hosted | 400 | normal |
| Amer-Mono-Bold-Italic | self-hosted | 400 | normal |
| Amer-Mono-Black | self-hosted | 400 | normal |
| Amer-Mono-Black-Italic | self-hosted | 400 | normal |
| Amer-Arabic-ULight | self-hosted | 400 | normal |
| Amer-Arabic-Thin | self-hosted | 400 | normal |
| Amer-Arabic-Light | self-hosted | 400 | normal |
| Amer-Arabic-Regular | self-hosted | 400 | normal |
| Amer-Arabic-Medium | self-hosted | 400 | normal |
| Amer-Arabic-Bold | self-hosted | 400 | normal |
| Amer-Arabic-Black | self-hosted | 400 | normal |
| Amer-Devanagari-ULight | self-hosted | 400 | normal |
| Amer-Devanagari-Thin | self-hosted | 400 | normal |
| Amer-Devanagari-Light | self-hosted | 400 | normal |
| Amer-Devanagari-Regular | self-hosted | 400 | normal |
| Amer-Devanagari-Medium | self-hosted | 400 | normal |
| Amer-Devanagari-Bold | self-hosted | 400 | normal |
| Amer-Devanagari-Black | self-hosted | 400 | normal |
| Amer-Korean-ULight | self-hosted | 400 | normal |
| Amer-Korean-Thin | self-hosted | 400 | normal |
| Amer-Korean-Light | self-hosted | 400 | normal |
| Amer-Korean-Regular | self-hosted | 400 | normal |
| Amer-Korean-Medium | self-hosted | 400 | normal |
| Amer-Korean-Bold | self-hosted | 400 | normal |
| Amer-Korean-Black | self-hosted | 400 | normal |
| Amer-Hebrew-ULight | self-hosted | 400 | normal |
| Amer-Hebrew-Thin | self-hosted | 400 | normal |
| Amer-Hebrew-Light | self-hosted | 400 | normal |
| Amer-Hebrew-Regular | self-hosted | 400 | normal |
| Amer-Hebrew-Medium | self-hosted | 400 | normal |
| Amer-Hebrew-Bold | self-hosted | 400 | normal |
| Amer-Hebrew-Black | self-hosted | 400 | normal |
| Amer-Thai-Looped-ULight | self-hosted | 400 | normal |
| Amer-Thai-Looped-Thin | self-hosted | 400 | normal |
| Amer-Thai-Looped-Light | self-hosted | 400 | normal |
| Amer-Thai-Looped-Regular | self-hosted | 400 | normal |
| Amer-Thai-Looped-Medium | self-hosted | 400 | normal |
| Amer-Thai-Looped-Bold | self-hosted | 400 | normal |
| Amer-Thai-Looped-Black | self-hosted | 400 | normal |
| Amer-Thai-Loopless-ULight | self-hosted | 400 | normal |
| Amer-Thai-Loopless-Thin | self-hosted | 400 | normal |
| Amer-Thai-Loopless-Light | self-hosted | 400 | normal |
| Amer-Thai-Loopless-Regular | self-hosted | 400 | normal |
| Amer-Thai-Loopless-Medium | self-hosted | 400 | normal |
| Amer-Thai-Loopless-Bold | self-hosted | 400 | normal |
| Amer-Thai-Loopless-Black | self-hosted | 400 | normal |
| GT-Pressura-Standard-Light | self-hosted | 400 | normal |
| GT-Pressura-Standard-Light-Italic | self-hosted | 400 | normal |
| GT-Pressura-Standard-Text | self-hosted | 400 | normal |
| GT-Pressura-Standard-Text-Italic | self-hosted | 400 | normal |
| GT-Pressura-Standard-Regular | self-hosted | 400 | normal |
| GT-Pressura-Standard-Regular-Italic | self-hosted | 400 | normal |
| GT-Pressura-Standard-Medium | self-hosted | 400 | normal |
| GT-Pressura-Standard-Medium-Italic | self-hosted | 400 | normal |
| GT-Pressura-Standard-Bold | self-hosted | 400 | normal |
| GT-Pressura-Standard-Bold-Italic | self-hosted | 400 | normal |
| GT-Pressura-Standard-Black | self-hosted | 400 | normal |
| GT-Pressura-Standard-Black-Italic | self-hosted | 400 | normal |
| GT-Pressura-Mono-Light | self-hosted | 400 | normal |
| GT-Pressura-Mono-Light-Italic | self-hosted | 400 | normal |
| GT-Pressura-Mono-Text | self-hosted | 400 | normal |
| GT-Pressura-Mono-Text-Italic | self-hosted | 400 | normal |
| GT-Pressura-Mono-Regular | self-hosted | 400 | normal |
| GT-Pressura-Mono-Regular-Italic | self-hosted | 400 | normal |
| GT-Pressura-Mono-Medium | self-hosted | 400 | normal |
| GT-Pressura-Mono-Medium-Italic | self-hosted | 400 | normal |
| GT-Pressura-Mono-Bold | self-hosted | 400 | normal |
| GT-Pressura-Mono-Bold-Italic | self-hosted | 400 | normal |
| GT-Pressura-Mono-Black | self-hosted | 400 | normal |
| GT-Pressura-Mono-Black-Italic | self-hosted | 400 | normal |
| GT-Pressura-Extended-Light | self-hosted | 400 | normal |
| GT-Pressura-Extended-Light-Italic | self-hosted | 400 | normal |
| GT-Pressura-Extended-Text | self-hosted | 400 | normal |
| GT-Pressura-Extended-Text-Italic | self-hosted | 400 | normal |
| GT-Pressura-Extended-Regular | self-hosted | 400 | normal |
| GT-Pressura-Extended-Regular-Italic | self-hosted | 400 | normal |
| GT-Pressura-Extended-Medium | self-hosted | 400 | normal |
| GT-Pressura-Extended-Medium-Italic | self-hosted | 400 | normal |
| GT-Pressura-Extended-Bold | self-hosted | 400 | normal |
| GT-Pressura-Extended-Bold-Italic | self-hosted | 400 | normal |
| GT-Pressura-Extended-Black | self-hosted | 400 | normal |
| GT-Pressura-Extended-Black-Italic | self-hosted | 400 | normal |
| Planar-Retalic-45-Thin | self-hosted | 400 | normal |
| Planar-Retalic-45-Light | self-hosted | 400 | normal |
| Planar-Retalic-45-Regular | self-hosted | 400 | normal |
| Planar-Retalic-45-Medium | self-hosted | 400 | normal |
| Planar-Retalic-45-Bold | self-hosted | 400 | normal |
| Planar-Retalic-45-Black | self-hosted | 400 | normal |
| Planar-Retalic-30-Thin | self-hosted | 400 | normal |
| Planar-Retalic-30-Light | self-hosted | 400 | normal |
| Planar-Retalic-30-Regular | self-hosted | 400 | normal |
| Planar-Retalic-30-Medium | self-hosted | 400 | normal |
| Planar-Retalic-30-Bold | self-hosted | 400 | normal |
| Planar-Retalic-30-Black | self-hosted | 400 | normal |
| Planar-Retalic-15-Thin | self-hosted | 400 | normal |
| Planar-Retalic-15-Light | self-hosted | 400 | normal |
| Planar-Retalic-15-Regular | self-hosted | 400 | normal |
| Planar-Retalic-15-Medium | self-hosted | 400 | normal |
| Planar-Retalic-15-Bold | self-hosted | 400 | normal |
| Planar-Retalic-15-Black | self-hosted | 400 | normal |
| Planar-Thin | self-hosted | 400 | normal |
| Planar-Light | self-hosted | 400 | normal |
| Planar-Regular | self-hosted | 400 | normal |
| Planar-Medium | self-hosted | 400 | normal |
| Planar-Bold | self-hosted | 400 | normal |
| Planar-Black | self-hosted | 400 | normal |
| Planar-Italic-15-Thin | self-hosted | 400 | normal |
| Planar-Italic-15-Light | self-hosted | 400 | normal |
| Planar-Italic-15-Regular | self-hosted | 400 | normal |
| Planar-Italic-15-Medium | self-hosted | 400 | normal |
| Planar-Italic-15-Bold | self-hosted | 400 | normal |
| Planar-Italic-15-Black | self-hosted | 400 | normal |
| Planar-Italic-30-Thin | self-hosted | 400 | normal |
| Planar-Italic-30-Light | self-hosted | 400 | normal |
| Planar-Italic-30-Regular | self-hosted | 400 | normal |
| Planar-Italic-30-Medium | self-hosted | 400 | normal |
| Planar-Italic-30-Bold | self-hosted | 400 | normal |
| Planar-Italic-30-Black | self-hosted | 400 | normal |
| Planar-Italic-45-Thin | self-hosted | 400 | normal |
| Planar-Italic-45-Light | self-hosted | 400 | normal |
| Planar-Italic-45-Regular | self-hosted | 400 | normal |
| Planar-Italic-45-Medium | self-hosted | 400 | normal |
| Planar-Italic-45-Bold | self-hosted | 400 | normal |
| Planar-Italic-45-Black | self-hosted | 400 | normal |
| Ultra-Standard-Thin | self-hosted | 400 | normal |
| Ultra-Standard-Thin-Italic | self-hosted | 400 | normal |
| Ultra-Standard-Light | self-hosted | 400 | normal |
| Ultra-Standard-Light-Italic | self-hosted | 400 | normal |
| Ultra-Standard-Regular | self-hosted | 400 | normal |
| Ultra-Standard-Regular-Italic | self-hosted | 400 | normal |
| Ultra-Standard-Bold | self-hosted | 400 | normal |
| Ultra-Standard-Bold-Italic | self-hosted | 400 | normal |
| Ultra-Standard-Black | self-hosted | 400 | normal |
| Ultra-Standard-Black-Italic | self-hosted | 400 | normal |
| Ultra-Standard-Ultra | self-hosted | 400 | normal |
| Ultra-Median-Thin | self-hosted | 400 | normal |
| Ultra-Median-Thin-Italic | self-hosted | 400 | normal |
| Ultra-Median-Light | self-hosted | 400 | normal |
| Ultra-Median-Light-Italic | self-hosted | 400 | normal |
| Ultra-Median-Regular | self-hosted | 400 | normal |
| Ultra-Median-Regular-Italic | self-hosted | 400 | normal |
| Ultra-Median-Bold | self-hosted | 400 | normal |
| Ultra-Median-Bold-Italic | self-hosted | 400 | normal |
| Ultra-Median-Black | self-hosted | 400 | normal |
| Ultra-Median-Black-Italic | self-hosted | 400 | normal |
| Ultra-Median-Ultra | self-hosted | 400 | normal |
| Ultra-Fine-Thin | self-hosted | 400 | normal |
| Ultra-Fine-Thin-Italic | self-hosted | 400 | normal |
| Ultra-Fine-Light | self-hosted | 400 | normal |
| Ultra-Fine-Light-Italic | self-hosted | 400 | normal |
| Ultra-Fine-Regular | self-hosted | 400 | normal |
| Ultra-Fine-Regular-Italic | self-hosted | 400 | normal |
| Ultra-Fine-Bold | self-hosted | 400 | normal |
| Ultra-Fine-Bold-Italic | self-hosted | 400 | normal |
| Ultra-Fine-Black | self-hosted | 400 | normal |
| Ultra-Fine-Black-Italic | self-hosted | 400 | normal |
| Ultra-Fine-Ultra | self-hosted | 400 | normal |
| Maru-Light | self-hosted | 400 | normal |
| Maru-Light-Oblique | self-hosted | 400 | normal |
| Maru-Regular | self-hosted | 400 | normal |
| Maru-Regular-Oblique | self-hosted | 400 | normal |
| Maru-Medium | self-hosted | 400 | normal |
| Maru-Medium-Oblique | self-hosted | 400 | normal |
| Maru-Bold | self-hosted | 400 | normal |
| Maru-Bold-Oblique | self-hosted | 400 | normal |
| Maru-Black | self-hosted | 400 | normal |
| Maru-Black-Oblique | self-hosted | 400 | normal |
| Maru-Mono-Light | self-hosted | 400 | normal |
| Maru-Mono-Light-Oblique | self-hosted | 400 | normal |
| Maru-Mono-Regular | self-hosted | 400 | normal |
| Maru-Mono-Regular-Oblique | self-hosted | 400 | normal |
| Maru-Mono-Medium | self-hosted | 400 | normal |
| Maru-Mono-Medium-Oblique | self-hosted | 400 | normal |
| Maru-Mono-Bold | self-hosted | 400 | normal |
| Maru-Mono-Bold-Oblique | self-hosted | 400 | normal |
| Maru-Mono-Black | self-hosted | 400 | normal |
| Maru-Mono-Black-Oblique | self-hosted | 400 | normal |
| Maru-Emoji-BW | self-hosted | 400 | normal |
| Maru-Emoji-Color | self-hosted | 400 | normal |
| Maru-Mega-Mini | self-hosted | 400 | normal |
| Maru-Mega-Midi | self-hosted | 400 | normal |
| Maru-Mega-Maxi | self-hosted | 400 | normal |
| Flex-X-Comp-Lazer | self-hosted | 400 | normal |
| Flex-X-Comp-Lazer-Italic | self-hosted | 400 | normal |
| Flex-X-Comp-Thin | self-hosted | 400 | normal |
| Flex-X-Comp-Thin-Italic | self-hosted | 400 | normal |
| Flex-X-Comp-Light | self-hosted | 400 | normal |
| Flex-X-Comp-Light-Italic | self-hosted | 400 | normal |
| Flex-X-Comp-Regular | self-hosted | 400 | normal |
| Flex-X-Comp-Regular-Italic | self-hosted | 400 | normal |
| Flex-X-Comp-Medium | self-hosted | 400 | normal |
| Flex-X-Comp-Medium-Italic | self-hosted | 400 | normal |
| Flex-X-Comp-Bold | self-hosted | 400 | normal |
| Flex-X-Comp-Bold-Italic | self-hosted | 400 | normal |
| Flex-X-Comp-Black | self-hosted | 400 | normal |
| Flex-X-Comp-Black-Italic | self-hosted | 400 | normal |
| Flex-Comp-Lazer | self-hosted | 400 | normal |
| Flex-Comp-Lazer-Italic | self-hosted | 400 | normal |
| Flex-Comp-Thin | self-hosted | 400 | normal |
| Flex-Comp-Thin-Italic | self-hosted | 400 | normal |
| Flex-Comp-Light | self-hosted | 400 | normal |
| Flex-Comp-Light-Italic | self-hosted | 400 | normal |
| Flex-Comp-Regular | self-hosted | 400 | normal |
| Flex-Comp-Regular-Italic | self-hosted | 400 | normal |
| Flex-Comp-Medium | self-hosted | 400 | normal |
| Flex-Comp-Medium-Italic | self-hosted | 400 | normal |
| Flex-Comp-Bold | self-hosted | 400 | normal |
| Flex-Comp-Bold-Italic | self-hosted | 400 | normal |
| Flex-Comp-Black | self-hosted | 400 | normal |
| Flex-Comp-Black-Italic | self-hosted | 400 | normal |
| Flex-Con-Lazer | self-hosted | 400 | normal |
| Flex-Con-Lazer-Italic | self-hosted | 400 | normal |
| Flex-Con-Thin | self-hosted | 400 | normal |
| Flex-Con-Thin-Italic | self-hosted | 400 | normal |
| Flex-Con-Light | self-hosted | 400 | normal |
| Flex-Con-Light-Italic | self-hosted | 400 | normal |
| Flex-Con-Regular | self-hosted | 400 | normal |
| Flex-Con-Regular-Italic | self-hosted | 400 | normal |
| Flex-Con-Medium | self-hosted | 400 | normal |
| Flex-Con-Medium-Italic | self-hosted | 400 | normal |
| Flex-Con-Bold | self-hosted | 400 | normal |
| Flex-Con-Bold-Italic | self-hosted | 400 | normal |
| Flex-Con-Black | self-hosted | 400 | normal |
| Flex-Con-Black-Italic | self-hosted | 400 | normal |
| Flex-Stan-Lazer | self-hosted | 400 | normal |
| Flex-Stan-Lazer-Italic | self-hosted | 400 | normal |
| Flex-Stan-Thin | self-hosted | 400 | normal |
| Flex-Stan-Thin-Italic | self-hosted | 400 | normal |
| Flex-Stan-Light | self-hosted | 400 | normal |
| Flex-Stan-Light-Italic | self-hosted | 400 | normal |
| Flex-Stan-Regular | self-hosted | 400 | normal |
| Flex-Stan-Regular-Italic | self-hosted | 400 | normal |
| Flex-Stan-Medium | self-hosted | 400 | normal |
| Flex-Stan-Medium-Italic | self-hosted | 400 | normal |
| Flex-Stan-Bold | self-hosted | 400 | normal |
| Flex-Stan-Bold-Italic | self-hosted | 400 | normal |
| Flex-Stan-Black | self-hosted | 400 | normal |
| Flex-Stan-Black-Italic | self-hosted | 400 | normal |
| Flex-Ext-Lazer | self-hosted | 400 | normal |
| Flex-Ext-Lazer-Italic | self-hosted | 400 | normal |
| Flex-Ext-Thin | self-hosted | 400 | normal |
| Flex-Ext-Thin-Italic | self-hosted | 400 | normal |
| Flex-Ext-Light | self-hosted | 400 | normal |
| Flex-Ext-Light-Italic | self-hosted | 400 | normal |
| Flex-Ext-Regular | self-hosted | 400 | normal |
| Flex-Ext-Regular-Italic | self-hosted | 400 | normal |
| Flex-Ext-Medium | self-hosted | 400 | normal |
| Flex-Ext-Medium-Italic | self-hosted | 400 | normal |
| Flex-Ext-Bold | self-hosted | 400 | normal |
| Flex-Ext-Bold-Italic | self-hosted | 400 | normal |
| Flex-Ext-Black | self-hosted | 400 | normal |
| Flex-Ext-Black-Italic | self-hosted | 400 | normal |
| Flex-Exp-Lazer | self-hosted | 400 | normal |
| Flex-Exp-Lazer-Italic | self-hosted | 400 | normal |
| Flex-Exp-Thin | self-hosted | 400 | normal |
| Flex-Exp-Thin-Italic | self-hosted | 400 | normal |
| Flex-Exp-Light | self-hosted | 400 | normal |
| Flex-Exp-Light-Italic | self-hosted | 400 | normal |
| Flex-Exp-Regular | self-hosted | 400 | normal |
| Flex-Exp-Regular-Italic | self-hosted | 400 | normal |
| Flex-Exp-Medium | self-hosted | 400 | normal |
| Flex-Exp-Medium-Italic | self-hosted | 400 | normal |
| Flex-Exp-Bold | self-hosted | 400 | normal |
| Flex-Exp-Bold-Italic | self-hosted | 400 | normal |
| Flex-Exp-Black | self-hosted | 400 | normal |
| Flex-Exp-Black-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Lazer | self-hosted | 400 | normal |
| Flex-X-Exp-Lazer-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Thin | self-hosted | 400 | normal |
| Flex-X-Exp-Thin-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Light | self-hosted | 400 | normal |
| Flex-X-Exp-Light-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Regular | self-hosted | 400 | normal |
| Flex-X-Exp-Regular-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Medium | self-hosted | 400 | normal |
| Flex-X-Exp-Medium-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Bold | self-hosted | 400 | normal |
| Flex-X-Exp-Bold-Italic | self-hosted | 400 | normal |
| Flex-X-Exp-Black | self-hosted | 400 | normal |
| Flex-X-Exp-Black-Italic | self-hosted | 400 | normal |
| Flex-Mono-Lazer | self-hosted | 400 | normal |
| Flex-Mono-Lazer-Italic | self-hosted | 400 | normal |
| Flex-Mono-Thin | self-hosted | 400 | normal |
| Flex-Mono-Thin-Italic | self-hosted | 400 | normal |
| Flex-Mono-Light | self-hosted | 400 | normal |
| Flex-Mono-Light-Italic | self-hosted | 400 | normal |
| Flex-Mono-Regular | self-hosted | 400 | normal |
| Flex-Mono-Regular-Italic | self-hosted | 400 | normal |
| Flex-Mono-Medium | self-hosted | 400 | normal |
| Flex-Mono-Medium-Italic | self-hosted | 400 | normal |
| Flex-Mono-Bold | self-hosted | 400 | normal |
| Flex-Mono-Bold-Italic | self-hosted | 400 | normal |
| Flex-Mono-Black | self-hosted | 400 | normal |
| Flex-Mono-Black-Italic | self-hosted | 400 | normal |
| Ee-Te-ULight | self-hosted | 400 | normal |
| Ee-Te-ULight-Italic | self-hosted | 400 | normal |
| Ee-Te-Thin | self-hosted | 400 | normal |
| Ee-Te-Thin-Italic | self-hosted | 400 | normal |
| Ee-Te-Light | self-hosted | 400 | normal |
| Ee-Te-Light-Italic | self-hosted | 400 | normal |
| Ee-Te-Book | self-hosted | 400 | normal |
| Ee-Te-Book-Italic | self-hosted | 400 | normal |
| Ee-Te-Regular | self-hosted | 400 | normal |
| Ee-Te-Regular-Italic | self-hosted | 400 | normal |
| Ee-Te-Medium | self-hosted | 400 | normal |
| Ee-Te-Medium-Italic | self-hosted | 400 | normal |
| Ee-Te-Bold | self-hosted | 400 | normal |
| Ee-Te-Bold-Italic | self-hosted | 400 | normal |
| Ee-Di-ULight | self-hosted | 400 | normal |
| Ee-Di-ULight-Italic | self-hosted | 400 | normal |
| Ee-Di-Thin | self-hosted | 400 | normal |
| Ee-Di-Thin-Italic | self-hosted | 400 | normal |
| Ee-Di-Light | self-hosted | 400 | normal |
| Ee-Di-Light-Italic | self-hosted | 400 | normal |
| Ee-Di-Regular | self-hosted | 400 | normal |
| Ee-Di-Regular-Italic | self-hosted | 400 | normal |
| Ee-Di-Medium | self-hosted | 400 | normal |
| Ee-Di-Medium-Italic | self-hosted | 400 | normal |
| Ee-Di-Bold | self-hosted | 400 | normal |
| Ee-Di-Bold-Italic | self-hosted | 400 | normal |
| Ee-Di-UBold | self-hosted | 400 | normal |
| Ee-Di-UBold-Italic | self-hosted | 400 | normal |
| GT-Cinetype-Light | self-hosted | 400 | normal |
| GT-Cinetype-Light-Italic | self-hosted | 400 | normal |
| GT-Cinetype-Regular | self-hosted | 400 | normal |
| GT-Cinetype-Regular-Italic | self-hosted | 400 | normal |
| GT-Cinetype-Bold | self-hosted | 400 | normal |
| GT-Cinetype-Bold-Italic | self-hosted | 400 | normal |
| GT-Cinetype-Mono | self-hosted | 400 | normal |
| GT-Haptik-Lazer | self-hosted | 400 | normal |
| GT-Haptik-Lazer-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Lazer-Rotalic | self-hosted | 400 | normal |
| GT-Haptik-Thin | self-hosted | 400 | normal |
| GT-Haptik-Thin-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Thin-Rotalic | self-hosted | 400 | normal |
| GT-Haptik-Light | self-hosted | 400 | normal |
| GT-Haptik-Light-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Light-Rotalic | self-hosted | 400 | normal |
| GT-Haptik-Regular | self-hosted | 400 | normal |
| GT-Haptik-Regular-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Regular-Rotalic | self-hosted | 400 | normal |
| GT-Haptik-Medium | self-hosted | 400 | normal |
| GT-Haptik-Medium-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Medium-Rotalic | self-hosted | 400 | normal |
| GT-Haptik-Bold | self-hosted | 400 | normal |
| GT-Haptik-Bold-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Bold-Rotalic | self-hosted | 400 | normal |
| GT-Haptik-Black | self-hosted | 400 | normal |
| GT-Haptik-Black-Oblique | self-hosted | 400 | normal |
| GT-Haptik-Black-Rotalic | self-hosted | 400 | normal |
| GT-Sectra-Book | self-hosted | 400 | normal |
| GT-Sectra-Book-Italic | self-hosted | 400 | normal |
| GT-Sectra-Regular | self-hosted | 400 | normal |
| GT-Sectra-Regular-Italic | self-hosted | 400 | normal |
| GT-Sectra-Medium | self-hosted | 400 | normal |
| GT-Sectra-Medium-Italic | self-hosted | 400 | normal |
| GT-Sectra-Bold | self-hosted | 400 | normal |
| GT-Sectra-Bold-Italic | self-hosted | 400 | normal |
| GT-Sectra-Black | self-hosted | 400 | normal |
| GT-Sectra-Black-Italic | self-hosted | 400 | normal |
| GT-Sectra-Fine-Book | self-hosted | 400 | normal |
| GT-Sectra-Fine-Book-Italic | self-hosted | 400 | normal |
| GT-Sectra-Fine-Regular | self-hosted | 400 | normal |
| GT-Sectra-Fine-Regular-Italic | self-hosted | 400 | normal |
| GT-Sectra-Fine-Medium | self-hosted | 400 | normal |
| GT-Sectra-Fine-Medium-Italic | self-hosted | 400 | normal |
| GT-Sectra-Fine-Bold | self-hosted | 400 | normal |
| GT-Sectra-Fine-Bold-Italic | self-hosted | 400 | normal |
| GT-Sectra-Fine-Black | self-hosted | 400 | normal |
| GT-Sectra-Fine-Black-Italic | self-hosted | 400 | normal |
| GT-Sectra-Display-Light | self-hosted | 400 | normal |
| GT-Sectra-Display-Light-Italic | self-hosted | 400 | normal |
| GT-Sectra-Display-Regular | self-hosted | 400 | normal |
| GT-Sectra-Display-Reg-It | self-hosted | 400 | normal |
| GT-Sectra-Display-Medium | self-hosted | 400 | normal |
| GT-Sectra-Display-Medium-Italic | self-hosted | 400 | normal |
| GT-Sectra-Display-Bold | self-hosted | 400 | normal |
| GT-Sectra-Display-Bold-Italic | self-hosted | 400 | normal |
| GT-Sectra-Display-Super | self-hosted | 400 | normal |
| GT-Sectra-Display-Super-Italic | self-hosted | 400 | normal |
| GT-Walsheim-Ultra-Light | self-hosted | 400 | normal |
| GT-Walsheim-Ultra-Light-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Thin | self-hosted | 400 | normal |
| GT-Walsheim-Thin-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Light | self-hosted | 400 | normal |
| GT-Walsheim-Light-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Regular | self-hosted | 400 | normal |
| GT-Walsheim-Regular-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Medium | self-hosted | 400 | normal |
| GT-Walsheim-Medium-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Bold | self-hosted | 400 | normal |
| GT-Walsheim-Bold-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Black | self-hosted | 400 | normal |
| GT-Walsheim-Black-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Ultra-Bold | self-hosted | 400 | normal |
| GT-Walsheim-Ultra-Bold-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Ultra-Light | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Ultra-Light-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Thin | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Thin-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Light | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Light-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Regular | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Regular-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Medium | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Medium-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Bold | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Bold-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Black | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Black-Oblique | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Ultra-Bold | self-hosted | 400 | normal |
| GT-Walsheim-Condensed-Ultra-Bold-Oblique | self-hosted | 400 | normal |
| GT-Super-Text-Book | self-hosted | 400 | normal |
| GT-Super-Text-Book-Italic | self-hosted | 400 | normal |
| GT-Super-Text-Regular | self-hosted | 400 | normal |
| GT-Super-Text-Regular-Italic | self-hosted | 400 | normal |
| GT-Super-Text-Medium | self-hosted | 400 | normal |
| GT-Super-Text-Medium-Italic | self-hosted | 400 | normal |
| GT-Super-Text-Bold | self-hosted | 400 | normal |
| GT-Super-Text-Bold-Italic | self-hosted | 400 | normal |
| GT-Super-Text-Black | self-hosted | 400 | normal |
| GT-Super-Text-Black-Italic | self-hosted | 400 | normal |
| GT-Super-Display-Light | self-hosted | 400 | normal |
| GT-Super-Display-Light-Italic | self-hosted | 400 | normal |
| GT-Super-Display-Regular | self-hosted | 400 | normal |
| GT-Super-Display-Regular-Italic | self-hosted | 400 | normal |
| GT-Super-Display-Medium | self-hosted | 400 | normal |
| GT-Super-Display-Medium-Italic | self-hosted | 400 | normal |
| GT-Super-Display-Bold | self-hosted | 400 | normal |
| GT-Super-Display-Bold-Italic | self-hosted | 400 | normal |
| GT-Super-Display-Super | self-hosted | 400 | normal |
| GT-Super-Display-Super-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Ultra-Light | self-hosted | 400 | normal |
| GT-Zirkon-Ultra-Light-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Thin | self-hosted | 400 | normal |
| GT-Zirkon-Thin-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Light | self-hosted | 400 | normal |
| GT-Zirkon-Light-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Book | self-hosted | 400 | normal |
| GT-Zirkon-Book-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Regular | self-hosted | 400 | normal |
| GT-Zirkon-Regular-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Medium | self-hosted | 400 | normal |
| GT-Zirkon-Medium-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Bold | self-hosted | 400 | normal |
| GT-Zirkon-Bold-Italic | self-hosted | 400 | normal |
| GT-Zirkon-Black | self-hosted | 400 | normal |
| GT-Zirkon-Black-Italic | self-hosted | 400 | normal |
| Alp-Con-Thin | self-hosted | 400 | normal |
| Alp-Con-Thin-Italic | self-hosted | 400 | normal |
| Alp-Con-Light | self-hosted | 400 | normal |
| Alp-Con-Light-Italic | self-hosted | 400 | normal |
| Alp-Con-Regular | self-hosted | 400 | normal |
| Alp-Con-Regular-Italic | self-hosted | 400 | normal |
| Alp-Con-Medium | self-hosted | 400 | normal |
| Alp-Con-Medium-Italic | self-hosted | 400 | normal |
| Alp-Con-Bold | self-hosted | 400 | normal |
| Alp-Con-Bold-Italic | self-hosted | 400 | normal |
| Alp-Sta-Thin | self-hosted | 400 | normal |
| Alp-Sta-Thin-Italic | self-hosted | 400 | normal |
| Alp-Sta-Light | self-hosted | 400 | normal |
| Alp-Sta-Light-Italic | self-hosted | 400 | normal |
| Alp-Sta-Regular | self-hosted | 400 | normal |
| Alp-Sta-Regular-Italic | self-hosted | 400 | normal |
| Alp-Sta-Medium | self-hosted | 400 | normal |
| Alp-Sta-Medium-Italic | self-hosted | 400 | normal |
| Alp-Sta-Bold | self-hosted | 400 | normal |
| Alp-Sta-Bold-Italic | self-hosted | 400 | normal |
| Alp-Ext-Thin | self-hosted | 400 | normal |
| Alp-Ext-Thin-Italic | self-hosted | 400 | normal |
| Alp-Ext-Light | self-hosted | 400 | normal |
| Alp-Ext-Light-Italic | self-hosted | 400 | normal |
| Alp-Ext-Regular | self-hosted | 400 | normal |
| Alp-Ext-Regular-Italic | self-hosted | 400 | normal |
| Alp-Ext-Medium | self-hosted | 400 | normal |
| Alp-Ext-Medium-Italic | self-hosted | 400 | normal |
| Alp-Ext-Bold | self-hosted | 400 | normal |
| Alp-Ext-Bold-Italic | self-hosted | 400 | normal |
| Alp-Fine-Con-Thin | self-hosted | 400 | normal |
| Alp-Fine-Con-Thin-Italic | self-hosted | 400 | normal |
| Alp-Fine-Con-Light | self-hosted | 400 | normal |
| Alp-Fine-Con-Light-Italic | self-hosted | 400 | normal |
| Alp-Fine-Con-Regular | self-hosted | 400 | normal |
| Alp-Fine-Con-Regular-Italic | self-hosted | 400 | normal |
| Alp-Fine-Con-Medium | self-hosted | 400 | normal |
| Alp-Fine-Con-Medium-Italic | self-hosted | 400 | normal |
| Alp-Fine-Con-Bold | self-hosted | 400 | normal |
| Alp-Fine-Con-Bold-Italic | self-hosted | 400 | normal |
| Alp-Fine-Sta-Thin | self-hosted | 400 | normal |
| Alp-Fine-Sta-Thin-Italic | self-hosted | 400 | normal |
| Alp-Fine-Sta-Light | self-hosted | 400 | normal |
| Alp-Fine-Sta-Light-Italic | self-hosted | 400 | normal |
| Alp-Fine-Sta-Regular | self-hosted | 400 | normal |
| Alp-Fine-Sta-Regular-Italic | self-hosted | 400 | normal |
| Alp-Fine-Sta-Medium | self-hosted | 400 | normal |
| Alp-Fine-Sta-Medium-Italic | self-hosted | 400 | normal |
| Alp-Fine-Sta-Bold | self-hosted | 400 | normal |
| Alp-Fine-Sta-Bold-Italic | self-hosted | 400 | normal |
| Alp-Fine-Ext-Thin | self-hosted | 400 | normal |
| Alp-Fine-Ext-Thin-Italic | self-hosted | 400 | normal |
| Alp-Fine-Ext-Light | self-hosted | 400 | normal |
| Alp-Fine-Ext-Light-Italic | self-hosted | 400 | normal |
| Alp-Fine-Ext-Regular | self-hosted | 400 | normal |
| Alp-Fine-Ext-Regular-Italic | self-hosted | 400 | normal |
| Alp-Fine-Ext-Medium | self-hosted | 400 | normal |
| Alp-Fine-Ext-Medium-Italic | self-hosted | 400 | normal |
| Alp-Fine-Ext-Bold | self-hosted | 400 | normal |
| Alp-Fine-Ext-Bold-Italic | self-hosted | 400 | normal |
| Alp-Tpwr-Thin | self-hosted | 400 | normal |
| Alp-Tpwr-Thin-Italic | self-hosted | 400 | normal |
| Alp-Tpwr-Light | self-hosted | 400 | normal |
| Alp-Tpwr-Light-Italic | self-hosted | 400 | normal |
| Alp-Tpwr-Regular | self-hosted | 400 | normal |
| Alp-Tpwr-Regular-Italic | self-hosted | 400 | normal |
| Alp-Tpwr-Medium | self-hosted | 400 | normal |
| Alp-Tpwr-Medium-Italic | self-hosted | 400 | normal |
| Alp-Tpwr-Bold | self-hosted | 400 | normal |
| Alp-Tpwr-Bold-Italic | self-hosted | 400 | normal |
| Alp-Tpwr-Black | self-hosted | 400 | normal |
| Alp-Tpwr-Black-Italic | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 6 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 4 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 2 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (9x), 2:1 (3x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `md` | `300ms` | 300 |

### Easing Families

- **ease-in-out** (77 uses) — `ease`

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **download** (1)

### Button Copy Patterns

- "download trial fonts" (1×)

### Sample Headings

> Grilli Type
> Grilli Type

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Grilli Type offers original retail and custom typefaces with a contemporary aesthetic in the Swiss tradition.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): feature-grid → nav → feature-grid → content → feature-grid → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | feature-grid | Grilli Type | 0.8 |
| 1 | nav | — | 0.9 |
| 2 | feature-grid | — | 0.8 |
| 3 | content | — | 0.3 |
| 4 | feature-grid | — | 0.8 |
| 5 | footer | Grilli Type | 0.95 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 5px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.181)
**Counts:** total 12, svg 0, icon 0, screenshot-like 0, photo-like 2
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 172 × 44 | `screenshots/button-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `GT-Corporate-Web` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
