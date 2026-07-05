# Design Language: Gregor Collienne - Overview

> Extracted from `https://gregorcollienne.com/` on July 4, 2026
> 1615 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#0c0c0c` | hsl(0, 0%, 5%) | 1616 |
| `#000000` | hsl(0, 0%, 0%) | 1614 |
| `#f5f3f0` | hsl(36, 20%, 95%) | 1 |

### Background Colors

Used on large-area elements: `#f5f3f0`

### Text Colors

Text color palette: `#000000`, `#0c0c0c`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#0c0c0c` | text, border | 1616 |
| `#000000` | text, border | 1614 |
| `#f5f3f0` | background | 1 |

## Typography

### Font Families

- **Neue Rational** — used for body (807 elements)
- **Arial** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 70.4px | 4.4rem | 800 | 70.4px | 1.408px | a, span, div |
| 43.52px | 2.72rem | 800 | normal | 0.8704px | body, div, header, nav |
| 32px | 2rem | 800 | 32px | 0.64px | a |
| 12.8px | 0.8rem | 400 | normal | normal | div |
| 10px | 0.625rem | 400 | normal | normal | html, head, meta, link |

### Body Text

```css
body { font-size: 43.52px; font-weight: 800; line-height: normal; }
```

### Font Weights in Use

`400` (808x), `800` (807x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-8 | 8px | 0.5rem |
| spacing-64 | 64px | 4rem |

## CSS Custom Properties

### Colors

```css
--color-dark: #0C0C0C;
--color-light: #f5f3f0;
```

### Spacing

```css
--font-size-h1: clamp(36px, 5.5vw, 82px);
--font-size-h2: clamp(36px, 5.5vw, 82px);
--font-size-h3: clamp(21px, 3.4vw, 44px);
--font-size-h4: clamp(19px, 3.2vw, 32px);
--font-size-h5: clamp(18px, 2.0vw, 21px);
--font-size-h6: clamp(16px, 1.6vw, 18px);
--font-size-medium: clamp(15px, 1.2vw, 16px);
--font-size-small: clamp(13px, 1vw, 15px);
--font-size-mini: clamp(12px, 1vw, 13px);
--font-size-micro: clamp(11px, 1vw, 11px);
--space-base: 0.4rem;
--space-0_5: calc(var(--space-base) * 0.5);
--space-1: calc(var(--space-base) * 1);
--space-1_5: calc(var(--space-base) * 1.5);
--space-2: calc(var(--space-base) * 2);
--space-3: calc(var(--space-base) * 3);
--space-4: calc(var(--space-base) * 4);
--space-6: calc(var(--space-base) * 6);
--space-8: calc(var(--space-base) * 8);
--space-12: calc(var(--space-base) * 12);
--space-16: calc(var(--space-base) * 16);
--space-20: calc(var(--space-base) * 20);
--space-24: calc(var(--space-base) * 24);
--space-32: calc(var(--space-base) * 32);
--grid-gap: calc(var(--space-base) * 3);
--sidebar-padding: calc(var(--space-base) * 8);
--top-bottom-padding: var(--space-4);
```

### Typography

```css
--font-family-heading: "Neue Rational", "Helvetica";
--font-family-body: "Neue Rational", "Helvetica";
--font-family-button: "Neue Rational", "Helvetica";
--font-family-nav: "Neue Rational", "Helvetica";
--font-family-input: "Neue Rational", "Helvetica";
```

### Radii

```css
--radius: var(--space-base);
```

### Other

```css
--sidebar-width: calc(var(--space-base) * 88);
--top-bottom-lheight: 32px;
--cubic: cubic-bezier(.77,0,.175,1);
--cubic-2: cubic-bezier(.5,0,.5,1);
```

### Dependencies

```css
--space-0_5: --space-base;
--space-1: --space-base;
--space-1_5: --space-base;
--space-2: --space-base;
--space-3: --space-base;
--space-4: --space-base;
--space-6: --space-base;
--space-8: --space-base;
--space-12: --space-base;
--space-16: --space-base;
--space-20: --space-base;
--space-24: --space-base;
--space-32: --space-base;
--radius: --space-base;
--grid-gap: --space-base;
--sidebar-width: --space-base;
--sidebar-padding: --space-base;
--top-bottom-padding: --space-4;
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
| md | 768px | max-width |
| md | 769px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.79s`, `0.01s`, `0.8s`, `0.49s`, `0.1s`, `0.015s`, `0.03s`, `0.045s`, `0.06s`, `0.075s`, `0.09s`, `0.105s`, `0.12s`, `0.6s`, `0s`, `0.7s`, `0.81s`, `0.08s`, `1.03s`, `0.5s`, `1.25s`, `0.02s`, `0.4s`, `1.36s`, `0.11s`, `0.89s`, `0.9s`, `0.82s`, `0.05s`, `1.1s`, `1.4s`, `0.3s`, `1.02s`, `0.2s`, `0.83s`, `0.04s`, `1s`, `1.28s`, `0.95s`, `0.07s`

### Common Transitions

```css
transition: all;
transition: transform 0.79s cubic-bezier(0.77, 0, 0.175, 1);
transition: height 0.01s 0.8s, filter 0.49s cubic-bezier(0.5, 0, 0.5, 1) 0.1s;
transition: transform 0.49s, opacity 0.49s;
transition: 0.79s cubic-bezier(0.77, 0, 0.175, 1);
transition: 0.79s cubic-bezier(0.77, 0, 0.175, 1) 0.015s;
transition: 0.79s cubic-bezier(0.77, 0, 0.175, 1) 0.03s;
transition: 0.79s cubic-bezier(0.77, 0, 0.175, 1) 0.045s;
transition: 0.79s cubic-bezier(0.77, 0, 0.175, 1) 0.06s;
transition: 0.79s cubic-bezier(0.77, 0, 0.175, 1) 0.075s;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Links (194 instances)

```css
.link {
  color: rgb(12, 12, 12);
  font-size: 43.52px;
  font-weight: 800;
}
```

### Navigation (12 instances)

```css
.navigatio {
  color: rgb(12, 12, 12);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (5 instances)

```css
.foote {
  color: rgb(12, 12, 12);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 43.52px;
}
```

### Dropdowns (3 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(12, 12, 12);
  padding-top: 0px;
}
```

### Switches (3 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(12, 12, 12) rgb(12, 12, 12) rgba(0, 0, 0, 0);
}
```

## Layout System

**1 grid containers** and **6 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 220.156px 220.156px 220.172px 220.156px 220.172px;
gap: 176px 76.8px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 3x |
| row/wrap | 3x |

**Gap values:** `176px 76.8px`, `32px`, `8px`, `8px 32px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 21px | Yes | 5 | No | 6918px |
| tablet (768px) | 26.112px | Yes | 5 | No | 8724px |
| desktop (1280px) | 43.52px | Yes | 5 | No | 7221px |
| wide (1920px) | 44px | Yes | 5 | No | 9749px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Body font size: `21px` → `26.112px`
- Page height: `6918px` → `8724px`

**768px → 1280px** (tablet → desktop):
- Body font size: `26.112px` → `43.52px`
- Page height: `8724px` → `7221px`

**1280px → 1920px** (desktop → wide):
- Body font size: `43.52px` → `44px`
- Page height: `7221px` → `9749px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 85/100 (Grade: B)**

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
- 24 !important rules — prefer specificity over overrides
- 84% of CSS is unused — consider purging
- 1041 duplicate CSS declarations

## Z-Index Map

**13 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 998,999 | div.c.-.n.a.v.s.c.r.e.e.n. .a.l.i.g.n.-.-.c.e.n.t.e.r, header.c.-.h.e.a.d.e.r, footer.c.-.f.o.o.t.e.r. .j.s.-.d.y.n.a.m.i.c.-.s.h.o.w |
| sticky | 10,11 | div.o.v.e.r.v.i.e.w.-.i.t.e.m. .i.s.-.-.v.i.s.i.b.l.e. .i.n.f.i.n.i.t.y.-.i.t.e.m.-.-.o.r.i.g.i.n.a.l, div.o.v.e.r.v.i.e.w.-.i.t.e.m. .i.s.-.-.v.i.s.i.b.l.e, div.o.v.e.r.v.i.e.w.-.i.t.e.m. .i.s.-.-.v.i.s.i.b.l.e. .i.n.f.i.n.i.t.y.-.i.t.e.m.-.-.o.r.i.g.i.n.a.l |
| base | 1,9 | div.o.v.e.r.v.i.e.w.-.i.t.e.m. .i.s.-.-.v.i.s.i.b.l.e. .i.n.f.i.n.i.t.y.-.i.t.e.m.-.-.o.r.i.g.i.n.a.l, div.o.v.e.r.v.i.e.w.-.i.t.e.m. .i.s.-.-.v.i.s.i.b.l.e, div.o.v.e.r.v.i.e.w.-.i.t.e.m. .i.s.-.-.v.i.s.i.b.l.e. .i.n.f.i.n.i.t.y.-.i.t.e.m.-.-.o.r.i.g.i.n.a.l |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Neue Rational | self-hosted | 800 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 162 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 24 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (94x), 4:3 (62x), 3:2 (24x), 2:3 (6x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `10ms` | 10 |
| `xs` | `90ms` | 90 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `490ms` | 490 |
| `xl` | `790ms` | 790 |
| `xxl` | `1.25s` | 1250 |

### Easing Families

- **custom** (38 uses) — `cubic-bezier(0.77, 0, 0.175, 1)`, `cubic-bezier(0.5, 0, 0.5, 1)`

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Photographer working mainly in portrait,lifestyle, and commercial photography, either for advertising agencies ordirect clients of any size.

## Section Roles

Reading order (top→bottom): nav → content → content → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | content | — | 0.3 |
| 3 | content | — | 0.3 |
| 4 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.007 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.505)
**Counts:** total 186, svg 0, icon 0, screenshot-like 0, photo-like 186
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| nav | 0 | 1232 × 157 | `screenshots/nav-0.png` |
| hero | 0 | 1280 × 7221 | `screenshots/hero-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Neue Rational` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
