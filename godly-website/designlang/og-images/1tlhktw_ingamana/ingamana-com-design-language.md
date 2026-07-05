# Design Language: Ingamana | Web development

> Extracted from `https://www.ingamana.com/` on July 4, 2026
> 1921 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 3677 |
| `#ffffff` | hsl(0, 0%, 100%) | 149 |
| `#a8a8a8` | hsl(0, 0%, 66%) | 128 |
| `#dfdfdf` | hsl(0, 0%, 87%) | 127 |

### Background Colors

Used on large-area elements: `#ffffff`

### Text Colors

Text color palette: `#000000`, `#ffffff`

### Gradients

```css
background-image: linear-gradient(-90deg, rgb(255, 255, 255) 33%, rgba(255, 255, 255, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 3677 |
| `#ffffff` | background, text, border | 149 |
| `#a8a8a8` | border | 128 |
| `#dfdfdf` | background | 127 |

## Typography

### Font Families

- **ABCMonumentGrotesk** — used for all (1921 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 26px | 1.625rem | 400 | 26px | normal | span |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 15px | 0.9375rem | 500 | 15px | -0.24px | span |
| 14px | 0.875rem | 500 | 14px | -0.24px | div, svg, path |
| 12px | 0.75rem | 500 | 12px | normal | div, h1, a, span |
| 11px | 0.6875rem | 400 | 14.3px | normal | div, ul, li |
| 10px | 0.625rem | 400 | 10px | normal | sup, div, button |

### Heading Scale

```css
h2 { font-size: 16px; font-weight: 400; line-height: normal; }
h1 { font-size: 12px; font-weight: 500; line-height: 12px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 500; line-height: 12px; }
```

### Font Weights in Use

`500` (974x), `400` (947x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-3 | 3px | 0.1875rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-60 | 60px | 3.75rem |
| spacing-101 | 101px | 6.3125rem |
| spacing-152 | 152px | 9.5rem |
| spacing-160 | 160px | 10rem |
| spacing-441 | 441px | 27.5625rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| full | 50px | 128 |

## CSS Custom Properties

### Spacing

```css
--size: 768;
```

### Other

```css
--lvh: 1vh;
--svh: 1vh;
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
| sm | 600px | max-width |
| md | 770px | max-width |
| lg | 1024px | min-width |
| xl | 1280px | min-width |
| 1440px | 1440px | min-width |
| 1800px | 1800px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.8s`, `0.4s`, `0.7s`, `0.2s`, `0.35s`, `0.75s`, `0.6s`, `0.5s`, `0.3s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: opacity 0.8s cubic-bezier(0.19, 1, 0.22, 1);
transition: opacity 0.4s cubic-bezier(0.19, 1, 0.22, 1), transform 0.4s cubic-bezier(0.19, 1, 0.22, 1);
transition: opacity 0.7s cubic-bezier(0.19, 1, 0.22, 1), transform 0.2s cubic-bezier(0.19, 1, 0.22, 1);
transition: opacity 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
transition: opacity 0.75s cubic-bezier(0.19, 1, 0.22, 1);
transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
transition: opacity 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.19, 1, 0.22, 1);
transition: filter 0.75s cubic-bezier(0.19, 1, 0.22, 1), transform 0.75s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.5s cubic-bezier(0.19, 1, 0.22, 1);
transition: opacity 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.5s, transform 0.8s cubic-bezier(0.19, 1, 0.22, 1) 0.5s;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (129 instances)

```css
.button {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Links (8 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 500;
}
```

### Navigation (7 instances)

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

### Footer (4 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (14 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 176px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 128 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (127 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 3px 0px 8px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 10px;
  font-weight: 500;
```

## Layout System

**128 grid containers** and **302 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1280px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 128x |

### Grid Templates

```css
grid-template-columns: 203.266px 30px;
grid-template-columns: 203.266px 30px;
grid-template-columns: 203.266px 30px;
grid-template-columns: 203.266px 30px;
grid-template-columns: 203.266px 30px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 292x |
| column/nowrap | 9x |
| row-reverse/nowrap | 1x |

**Gap values:** `20px`, `2px normal`, `32px`, `5px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 2 | Yes | 4780px |
| tablet (768px) | 16px | No | 2 | Yes | 5202px |
| desktop (1280px) | 16px | No | 2 | No | 800px |
| wide (1920px) | 16px | No | 2 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `4780px` → `5202px`

**768px → 1280px** (tablet → desktop):
- Hamburger menu: `shown` → `hidden`
- Page height: `5202px` → `800px`

**1280px → 1920px** (desktop → wide):
- H1 size: `12px` → `12.8571px`
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 86/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 100/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- No clear primary brand color detected
- 22 !important rules — prefer specificity over overrides
- 54% of CSS is unused — consider purging
- 523 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 3 | bold |

```css
background: linear-gradient(-90deg, rgb(255, 255, 255) 33%, rgba(255, 255, 255, 0));
```

## Z-Index Map

**5 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1012,1012 | div.J.o.b.D.e.t.a.i.l.M.o.d.a.l._.c.o.n.t.e.n.t._._.h.d.a.J.P. .m.o.d.a.l.-.c.o.n.t.e.n.t. .c.o.n.t.a.i.n.e.r |
| dropdown | 100,100 | div.J.o.b.D.e.t.a.i.l.M.o.d.a.l._.J.o.b.D.e.t.a.i.l.M.o.d.a.l.B.g._._.H.w.d.l.p, article.J.o.b.D.e.t.a.i.l.M.o.d.a.l._.J.o.b.D.e.t.a.i.l.M.o.d.a.l._._.M.f.F.b.m |
| sticky | 10,20 | div.h.e.a.d.e.r._.h.e.a.d.e.r._._.C.F.9.f.u, div.E.l.e.m.e.n.t._.e.l.e.m.e.n.t.S.e.e.n._._.S.1.t.x.K, div.E.l.e.m.e.n.t._.e.l.e.m.e.n.t.S.e.e.n._._.S.1.t.x.K |
| base | 2,2 | span.J.o.b.D.e.t.a.i.l.M.o.d.a.l._.c.l.o.s.e.L.a.b.e.l._._.6.X.F.Z.m, span.J.o.b.D.e.t.a.i.l.M.o.d.a.l._.c.l.o.s.e.L.a.b.e.l._._.6.X.F.Z.m. .J.o.b.D.e.t.a.i.l.M.o.d.a.l._.c.l.o.s.e.L.a.b.e.l.B.o.t.t.o.m._._.V.d.Q.6.i, span.p.r.o.j.e.c.t.s._.p.l.a.c.e.h.o.l.d.e.r.L.o.g.o.C.o.v.e.r._._.H.i.z.V.5 |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| ABCMonumentGrotesk | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 126 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 16:9 (126x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `750ms` | 750 |

### Easing Families

- **ease-out** (706 uses) — `cubic-bezier(0.19, 1, 0.22, 1)`, `cubic-bezier(0.25, 0.46, 0.45, 0.94)`

## Component Anatomy

### button — 129 instances

**Slots:** label, icon

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **nzero** (9)
- **c** (9)
- **jitter** (9)
- **opal** (9)
- **learn** (9)
- **kikk** (9)
- **fix** (9)
- **foam** (9)

### Button Copy Patterns

- "nzero
../2023" (9×)
- "c2mtl
../2023" (9×)
- "jitter
../2025" (9×)
- "opal tadpole
../2024" (9×)
- "metamask learn
../2023" (9×)
- "kikk festival 2022
../2022" (9×)
- "fix
../2022" (9×)
- "foam talent
../2021" (9×)
- "motto
../2023" (9×)
- "atid
../2021" (9×)

### Sample Headings

> ABOUT
> SERVICES
> FRONTEND DEVELOPMENT
> BACKEND DEVELOPMENT
> MOTION & INTERACTIONS
> ABOUT
> SERVICES
> FRONTEND DEVELOPMENT
> BACKEND DEVELOPMENT
> MOTION & INTERACTIONS

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Development partner for brands, agencies &  designers.

## Section Roles

Reading order (top→bottom): content → content → nav → content → content → content → footer → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | — | 0.3 |
| 1 | nav | — | 0.4 |
| 2 | content | ABOUT | 0.3 |
| 3 | content | ABOUT | 0.3 |
| 4 | content | SERVICES | 0.3 |
| 5 | content | CLIENTS | 0.3 |
| 6 | footer | — | 0.95 |
| 7 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.012)
**Counts:** total 126, svg 0, icon 0, screenshot-like 0, photo-like 3
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 232 × 163 | `screenshots/button-default-0.png` |
| button--default | 1 | 83 × 24 | `screenshots/button-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `ABCMonumentGrotesk` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
