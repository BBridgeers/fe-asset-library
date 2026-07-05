# Design Language: Area Technology

> Extracted from `https://www.area.tech/` on July 4, 2026
> 77 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 149 |
| `#8696a4` | hsl(208, 14%, 58%) | 6 |
| `#ffffff` | hsl(0, 0%, 100%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#000000`

### Text Colors

Text color palette: `#000000`, `#8696a4`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 149 |
| `#8696a4` | text, border | 6 |
| `#ffffff` | background | 1 |

## Typography

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 16px | 1rem | 400 | 24px | normal | html, head, meta, script |
| 11px | 0.6875rem | 500 | 15px | 0.275px | p, span |

### Body Text

```css
body { font-size: 11px; font-weight: 500; line-height: 15px; }
```

### Font Weights in Use

`400` (74x), `500` (3x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-8 | 8px | 0.5rem |

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-color: #fff;
--tw-ring-offset-shadow: 0 0 #0000;
--color-white: #fff;
--tw-ring-shadow: 0 0 #0000;
--color-gray-800: oklch(27.8% .033 256.848);
--color-gray-600: oklch(44.6% .03 256.802);
--tw-border-style: solid;
--color-gray-100: oklch(96.7% .003 264.542);
--tw-ring-offset-width: 0px;
--color-black: #000;
--tw-inset-ring-shadow: 0 0 #0000;
--color-gray-300: oklch(87.2% .01 258.338);
--color-gray-500: oklch(55.1% .027 264.364);
--color-gray-900: oklch(21% .034 264.665);
```

### Spacing

```css
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--leading-relaxed: 1.625;
--font-sans: ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";
--text-sm--line-height: calc(1.25/.875);
--default-font-family: ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";
--font-weight-medium: 500;
--font-mono: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--tracking-wide: .025em;
--text-sm: .875rem;
--default-mono-font-family: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
--tw-inset-shadow: 0 0 #0000;
```

### Radii

```css
--radius-lg: .5rem;
```

### Other

```css
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-translate-x: 0;
--tw-outline-style: solid;
--tw-translate-z: 0;
--default-transition-duration: .15s;
--container-xl: 36rem;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0,0,.2,1);
--ease-in-out: cubic-bezier(.4,0,.2,1);
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.7s`

### Common Transitions

```css
transition: all;
transition: opacity 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1);
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Links (2 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
}
```

## Layout System

**0 grid containers** and **14 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| min(1800px, 100%) | 0px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 5x |
| row/nowrap | 9x |

**Gap values:** `12px`, `24px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 0 | No | 812px |
| tablet (768px) | 16px | No | 0 | No | 1024px |
| desktop (1280px) | 16px | No | 0 | No | 800px |
| wide (1920px) | 16px | No | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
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
- 168 duplicate CSS declarations

## Z-Index Map

**3 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,20 | div.a.b.s.o.l.u.t.e. .t.o.p.-.0. .l.e.f.t.-.0. .r.i.g.h.t.-.0. .w.-.f.u.l.l. .p.x.-.4. .m.d.:.p.x.-.8. .p.t.-.4. .m.d.:.p.t.-.6. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .t.r.a.n.s.i.t.i.o.n.-.a.l.l. .d.u.r.a.t.i.o.n.-.3.0.0. .e.a.s.e.-.o.u.t. .z.-.1.0, div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .p.x.-.4. .z.-.2.0, div.a.b.s.o.l.u.t.e. .b.o.t.t.o.m.-.0. .l.e.f.t.-.0. .r.i.g.h.t.-.0. .w.-.f.u.l.l. .p.x.-.4. .m.d.:.p.x.-.8. .p.b.-.0. .z.-.2.0. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .e.a.s.e.-.o.u.t |
| base | 5,5 | div.f.i.x.e.d. .i.n.s.e.t.-.0. .b.g.-.b.l.a.c.k. .z.-.[.5.]. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .e.a.s.e.-.o.u.t. .o.p.a.c.i.t.y.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e |

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xl | 2 |

**Icon colors:** `#A1B3C3`, `white`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 1 | objectFit: contain, borderRadius: 0px, shape: square |

**Aspect ratios:** 16:9 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `md` | `300ms` | 300 |
| `lg` | `700ms` | 700 |

### Easing Families

- **ease-out** (3 uses) — `cubic-bezier(0, 0, 0.2, 1)`
- **custom** (1 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Design studio for advanced visual technology.

## Section Roles

Reading order (top→bottom): content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.061 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.05)
**Counts:** total 1, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.91)

Evidence:
- tailwind-like class density 86%

## Quick Start

To recreate this design in a new project:

2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
