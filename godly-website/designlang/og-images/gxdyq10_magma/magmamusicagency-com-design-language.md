# Design Language: Magma

> Extracted from `https://www.magmamusicagency.com/` on July 5, 2026
> 662 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 1226 |
| `#a6a6a6` | hsl(0, 0%, 65%) | 106 |
| `#505050` | hsl(0, 0%, 31%) | 13 |
| `#000000` | hsl(0, 0%, 0%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#ffffff`

### Text Colors

Text color palette: `#ffffff`, `#a6a6a6`, `#505050`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 1226 |
| `#a6a6a6` | text, border | 106 |
| `#505050` | background, text, border | 13 |
| `#000000` | background | 1 |

## Typography

### Font Families

- **franklin-gothic-urw-cond** — used for body (535 elements)
- **area-normal** — used for all (52 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 56px | 3.5rem | 400 | 56px | normal | span |
| 20px | 1.25rem | 400 | 25px | 0.8px | p, br, a |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, title |
| 12px | 0.75rem | 400 | 15px | 0.48px | div, ul, li, p |
| 10px | 0.625rem | 400 | 10px | 0.2px | a, button, svg, path |

### Heading Scale

```css
h3 { font-size: 10px; font-weight: 400; line-height: 10px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 400; line-height: 15px; }
```

### Font Weights in Use

`400` (610x), `700` (52x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-12 | 12px | 0.75rem |
| spacing-150 | 150px | 9.375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| lg | 14px | 7 |

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--tw-bg-opacity: 1;
--tw-ring-offset-width: 0px;
--tw-ring-inset: ;
--tw-border-spacing-x: 0;
--tw-shadow-colored: 0 0 #0000;
--tw-border-spacing-y: 0;
--tw-ring-color: #3b82f680;
--tw-ring-offset-color: #fff;
```

### Spacing

```css
--tw-contain-size: ;
--tw-numeric-spacing: ;
```

### Typography

```css
--tw-text-opacity: 1;
```

### Shadows

```css
--tw-shadow: 0 0 #0000;
--tw-drop-shadow: ;
```

### Other

```css
--tw-contrast: ;
--tw-backdrop-sepia: ;
--tw-sepia: ;
--tw-skew-x: 0;
--tw-ordinal: ;
--tw-backdrop-saturate: ;
--tw-backdrop-blur: ;
--tw-contain-style: ;
--tw-translate-x: 0;
--tw-gradient-via-position: ;
--tw-backdrop-invert: ;
--tw-saturate: ;
--tw-scroll-snap-strictness: proximity;
--tw-grayscale: ;
--tw-scale-x: 1;
--tw-backdrop-hue-rotate: ;
--tw-gradient-to-position: ;
--tw-brightness: ;
--tw-numeric-fraction: ;
--tw-backdrop-grayscale: ;
--tw-hue-rotate: ;
--tw-scale-y: 1;
--tw-pan-y: ;
--tw-backdrop-contrast: ;
--tw-skew-y: 0;
--tw-backdrop-brightness: ;
--tw-slashed-zero: ;
--tw-blur: ;
--tw-invert: ;
--tw-pan-x: ;
--tw-translate-y: 0;
--tw-backdrop-opacity: ;
--tw-gradient-from-position: ;
--tw-numeric-figure: ;
--tw-rotate: 0;
--tw-pinch-zoom: ;
--tw-contain-paint: ;
--tw-contain-layout: ;
--scrollbar-width: 0px;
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
| sm | 428px | min-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 1023px | max-width |
| lg | 1024px | min-width |
| xl | 1279px | max-width |
| xl | 1280px | min-width |
| 1439px | 1439px | max-width |
| 1440px | 1440px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.5s`, `1s`

### Common Transitions

```css
transition: all;
transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), fill 0.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 1s cubic-bezier(0, 0, 0.2, 1);
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (15 instances)

```css
.button {
  background-color: rgb(80, 80, 80);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (7 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 20px;
}
```

### Links (16 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (45 instances)

```css
.navigatio {
  color: rgb(255, 255, 255);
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
  color: rgb(255, 255, 255);
  padding-top: 80px;
  padding-bottom: 80px;
  font-size: 16px;
}
```

### Dropdowns (1 instances)

```css
.dropdown {
  background-color: rgb(80, 80, 80);
  border-radius: 14px;
  border-color: rgb(255, 255, 255);
  padding-top: 12px;
}
```

### Badges (10 instances)

```css
.badge {
  background-color: rgb(80, 80, 80);
  color: rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Switches (7 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 20px 0px 20px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

### Button — 14 instances, 1 variant

**Variant 1** (14 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**31 grid containers** and **70 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 20px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 10-column | 9x |
| 1-column | 7x |
| 3-column | 7x |
| 2-column | 7x |

### Grid Templates

```css
grid-template-columns: 106px 106px 106px 106px 106px 106px 106px 106px 106px 106px;
gap: 20px;
grid-template-columns: 106px 106px 106px 106px 106px 106px 106px 106px 106px 106px;
gap: 20px;
grid-template-columns: 106px 106px 106px 106px 106px 106px 106px 106px 106px 106px;
gap: 20px;
grid-template-columns: 106px 106px 106px 106px 106px 106px 106px 106px 106px 106px;
gap: 20px;
grid-template-columns: 106px 106px 106px 106px 106px 106px 106px 106px 106px 106px;
gap: 20px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 44x |
| column/nowrap | 5x |
| column-reverse/nowrap | 21x |

**Gap values:** `12px normal`, `16px normal`, `20px`, `40px 20px`, `40px normal`, `4px 16px`, `4px 20px`, `8px normal`, `normal 10px`, `normal 16px`, `normal 5px`, `normal 6px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 10 | Yes | 3732px |
| tablet (768px) | 16px | No | 10 | Yes | 4661px |
| desktop (1280px) | 16px | Yes | 10 | No | 5850px |
| wide (1920px) | 16px | Yes | 10 | No | 6399px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `3732px` → `4661px`

**768px → 1280px** (tablet → desktop):
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Page height: `4661px` → `5850px`

**1280px → 1920px** (desktop → wide):
- Page height: `5850px` → `6399px`

## Interaction States

### Button States

**""**
```css
/* Focus */
outline: rgb(255, 255, 255) none 3px → rgb(16, 16, 16) auto 1px;
```

**""**
```css
/* Focus */
outline: rgb(255, 255, 255) none 3px → rgb(16, 16, 16) auto 1px;
```

**""**
```css
/* Focus */
outline: rgb(255, 255, 255) none 3px → rgb(16, 16, 16) auto 1px;
```

### Link Hover

```css
color: rgb(255, 255, 255) → rgb(221, 221, 221);
background-color: rgb(80, 80, 80) → rgb(103, 103, 103);
border-color: rgb(255, 255, 255) → rgb(221, 221, 221);
outline: rgb(255, 255, 255) none 3px → rgb(221, 221, 221) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 6 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#505050` | 8.06:1 | AAA |

## Design System Score

**Overall: 88/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 100/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 225 duplicate CSS declarations

## Z-Index Map

**1 unique z-index values** across 1 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 30,30 | header.s.i.t.e.-.c.o.n.t.a.i.n.e.r. .|. .f.l.e.x. .p.x.-.2.0. .c.o.m.p.o.n.e.n.t. .s.i.t.e.-.h.e.a.d.e.r |

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| md | 2 |

**Icon colors:** `#fff`, `#EEE`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Aeonik TRIAL | self-hosted | 300, 400, 700 | normal, italic |
| franklin-gothic-urw-cond | self-hosted | 400 | normal, italic |
| area-normal | self-hosted | 400 | normal, italic |

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |

### Easing Families

- **custom** (7 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (7 uses) — `cubic-bezier(0, 0, 0.2, 1)`

## Component Anatomy

### button — 14 instances

**Slots:** label, icon

### card — 7 instances

**Slots:** media

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Sample Headings

> SERVICES
> AGENCY
> YEAR
> SERVICES
> AGENCY
> SERVICES
> AGENCY
> YEAR
> SERVICES
> AGENCY

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Award-Winning International Music Agency


## Section Roles

Reading order (top→bottom): content → content → nav → nav → nav → content → nav → nav → nav → content → nav → nav → nav → content → nav → nav → nav → content → nav → nav → nav → content → nav → nav → nav → content → nav → nav → nav → nav → nav → nav → nav → nav → nav → nav → nav → nav → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | content | SERVICES | 0.3 |
| 4 | content | SERVICES | 0.3 |
| 5 | nav | — | 0.4 |
| 6 | nav | SERVICES | 0.4 |
| 7 | nav | AGENCY | 0.4 |
| 8 | nav | YEAR | 0.4 |
| 9 | content | SERVICES | 0.3 |
| 10 | nav | — | 0.4 |
| 11 | nav | SERVICES | 0.4 |
| 12 | nav | AGENCY | 0.4 |
| 13 | nav | YEAR | 0.4 |
| 14 | content | SERVICES | 0.3 |
| 15 | nav | — | 0.4 |
| 16 | nav | SERVICES | 0.4 |
| 17 | nav | AGENCY | 0.4 |
| 18 | nav | YEAR | 0.4 |
| 19 | content | SERVICES | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 14px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| about | https://www.magmamusicagency.com/about | ok |

## Component Screenshots

6 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| card--default | 0 | 1280 × 795 | `screenshots/card-default-0.png` |
| card--default | 1 | 1280 × 795 | `screenshots/card-default-1.png` |
| card--default | 2 | 1280 × 795 | `screenshots/card-default-2.png` |
| button--default | 0 | 24 × 24 | `screenshots/button-default-0.png` |
| button--default | 1 | 24 × 24 | `screenshots/button-default-1.png` |
| button--default | 2 | 24 × 24 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `franklin-gothic-urw-cond` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
