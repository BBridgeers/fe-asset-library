# Design Language: ASTRODITHER — Robert Borghesi LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]

> Extracted from `https://astrodither.robertborghesi.is/` on July 5, 2026
> 88 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#f7f8f9` | hsl(210, 14%, 97%) | 179 |
| `#080808` | hsl(0, 0%, 3%) | 3 |

### Background Colors

Used on large-area elements: `#080808`

### Text Colors

Text color palette: `#f7f8f9`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#f7f8f9` | text, border, background | 179 |
| `#080808` | background | 3 |

## Typography

### Font Families

- **Azeret Mono** — used for all (88 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 11.9467px | 0.7467rem | 400 | 17.92px | normal | body, h1, h2, div |
| 10.24px | 0.64rem | 400 | 15.36px | normal | div, p, br, a |
| 8.53333px | 0.5333rem | 400 | 12.8px | normal | html, head, script, meta |

### Heading Scale

```css
h1 { font-size: 11.9467px; font-weight: 400; line-height: 17.92px; }
```

### Body Text

```css
body { font-size: 11.9467px; font-weight: 400; line-height: 17.92px; }
```

### Font Weights in Use

`400` (78x), `700` (10x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-26 | 26px | 1.625rem |

## CSS Custom Properties

### Colors

```css
--color-white: #f7f8f9;
--tw-border-style: solid;
--color-black: #000;
```

### Spacing

```css
--size: 390;
--containerPadding: 2rem;
--bodyFontSize: 1.2rem;
--spacing: .1rem;
```

### Typography

```css
--font-main: "Azeret Mono",monospace;
--font-mono: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--font-sans: ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";
--font-weight-bold: 700;
--default-mono-font-family: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--default-font-family: ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";
```

### Shadows

```css
--tw-drop-shadow-alpha: 100%;
```

### Other

```css
--gridGutter: 2rem;
--tw-translate-z: 0;
--default-transition-duration: .15s;
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-translate-y: 0;
--tw-translate-x: 0;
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
| sm | 650px | min-width |
| 2001px | 2001px | min-width |

## Transitions & Animations

### Common Transitions

```css
transition: all;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Links (4 instances)

```css
.link {
  color: rgb(247, 248, 249);
  font-size: 10.24px;
  font-weight: 400;
}
```

### Navigation (1 instances)

```css
.navigatio {
  color: rgb(247, 248, 249);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

## Layout System

**2 grid containers** and **8 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 409.6px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 2x |

### Grid Templates

```css
grid-template-columns: 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px;
gap: normal 17.0667px;
grid-template-columns: 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px 85.3281px;
gap: normal 17.0667px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 1x |
| row/nowrap | 7x |

**Gap values:** `normal 17.0667px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 11.5385px | No | 12 | No | 812px |
| tablet (768px) | 7.168px | No | 12 | No | 1024px |
| desktop (1280px) | 11.9467px | No | 12 | No | 800px |
| wide (1920px) | 17.92px | No | 12 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Body font size: `11.5385px` → `7.168px`
- H1 size: `11.5385px` → `7.168px`
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Body font size: `7.168px` → `11.9467px`
- H1 size: `7.168px` → `11.9467px`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Body font size: `11.9467px` → `17.92px`
- H1 size: `11.9467px` → `17.92px`
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 89/100 (Grade: B)**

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
- 419 duplicate CSS declarations

## Z-Index Map

**3 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 50,50 | div.j.s.-.e.n.t.e.r. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .f.i.x.e.d. .z.-.5.0. .f.o.n.t.-.b.o.l.d. .t.r.a.c.k.i.n.g.-.[.-.0...1.e.m.] |
| base | 1,2 | div.s.i.t.e.-.m.a.x. .f.i.x.e.d. .w.-.f.u.l.l. .h.-.f.u.l.l. .l.-.0. .t.-.0. .p.y.-.2.2. .s.m.:.p.y.-.4.5. .i.n.v.i.s.i.b.l.e. .z.-.1. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .j.s.-.u.i, div.m.a.i.n.-.g.r.i.d. .w.-.f.u.l.l. .z.-.1. .b.o.t.t.o.m.-.2.2. .j.u.s.t.i.f.y.-.s.e.l.f.-.e.n.d. .s.m.:.b.o.t.t.o.m.-.4.5. .s.m.:.j.u.s.t.i.f.y.-.s.e.l.f.-.s.t.a.r.t. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e, div.f.i.x.e.d. .w.-.8.0.0. .h.-.8.0.0. .t.o.p.-.0. .l.e.f.t.-.0. .z.-.1. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .s.i.d.e.b.a.r.-.b.g. .j.s.-.s.i.d.e.b.a.r.-.b.g |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 5.17:1 (1x)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.] — AstroDither, an audio reactive Threejs /WebGPU experiment by Robert Borghesi on dithering and fluid simulation with TSL.

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.004 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0.6)
**Counts:** total 1, svg 1, icon 1, screenshot-like 0, photo-like 0
**Dominant aspect:** ultra-wide
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.469)

Evidence:
- tailwind-like class density 49%

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Azeret Mono` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
