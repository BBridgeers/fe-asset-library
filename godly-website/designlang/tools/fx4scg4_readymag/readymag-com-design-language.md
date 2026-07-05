# Design Language: Readymag – the design tool for outstanding websites

> Extracted from `https://readymag.com` on July 5, 2026
> 4119 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ff5000` | rgb(255, 80, 0) | hsl(19, 100%, 50%) | 3 |
| Secondary | `#8800ff` | rgb(136, 0, 255) | hsl(272, 100%, 50%) | 8 |
| Accent | `#b2cc00` | rgb(178, 204, 0) | hsl(68, 100%, 40%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 4569 |
| `#282828` | hsl(0, 0%, 16%) | 1757 |
| `#000000` | hsl(0, 0%, 0%) | 934 |
| `#d6d6d6` | hsl(0, 0%, 84%) | 688 |
| `#141414` | hsl(0, 0%, 8%) | 395 |
| `#808080` | hsl(0, 0%, 50%) | 16 |
| `#444444` | hsl(0, 0%, 27%) | 10 |
| `#f4f4f4` | hsl(0, 0%, 96%) | 6 |
| `#e7e7e7` | hsl(0, 0%, 91%) | 5 |
| `#c7c7c7` | hsl(0, 0%, 78%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#e7e7e7`, `#ffa200`, `#00362b`, `#000000`, `#8800ff`, `#ffcc00`, `#ff5000`, `#c7c7c7`, `#282828`

### Text Colors

Text color palette: `#000000`, `#282828`, `#ffffff`, `#1032cf`, `#141414`, `#444444`, `#0000ee`, `#808080`, `#ec520b`, `#8800ff`

### Gradients

```css
background-image: linear-gradient(to right, rgb(255, 255, 255), color(srgb 1 1 1 / 0.8), color(srgb 0 0 0 / 0));
```

```css
background-image: linear-gradient(to left, rgb(255, 255, 255), color(srgb 1 1 1 / 0.8), color(srgb 0 0 0 / 0));
```

```css
background-image: linear-gradient(to top, rgb(255, 255, 255), color(srgb 1 1 1 / 0.8), color(srgb 0 0 0 / 0));
```

```css
background-image: linear-gradient(to right, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%);
```

```css
background-image: linear-gradient(to right, rgba(0, 0, 0, 0.31) 0%, rgba(0, 0, 0, 0.31) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | background, text, border | 4569 |
| `#282828` | text, border, background | 1757 |
| `#000000` | text, border, background | 934 |
| `#d6d6d6` | background, border | 688 |
| `#141414` | text, border | 395 |
| `#1032cf` | text, border | 191 |
| `#0000ee` | text, border | 50 |
| `#808080` | text, border | 16 |
| `#444444` | background, text, border | 10 |
| `#8800ff` | text, border, background | 8 |
| `#f4f4f4` | background | 6 |
| `#ec520b` | text, border, background | 5 |
| `#e7e7e7` | background, text, border | 5 |
| `#ff5000` | background | 3 |
| `#ffa200` | background | 1 |
| `#00362b` | background | 1 |
| `#8d7128` | background | 1 |
| `#b2cc00` | background | 1 |
| `#ffbb00` | background | 1 |
| `#0080ff` | background | 1 |
| `#ffcc00` | background | 1 |
| `#c7c7c7` | background | 1 |
| `#2c0fb1` | border | 1 |

## Typography

### Font Families

- **Times New Roman** — used for body (291 elements)
- **custom_37866** — used for all (71 elements)
- **Graphik** — used for body (43 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 80px | 5rem | 400 | 40px | -2px | h1, span |
| 40px | 2.5rem | 400 | 40px | -2px | h1, span |
| 30px | 1.875rem | 400 | 30px | -0.8px | div, h2, span, a |
| 24px | 1.5rem | 400 | 30px | -0.04px | svg, path |
| 18px | 1.125rem | 400 | 18px | -0.9px | div |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 15px | 0.9375rem | 500 | 16px | -0.08px | div |
| 14px | 0.875rem | 400 | 20px | -0.2px | p, span, br, a |
| 12px | 0.75rem | 500 | 16px | -0.08px | div, img, a, svg |
| 0px | 0rem | 400 | 0px | normal | div, a, svg, defs |

### Heading Scale

```css
h1 { font-size: 80px; font-weight: 400; line-height: 40px; }
h1 { font-size: 40px; font-weight: 400; line-height: 40px; }
h2 { font-size: 30px; font-weight: 400; line-height: 30px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 500; line-height: 16px; }
```

### Font Weights in Use

`500` (1687x), `400` (1326x), `700` (1002x), `600` (104x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-3 | 3px | 0.1875rem |
| spacing-23 | 23px | 1.4375rem |
| spacing-27 | 27px | 1.6875rem |
| spacing-30 | 30px | 1.875rem |
| spacing-35 | 35px | 2.1875rem |
| spacing-45 | 45px | 2.8125rem |
| spacing-58 | 58px | 3.625rem |
| spacing-86 | 86px | 5.375rem |
| spacing-128 | 128px | 8rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 77 |
| md | 10px | 72 |
| lg | 16px | 12 |
| xl | 20px | 18 |
| full | 28px | 1 |
| full | 32px | 9 |
| full | 40px | 4 |
| full | 60px | 81 |
| full | 100px | 12 |
| full | 200px | 7 |

## CSS Custom Properties

### Other

```css
--min-desktop-width: 769px;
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
| sm | 478px | max-width |
| md | 768px | max-width |
| lg | 1024px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.5s`, `0.3s`, `0.4s`, `0.2s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: transform 0.5s, opacity 0.5s, top 0.5s;
transition: opacity 0.3s;
transition: opacity 0.5s;
transition: background-color 0.4s;
transition: transform, opacity;
transition: opacity 0.2s;
transition: filter 0.5s;
transition: filter 0.1s;
transition: opacity ease-in-out;
```

### Keyframe Animations

**animation_1_1**
```css
@keyframes animation_1_1 {
  0% { opacity: 1; offset-distance: 0px; animation-timing-function: linear; }
  100% { opacity: 1; offset-distance: 1496px; }
}
```

**animation_2_1**
```css
@keyframes animation_2_1 {
  0% { opacity: 1; offset-distance: 0px; animation-timing-function: linear; }
  100% { opacity: 1; offset-distance: 1655px; }
}
```

**animation_3_1**
```css
@keyframes animation_3_1 {
  0% { opacity: 1; offset-distance: 0px; animation-timing-function: linear; }
  100% { opacity: 1; offset-distance: 1696px; }
}
```

**animation_4_1**
```css
@keyframes animation_4_1 {
  0% { transform: rotate(0deg) scale(1); opacity: 1; offset-distance: 0px; animation-timing-function: ease-in-out; }
  100% { transform: rotate(-6deg) scale(1); opacity: 1; offset-distance: 17px; }
}
```

**animation_5_1**
```css
@keyframes animation_5_1 {
  0% { transform: rotate(0deg) scale(1); opacity: 1; offset-distance: 0px; animation-timing-function: ease-in-out; }
  100% { transform: rotate(6deg) scale(1); opacity: 1; offset-distance: 17.8885px; }
}
```

**animation_6_1**
```css
@keyframes animation_6_1 {
  0% { transform: rotate(0deg) scale(1); opacity: 1; offset-distance: 0px; animation-timing-function: ease-in-out; }
  100% { transform: rotate(-6deg) scale(1); opacity: 1; offset-distance: 8.48528px; }
}
```

**animation_7_1**
```css
@keyframes animation_7_1 {
  0% { opacity: 1; offset-distance: 0px; animation-timing-function: linear; }
  100% { opacity: 1; offset-distance: 1561px; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (100 instances)

```css
.button {
  background-color: rgba(40, 40, 40, 0.4);
  color: rgb(20, 20, 20);
  font-size: 12px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (19 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (9 instances)

```css
.input {
  color: rgb(255, 255, 255);
  border-color: rgb(255, 255, 255);
  border-radius: 0px;
  font-size: 12px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (189 instances)

```css
.link {
  color: rgb(20, 20, 20);
  font-size: 12px;
  font-weight: 700;
}
```

### Navigation (15 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (796 instances)

```css
.foote {
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 12px;
}
```

### Modals (2066 instances)

```css
.modal {
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 1600px;
}
```

### Tabs (4 instances)

```css
.tab {
  color: rgb(20, 20, 20);
  font-size: 12px;
  font-weight: 600;
  padding-top: 12px;
  padding-right: 12px;
  border-color: rgb(20, 20, 20) rgb(20, 20, 20) rgb(255, 255, 255);
  border-radius: 0px;
}
```

### Switches (8 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(68, 68, 68);
  padding: 8px 16px 8px 16px;
  border-radius: 40px;
  border: 0px none rgb(68, 68, 68);
  font-size: 12px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(68, 68, 68);
  padding: 8px 16px 8px 16px;
  border-radius: 40px;
  border: 0px none rgb(68, 68, 68);
  font-size: 12px;
  font-weight: 500;
```

### Button — 9 instances, 1 variant

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 102px;
  border: 0px none rgb(0, 0, 238);
  font-size: 16px;
  font-weight: 400;
```

### Button — 9 instances, 3 variants

**Variant 1** (4 instances)

```css
  background: rgb(255, 80, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 102px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 700;
```

**Variant 2** (3 instances)

```css
  background: rgb(136, 0, 255);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 16px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

**Variant 3** (2 instances)

```css
  background: rgb(178, 204, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 16px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

## Layout System

**1 grid containers** and **417 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1024px | 20px |

### Grid Templates

```css
grid-template-columns: none;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 124x |
| column/nowrap | 22x |
| row/wrap | 266x |
| row-reverse/nowrap | 4x |
| column-reverse/wrap | 1x |

**Gap values:** `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 0 | No | 2771px |
| tablet (768px) | 16px | No | 0 | No | 2771px |
| desktop (1280px) | 16px | No | 0 | Yes | 4613px |
| wide (1920px) | 16px | No | 0 | Yes | 6919px |

### Breakpoint Changes

**768px → 1280px** (tablet → desktop):
- Hamburger menu: `hidden` → `shown`
- Page height: `2771px` → `4613px`

**1280px → 1920px** (desktop → wide):
- Page height: `4613px` → `6919px`

## Accessibility (WCAG 2.1)

**Overall Score: 50%** — 5 passing, 5 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#ffffff` | `#d6d6d6` | 1.45:1 | FAIL | span (5x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#444444` | `#ffffff` | 9.74:1 | AAA |
| `#141414` | `#d6d6d6` | 12.68:1 | AAA |

## Design System Score

**Overall: 69/100 (Grade: D)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 55/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 50/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system

**Issues:**
- No consistent spacing base unit detected — values appear arbitrary
- 5 WCAG contrast failures
- 527 !important rules — prefer specificity over overrides
- 94% of CSS is unused — consider purging
- 3369 duplicate CSS declarations

## Gradients

**5 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | to right | 3 | bold |
| linear | to left | 3 | bold |
| linear | to top | 3 | bold |
| linear | to right | 2 | brand |
| linear | to right | 2 | brand |

```css
background: linear-gradient(to right, rgb(255, 255, 255), color(srgb 1 1 1 / 0.8), color(srgb 0 0 0 / 0));
background: linear-gradient(to left, rgb(255, 255, 255), color(srgb 1 1 1 / 0.8), color(srgb 0 0 0 / 0));
background: linear-gradient(to top, rgb(255, 255, 255), color(srgb 1 1 1 / 0.8), color(srgb 0 0 0 / 0));
background: linear-gradient(to right, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%);
background: linear-gradient(to right, rgba(0, 0, 0, 0.31) 0%, rgba(0, 0, 0, 0.31) 100%);
```

## Z-Index Map

**129 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,2147483631 | canvas, div.c.s.s.-.1.x.3.j.6.j.i, div.C.y.b.o.t.E.d.g.e. .C.y.b.o.t.C.o.o.k.i.e.b.o.t.D.i.a.l.o.g.A.c.t.i.v.e |
| dropdown | 120,741 | div.t.o.o.l.b.a.r. .f.o.r.-.v.i.e.w.e.r. .d.e.f.a.u.l.t, div.f.a.n.c.y.-.b.u.t.t.o.n, div.r.m.w.i.d.g.e.t. .w.i.d.g.e.t.-.s.h.a.p.e |
| sticky | 10,10 | div.C.y.b.o.t.C.o.o.k.i.e.b.o.t.F.a.d.e.r. .C.y.b.o.t.C.o.o.k.i.e.b.o.t.F.a.d.e.r.L.e.f.t, div.C.y.b.o.t.C.o.o.k.i.e.b.o.t.F.a.d.e.r. .C.y.b.o.t.C.o.o.k.i.e.b.o.t.F.a.d.e.r.R.i.g.h.t, div.C.y.b.o.t.C.o.o.k.i.e.b.o.t.F.a.d.e.r |
| base | 1,2 | div.m.a.g.-.p.a.g.e.s.-.c.o.n.t.a.i.n.e.r, article.p.a.g.e. .l.a.s.t. .c.e.n.t.e.r.-.p.a.g.e. .n.e.i.g.h.b.o.u.r. .p.a.g.e.-.w.i.t.h.-.f.i.x.e.d.s.-.d.e.s.k.t.o.p |

**Issues:**
- [object Object]

## SVG Icons

**13 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| md | 1 |
| lg | 1 |
| xl | 11 |

**Icon colors:** `#000000`, `#FFF`, `rgb(0, 0, 0)`, `currentColor`, `black`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| custom_37866 | self-hosted | 400, 700 | normal |
| custom_50073 | self-hosted | 700 | normal |
| Ohno Casual | self-hosted | 500 | normal |
| Graphik | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 51 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 46 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 4 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 3 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 16:9 (54x), 1:1 (6x), 2.04:1 (4x), 9:16 (4x), 2.12:1 (2x), 3.19:1 (2x), 6.8:1 (2x), 5.23:1 (2x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-in-out** (65 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `animation_1_1` | fade | opacity, offset-distance, animation-timing-function | 1 |
| `animation_2_1` | fade | opacity, offset-distance, animation-timing-function | 1 |
| `animation_3_1` | fade | opacity, offset-distance, animation-timing-function | 1 |
| `animation_7_1` | fade | opacity, offset-distance, animation-timing-function | 1 |

## Component Anatomy

### button — 21 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **try** (4)
- **company** (2)
- **landing** (2)
- **editorials** (2)
- **presentations** (2)
- **design** (2)
- **portfolios** (2)
- **or** (2)

### Button Copy Patterns

- "try readymag" (2×)
- "company websites" (2×)
- "landing pages" (2×)
- "editorials" (2×)
- "presentations" (2×)
- "design studios" (2×)
- "portfolios" (2×)
- "try for free" (2×)
- "or choose your subscription plan" (2×)
- "allow all" (1×)

### Sample Headings

> Design and launch outstanding websites
> Hello!
> Ready
> ?
> Enjoy easy workflow

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Design, prototype, collaborate, publish.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): testimonial

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | testimonial | Design and launch outstanding websites | 0.8 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.544 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 200px |
| backdrop-filter in use | no |
| Gradients | 5 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.106)
**Counts:** total 104, svg 28, icon 1, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 81 × 28 | `screenshots/button-default-0.png` |
| button--default | 1 | 79 × 28 | `screenshots/button-default-1.png` |
| button--default | 2 | 86 × 28 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times New Roman` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
