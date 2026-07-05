# Design Language: Unicorn Studio — No-code WebGL Tool

> Extracted from `https://unicorn.studio` on July 4, 2026
> 397 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ff69b4` | rgb(255, 105, 180) | hsl(330, 100%, 71%) | 1 |
| Secondary | `#ffd700` | rgb(255, 215, 0) | hsl(51, 100%, 50%) | 1 |
| Accent | `#008000` | rgb(0, 128, 0) | hsl(120, 100%, 25%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#aeaac0` | hsl(251, 15%, 71%) | 370 |
| `#62626f` | hsl(240, 6%, 41%) | 156 |
| `#8b8e9c` | hsl(229, 8%, 58%) | 111 |
| `#000000` | hsl(0, 0%, 0%) | 100 |
| `#dad7de` | hsl(266, 10%, 86%) | 48 |
| `#08080a` | hsl(240, 11%, 4%) | 29 |
| `#ffffff` | hsl(0, 0%, 100%) | 5 |
| `#17171c` | hsl(240, 10%, 10%) | 5 |
| `#25252d` | hsl(240, 10%, 16%) | 3 |

### Background Colors

Used on large-area elements: `#08080a`, `#0b0b11`, `#0d0d12`

### Text Colors

Text color palette: `#000000`, `#dad7de`, `#aeaac0`, `#8b8e9c`, `#ffffff`, `#a9a2bd`, `#62626f`

### Gradients

```css
background-image: radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#aeaac0` | text, border | 370 |
| `#62626f` | text, border | 156 |
| `#8b8e9c` | text, border | 111 |
| `#000000` | text, border | 100 |
| `#dad7de` | text, border, background | 48 |
| `#08080a` | background | 29 |
| `#ffffff` | border, text | 5 |
| `#17171c` | background | 5 |
| `#ab8ff1` | border | 4 |
| `#25252d` | background | 3 |
| `#8e6ce4` | background | 1 |
| `#ff69b4` | background | 1 |
| `#ffd700` | background | 1 |
| `#008000` | background | 1 |

## Typography

### Font Families

- **Times New Roman** — used for body (50 elements)
- **Overused Grotesk** — used for all (18 elements)
- **Sprat** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 205.798px | 12.8624rem | 400 | 203.012px | -12.9652px | div |
| 64px | 4rem | 500 | 64px | -2.56px | h1 |
| 61.44px | 3.84rem | 500 | 61.44px | -2.56px | span |
| 48px | 3rem | 500 | 48px | -1.92px | h2, p, h3 |
| 46.08px | 2.88rem | 500 | 46.08px | -1.92px | span |
| 32px | 2rem | 500 | 32px | -0.96px | h3 |
| 30px | 1.875rem | 400 | 30px | normal | span |
| 26px | 1.625rem | 500 | 26px | -0.78px | h4, h3 |
| 24px | 1.5rem | 400 | normal | normal | div, a |
| 18px | 1.125rem | 400 | 25.2px | normal | p, a, span |
| 16px | 1rem | 400 | normal | normal | body, div, a, img |
| 14px | 0.875rem | 400 | 19.6px | normal | a, p, div, li |
| 13px | 0.8125rem | 400 | normal | normal | div, svg, path |
| 12px | 0.75rem | 600 | normal | -0.12px | a, div, span |
| 10px | 0.625rem | 400 | normal | normal | html, head, meta, link |

### Heading Scale

```css
h1 { font-size: 64px; font-weight: 500; line-height: 64px; }
h2 { font-size: 48px; font-weight: 500; line-height: 48px; }
h3 { font-size: 32px; font-weight: 500; line-height: 32px; }
h4 { font-size: 26px; font-weight: 500; line-height: 26px; }
h4 { font-size: 14px; font-weight: 400; line-height: 19.6px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 19.6px; }
```

### Font Weights in Use

`400` (354x), `500` (28x), `600` (15x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-30 | 30px | 1.875rem |
| spacing-56 | 56px | 3.5rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-102 | 102px | 6.375rem |
| spacing-131 | 131px | 8.1875rem |
| spacing-185 | 185px | 11.5625rem |
| spacing-225 | 225px | 14.0625rem |
| spacing-236 | 236px | 14.75rem |
| spacing-254 | 254px | 15.875rem |
| spacing-415 | 415px | 25.9375rem |
| spacing-425 | 425px | 26.5625rem |
| spacing-445 | 445px | 27.8125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 2 |
| sm | 5px | 2 |
| md | 8px | 1 |
| full | 50px | 7 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(255, 255, 255, 0.25) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.15) 0px 2px 6px 0px;
```

**xs (inset)** — blur: 0px
```css
box-shadow: rgb(49, 49, 58) 0px 1px 0px 0px inset;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 1px 4px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px -1.5px;
```

## CSS Custom Properties

### Colors

```css
--primary-color: #8e6ce4;
--primary-color-40a: #baa2f640;
--primary-active-bg: var(--white);
--primary-hover-color: #a98fe8;
--font-color: #1e1e1e;
--font-secondary-color: #666;
--font-tertiary-color: #aaa;
--bg-color: var(--white);
--bg-color-no-alpha: #ffffff00;
--artboard-color: #efefef;
--field-bg: var(--white);
--accent-color: #f5f5f5;
--border-color: #eaeaea;
--selected-radio-color: var(--white);
--menu-bg-color: #191919;
--menu-hover-color: #262626;
--selected-fill-color: #1389fd;
--selected-bg-color: var(--white);
--loader-bg-color: #191919;
--primary-bg: #281c46;
--primary-color-light: #ab8ff1;
--primary-color-50a: #8e6ce450;
--accent-color-hover: #33333d;
```

### Other

```css
--unit6: 4rem;
--unit5: 3rem;
--unit4: 2rem;
--unit3: 1.5rem;
--unit2: 1rem;
--unit1: .5rem;
--unit0: 0;
--param-width: 16rem;
--sidebar-width: 28rem;
--gray10: #f5f5f5;
--gray15: #efefef;
--gray20: #eaeaea;
--gray30: #a5a5a5;
--gray40: #b7b7b7;
--gray60: #555;
--gray70: #333;
--black: #1e1e1e;
--white: #fff;
--gold: #f1a22b;
--gold-hover: #df9321;
```

### Dependencies

```css
--primary-active-bg: --white;
--bg-color: --white;
--field-bg: --white;
--selected-radio-color: --white;
--selected-bg-color: --white;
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
| 928px | 928px | max-width |
| 1440px | 1440px | max-width |

## Transitions & Animations

**Durations:** `0.25s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: color 0.25s;
transition: transform 0.3s;
transition: box-shadow 0.25s;
```

### Keyframe Animations

**popin**
```css
@keyframes popin {
  0% { transform: scale(0.95) translateY(1rem); opacity: 0; }
  100% { transform: scale(1) translateY(0px); opacity: 1; }
}
```

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**loadRainbow**
```css
@keyframes loadRainbow {
  0% { transform: translate(-50%); }
  100% { transform: translate(0px); }
}
```

**spin-d68344d8**
```css
@keyframes spin-d68344d8 {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (8 instances)

```css
.button {
  background-color: rgb(37, 37, 45);
  color: rgb(218, 215, 222);
  font-size: 16px;
  font-weight: 600;
  padding-top: 10px;
  padding-right: 20px;
  border-radius: 3px;
}
```

### Cards (23 instances)

```css
.card {
  background-color: rgb(8, 8, 10);
  border-radius: 10px;
  box-shadow: rgba(0, 0, 0, 0.4) 0px 2px 4px -1.5px;
  padding-top: 30px;
  padding-right: 30px;
}
```

### Links (33 instances)

```css
.link {
  color: rgb(139, 142, 156);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (15 instances)

```css
.navigatio {
  background-color: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0.25) 0px 1px 4px 0px;
}
```

### Footer (33 instances)

```css
.foote {
  color: rgb(174, 170, 192);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Dropdowns (6 instances)

```css
.dropdown {
  background-color: rgb(8, 8, 10);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.25) 0px 1px 4px 0px;
  border-color: rgb(218, 215, 222);
  padding-top: 0px;
}
```

### Avatars (3 instances)

```css
.avatar {
  border-radius: 50%;
}
```

### Tooltips (16 instances)

```css
.tooltip {
  color: rgb(98, 98, 111);
  font-size: 14px;
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Switches (1 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(174, 170, 192);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 8 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(218, 215, 222);
  padding: 6px 12px 6px 12px;
  border-radius: 3px;
  border: 1px 0px solid none rgb(171, 143, 241) rgb(218, 215, 222) rgb(137, 96, 240);
  font-size: 12px;
  font-weight: 600;
```

**Variant 2** (3 instances)

```css
  background: rgb(37, 37, 45);
  color: rgb(218, 215, 222);
  padding: 6px 12px 6px 12px;
  border-radius: 3px;
  border: 0px none rgb(218, 215, 222);
  font-size: 12px;
  font-weight: 600;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding: 30px 30px 30px 30px;
  border-radius: 10px;
  border: 0px none rgb(174, 170, 192);
  font-size: 16px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding: 30px 30px 30px 30px;
  border-radius: 10px;
  border: 0px none rgb(174, 170, 192);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding: 30px 30px 30px 30px;
  border-radius: 10px;
  border: 0px none rgb(174, 170, 192);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding: 30px 30px 30px 30px;
  border-radius: 10px;
  border: 0px none rgb(174, 170, 192);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding: 30px 30px 30px 30px;
  border-radius: 10px;
  border: 0px none rgb(174, 170, 192);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(8, 8, 10);
  color: rgb(174, 170, 192);
  padding: 40px 40px 40px 40px;
  border-radius: 10px;
  border: 0px none rgb(174, 170, 192);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**5 grid containers** and **107 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1440px | 0px |
| 100% | 30px |
| 600px | 0px |
| 820px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 2x |
| 2-column | 1x |
| 4-column | 1x |
| 1-column | 1x |

### Grid Templates

```css
grid-template-columns: 632.5px 632.5px;
gap: 5px;
grid-template-columns: 1270px;
gap: 5px;
grid-template-columns: 420px 420px 420px;
gap: 5px;
grid-template-columns: 420px 420px 420px;
gap: 5px;
grid-template-columns: 313.75px 313.75px 313.75px 313.75px;
gap: 5px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 77x |
| column/nowrap | 30x |

**Gap values:** `10px`, `12px`, `20px`, `5px`, `60px`, `80px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 2 | Yes | 8498px |
| tablet (768px) | 16px | No | 2 | Yes | 9675px |
| desktop (1280px) | 16px | No | 4 | Yes | 6380px |
| wide (1920px) | 16px | No | 4 | Yes | 6629px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `8498px` → `9675px`

**768px → 1280px** (tablet → desktop):
- H1 size: `48px` → `64px`
- Max grid columns: `2` → `4`
- Page height: `9675px` → `6380px`

**1280px → 1920px** (desktop → wide):
- Page height: `6380px` → `6629px`

## Interaction States

### Link Hover

```css
color: rgb(139, 142, 156) → rgb(193, 192, 201);
border-color: rgb(139, 142, 156) → rgb(193, 192, 201);
outline: rgb(139, 142, 156) none 3px → rgb(193, 192, 201) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 3 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#dad7de` | `#25252d` | 10.68:1 | AAA |

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 10 !important rules — prefer specificity over overrides
- 74% of CSS is unused — consider purging
- 957 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | circle | 2 | brand |

```css
background: radial-gradient(circle, rgb(142, 108, 228), rgb(114, 79, 201));
```

## Z-Index Map

**7 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,10000 | div.p.u.b.l.i.c.-.s.i.t.e.-.h.e.a.d.e.r._._.m.o.b.i.l.e.-.m.e.n.u, div.p.u.b.l.i.c.-.s.i.t.e.-.h.e.a.d.e.r._._.m.o.b.i.l.e.-.t.o.g.g.l.e, div.u.s.p.-.c.o.n.t.a.i.n.e.r |
| dropdown | 100,100 | div.p.u.b.l.i.c.-.s.i.t.e.-.h.e.a.d.e.r |
| base | 0,2 | img.t.i.m.e.l.i.n.e.-.s.v.g, div.p.r.i.c.i.n.g.-.u.n.i.c.o.r.n, div.m.x.-.a.u.t.o. .f.o.o.t.e.r.-.l.i.g.h.t |

**Issues:**
- [object Object]

## SVG Icons

**9 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 3 |
| sm | 1 |
| md | 5 |

**Icon colors:** `var(--accent-color)`, `var(--font-secondary-color)`, `var(--font-tertiary-color)`, `currentColor`, `rgb(0, 0, 0)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Overused Grotesk | self-hosted | 400, 500, 700, normal | normal |
| Sprat | self-hosted | 500 | normal |
| IBM Plex Mono | google-fonts | 400 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&display=swap`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 4 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 3 | objectFit: cover, borderRadius: 50%, shape: circular |
| thumbnail | 2 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (3x), 4.83:1 (2x), 3:2 (2x), 16:9 (1x), 2.05:1 (1x), 3.52:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `250ms` | 250 |
| `md` | `300ms` | 300 |

## Component Anatomy

### card — 19 instances

**Slots:** description, media

### button — 8 instances

**Slots:** label
**Variants:** primary · secondary
**Sizes:** small · large

| variant | count | sample label |
|---|---|---|
| primary | 4 | Sign up |
| secondary | 3 | Login |
| default | 1 | Start creating |

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **sign** (3)
- **login** (2)
- **get** (2)
- **start** (1)

### Button Copy Patterns

- "sign up" (3×)
- "login" (2×)
- "start creating" (1×)
- "get started for free" (1×)
- "get started with legend" (1×)

### Sample Headings

> Unlock a Whole New Dimension of Web Design
> 75+ powerful effects
> Time based and interaction events
> Built for speed
> Embed on your favorite platform
> Pricing
> Free
> Legend
> Start exploring

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Create enchanting WebGL effects, motion, and interactivity — in minutes, not hours. Unicorn Studio makes WebGL easy for designers to embed in Framer, Webflow, or any website.

Alternates: legal (0.4), docs (0.3)

## Section Roles

Reading order (top→bottom): content → testimonial → content → pricing-table → hero → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | — | 0.3 |
| 1 | testimonial | Unlock a Whole New Dimension of Web Design | 0.8 |
| 2 | content | — | 0.3 |
| 3 | pricing-table | Pricing | 0.9 |
| 4 | hero | Start exploring | 0.85 |
| 5 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.318 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `mixed` (confidence 0.1)
**Counts:** total 10, svg 2, icon 3, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** soft

## Component Screenshots

11 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--primary--small | 0 | 67 × 28 | `screenshots/button-primary-small-0.png` |
| button--secondary--small | 0 | 56 × 26 | `screenshots/button-secondary-small-0.png` |
| button--primary--large | 0 | 240 × 40 | `screenshots/button-primary-large-0.png` |
| button--primary--large | 1 | 98 × 40 | `screenshots/button-primary-large-1.png` |
| button--secondary--large | 0 | 240 × 38 | `screenshots/button-secondary-large-0.png` |
| button--default--large | 0 | 141 × 38 | `screenshots/button-default-large-0.png` |
| card--default | 0 | 633 × 490 | `screenshots/card-default-0.png` |
| card--default | 1 | 633 × 490 | `screenshots/card-default-1.png` |
| card--default | 2 | 633 × 490 | `screenshots/card-default-2.png` |
| button--secondary | 0 | 330 × 32 | `screenshots/button-secondary-0.png` |
| button--primary | 0 | 330 × 34 | `screenshots/button-primary-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times New Roman` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
