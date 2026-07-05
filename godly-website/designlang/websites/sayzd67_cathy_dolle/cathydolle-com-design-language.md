# Design Language: Cathy DOLLE - Interactive Designer

> Extracted from `https://www.cathydolle.com/` on July 5, 2026
> 149 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#e5e7eb` | hsl(220, 13%, 91%) | 147 |
| `#000000` | hsl(0, 0%, 0%) | 108 |
| `#171717` | hsl(0, 0%, 9%) | 40 |
| `#ffffff` | hsl(0, 0%, 100%) | 6 |

### Background Colors

Used on large-area elements: `#000000`, `#ffffff`

### Text Colors

Text color palette: `#000000`, `#171717`, `#ffffff`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#e5e7eb` | border | 147 |
| `#000000` | text, background | 108 |
| `#171717` | text, border | 40 |
| `#ffffff` | background, border, text | 6 |

## Typography

### Font Families

- **neuemontreal** — used for all (114 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 11px | 0.6875rem | 500 | 16.5px | normal | div, a, h1, nav |

### Heading Scale

```css
h1 { font-size: 11px; font-weight: 500; line-height: 16.5px; }
```

### Body Text

```css
body { font-size: 11px; font-weight: 500; line-height: 16.5px; }
```

### Font Weights in Use

`400` (86x), `500` (63x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-7 | 7px | 0.4375rem |
| spacing-212 | 212px | 13.25rem |
| spacing-318 | 318px | 19.875rem |

## CSS Custom Properties

### Colors

```css
--foreground: #171717;
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--tw-ring-inset: ;
--tw-ring-offset-width: 0px;
--tw-border-spacing-x: 0;
--tw-shadow-colored: 0 0 #0000;
--tw-border-spacing-y: 0;
--tw-ring-color: rgb(59 130 246/0.5);
--tw-ring-offset-color: #fff;
```

### Spacing

```css
--tw-contain-size: ;
--tw-numeric-spacing: ;
```

### Shadows

```css
--tw-shadow: 0 0 #0000;
--tw-drop-shadow: ;
```

### Other

```css
--background: #ffffff;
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
| md | 768px | min-width |
| lg | 1024px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.5s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**page-exit**
```css
@keyframes page-exit {
  0% { transform: scale(1); opacity: 1; }
  100% { opacity: 0.25; transform: scale(0.9); }
}
```

**page-enter**
```css
@keyframes page-enter {
  0% { clip-path: inset(100% 0px 0px); opacity: 1; }
  90% { transform: scale(1); opacity: 1; }
  100% { clip-path: inset(0px); transform: scale(1); opacity: 1; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Links (8 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 11px;
  font-weight: 500;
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
  position: static;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(23, 23, 23);
  padding-top: 7.11111px;
  padding-bottom: 7.11111px;
  font-size: 16px;
}
```

## Layout System

**0 grid containers** and **36 flex containers** detected.

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 27x |
| column/nowrap | 2x |
| column/wrap | 1x |
| row-reverse/nowrap | 6x |

**Gap values:** `16px`, `40px`, `7.11111px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 0 | No | 812px |
| tablet (768px) | 16px | Yes | 0 | No | 1024px |
| desktop (1280px) | 16px | Yes | 0 | No | 800px |
| wide (1920px) | 16px | Yes | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Interaction States

### Link Hover

```css
text-decoration: none → underline;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 100/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 9 !important rules — prefer specificity over overrides
- 61% of CSS is unused — consider purging
- 224 duplicate CSS declarations

## Z-Index Map

**5 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,100 | div.h.-.[.8.p.x.]. .w.-.[.8.p.x.]. .b.o.r.d.e.r. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.a.u.t.o. .z.-.[.1.0.0.]. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .f.i.x.e.d. .t.o.p.-.1./.2. .l.e.f.t.-.1./.2. .t.r.a.n.s.f.o.r.m. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2, div.h.-.[.1.0.p.x.]. .w.-.[.1.0.p.x.]. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.a.u.t.o. .z.-.[.1.0.0.]. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .f.i.x.e.d. .t.o.p.-.1./.2. .l.e.f.t.-.1./.2. .t.r.a.n.s.f.o.r.m. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2 |
| sticky | 49,52 | div.z.-.[.4.9.], div.f.i.x.e.d. .t.o.p.-.0. .l.e.f.t.-.0. .w.-.s.c.r.e.e.n. .h.-.s.c.r.e.e.n. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.5.0. .f.l.e.x. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .i.t.e.m.s.-.c.e.n.t.e.r. .m.i.x.-.b.l.e.n.d.-.d.i.f.f.e.r.e.n.c.e, footer.f.i.x.e.d. .b.o.t.t.o.m.-.0. .l.e.f.t.-.0. .w.-.s.c.r.e.e.n. .f.l.e.x. .p.a.d.d.i.n.g.-.1. .z.-.5.0. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.e.n.d |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| neuemontreal | self-hosted | 300, 400, 500, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (13 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Title Case (tight)

### Sample Headings

> CATHY DOLLE

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Cathy Dolle is a designer and front-end developer who creates simple, thoughtful digital experiences with a minimalist, detail-driven approach. She enjoys shaping quiet, refined identities and occasio

## Section Roles

Reading order (top→bottom): nav → content → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | CATHY DOLLE | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | content | — | 0.3 |
| 3 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.006 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0.6)
**Counts:** total 1, svg 1, icon 1, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.656)

Evidence:
- tailwind-like class density 65%

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| nav | 0 | 417 × 17 | `screenshots/nav-0.png` |
| hero | 0 | 1280 × 800 | `screenshots/hero-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `neuemontreal` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
