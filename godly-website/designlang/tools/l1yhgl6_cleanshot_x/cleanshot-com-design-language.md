# Design Language: CleanShot X for Mac

> Extracted from `https://cleanshot.com` on July 5, 2026
> 793 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0669ff` | rgb(6, 105, 255) | hsl(216, 100%, 51%) | 57 |
| Secondary | `#004ec5` | rgb(0, 78, 197) | hsl(216, 100%, 39%) | 1 |
| Accent | `#e2eeff` | rgb(226, 238, 255) | hsl(215, 100%, 94%) | 5 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 1233 |
| `#333333` | hsl(0, 0%, 20%) | 86 |
| `#f6f6f6` | hsl(0, 0%, 96%) | 53 |
| `#ffffff` | hsl(0, 0%, 100%) | 30 |
| `#666666` | hsl(0, 0%, 40%) | 12 |
| `#dedede` | hsl(0, 0%, 87%) | 2 |

### Background Colors

Used on large-area elements: `#ffffff`, `#000000`, `#f6f6f6`, `#fafafa`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#333333`, `#666666`, `#0669ff`, `#ffffff`, `#2ccb89`, `#1da1f2`, `#dedede`

### Gradients

```css
background-image: linear-gradient(270deg, rgb(255, 255, 255) 50%, rgba(255, 255, 255, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 1233 |
| `#0000ee` | text, border | 150 |
| `#333333` | text, border | 86 |
| `#0669ff` | text, border, background | 57 |
| `#f6f6f6` | background | 53 |
| `#ffffff` | background, text, border | 30 |
| `#1da1f2` | text, border | 24 |
| `#666666` | text, border | 12 |
| `#e2eeff` | background | 5 |
| `#2ccb89` | text, border, background | 5 |
| `#dedede` | text, border | 2 |
| `#004ec5` | background | 1 |

## Typography

### Font Families

- **Inter** — used for all (793 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 48px | 3rem | 700 | 60px | normal | div, a, span |
| 40px | 2.5rem | 700 | 50px | normal | h1 |
| 36px | 2.25rem | 700 | 45px | normal | h2 |
| 32px | 2rem | 400 | 48px | normal | div |
| 20px | 1.25rem | 700 | 32px | normal | a, svg, path, h3 |
| 18px | 1.125rem | 400 | 28.8px | normal | p, div |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 14px | 0.875rem | 700 | 18.9px | normal | span, a, button, div |
| 12px | 0.75rem | 700 | 16.2px | normal | div |
| 10px | 0.625rem | 700 | 13.5px | normal | span |

### Heading Scale

```css
h1 { font-size: 40px; font-weight: 700; line-height: 50px; }
h2 { font-size: 36px; font-weight: 700; line-height: 45px; }
h3 { font-size: 20px; font-weight: 700; line-height: 32px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (647x), `700` (146x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-15 | 15px | 0.9375rem |
| spacing-38 | 38px | 2.375rem |
| spacing-43 | 43px | 2.6875rem |
| spacing-50 | 50px | 3.125rem |
| spacing-60 | 60px | 3.75rem |
| spacing-65 | 65px | 4.0625rem |
| spacing-75 | 75px | 4.6875rem |
| spacing-80 | 80px | 5rem |
| spacing-90 | 90px | 5.625rem |
| spacing-94 | 94px | 5.875rem |
| spacing-100 | 100px | 6.25rem |
| spacing-122 | 122px | 7.625rem |
| spacing-138 | 138px | 8.625rem |
| spacing-150 | 150px | 9.375rem |
| spacing-180 | 180px | 11.25rem |
| spacing-200 | 200px | 12.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 8px | 34 |
| lg | 16px | 6 |
| xl | 20px | 21 |
| full | 28px | 6 |
| full | 50px | 4 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgb(226, 238, 255) 0px 0px 0px 4px;
```

**xl** — blur: 20px
```css
box-shadow: rgba(14, 12, 27, 0.05) 0px 14px 20px -8px;
```

**xl** — blur: 24px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 16px 24px 0px;
```

**xl** — blur: 50px
```css
box-shadow: rgba(0, 0, 0, 0.25) 0px 24px 50px 0px;
```

## CSS Custom Properties

### Colors

```css
--vc-clr-primary: #000;
--vc-clr-secondary: #090f207f;
--vc-nav-border-radius: 0;
--vc-nav-color: var(--vc-clr-primary);
--vc-nav-color-hover: var(--vc-clr-secondary);
--vc-pgn-border-radius: 0;
--vc-pgn-background-color: var(--vc-clr-secondary);
--vc-pgn-active-color: var(--vc-clr-primary);
```

### Spacing

```css
--vc-pgn-margin: 4px;
```

### Other

```css
--vc-clr-white: #fff;
--vc-icn-width: 1.2em;
--vc-nav-width: 30px;
--vc-nav-height: 30px;
--vc-nav-background: transparent;
--vc-pgn-width: 12px;
--vc-pgn-height: 4px;
```

### Dependencies

```css
--vc-nav-color: --vc-clr-primary;
--vc-nav-color-hover: --vc-clr-secondary;
--vc-pgn-background-color: --vc-clr-secondary;
--vc-pgn-active-color: --vc-clr-primary;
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
| xs | 350px | max-width |
| xs | 360px | max-width |
| xs | 375px | max-width |
| sm | 450px | max-width |
| sm | 460px | max-width |
| sm | 467px | max-width |
| sm | 500px | max-width |
| sm | 600px | max-width |
| sm | 638px | max-width |
| sm | 650px | max-width |
| sm | 700px | max-width |
| md | 720px | max-width |
| md | 800px | max-width |
| md | 801px | min-width |
| 850px | 850px | max-width |
| 851px | 851px | min-width |
| 880px | 880px | max-width |
| 900px | 900px | max-width |
| lg | 970px | max-width |
| lg | 971px | min-width |
| lg | 980px | max-width |
| lg | 1000px | max-width |
| lg | 1050px | max-width |
| 1100px | 1100px | max-width |
| 1150px | 1150px | max-width |
| 1160px | 1160px | max-width |
| xl | 1250px | max-width |
| xl | 1300px | max-width |
| 1350px | 1350px | max-width |

## Transitions & Animations

**Durations:** `0.1s`, `0.15s`, `0.2s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: color 0.1s;
transition: background 0.15s;
transition: 0.1s;
transition: opacity 0.2s;
transition: transform 0.2s, -webkit-transform 0.2s;
transition: 0.15s;
transition: background 0.3s;
transition: fill 0.3s;
transition: opacity 0.3s;
```

### Keyframe Animations

**shake**
```css
@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0px, 0px); }
  20%, 80% { transform: translate3d(2px, 0px, 0px); }
  30%, 50%, 70% { transform: translate3d(-4px, 0px, 0px); }
  40%, 60% { transform: translate3d(4px, 0px, 0px); }
}
```

**shake**
```css
@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0px, 0px); }
  20%, 80% { transform: translate3d(2px, 0px, 0px); }
  30%, 50%, 70% { transform: translate3d(-4px, 0px, 0px); }
  40%, 60% { transform: translate3d(4px, 0px, 0px); }
}
```

**loading-6277d510**
```css
@keyframes loading-6277d510 {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**loading-6277d510**
```css
@keyframes loading-6277d510 {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**slide-c508646a**
```css
@keyframes slide-c508646a {
  0% { background-position: right 0px; }
  100% { background-position: right -572px; }
}
```

**slide-c508646a**
```css
@keyframes slide-c508646a {
  0% { background-position: right 0px; }
  100% { background-position: right -572px; }
}
```

**dash-45f3b2b8**
```css
@keyframes dash-45f3b2b8 {
  100% { stroke-dashoffset: 0; }
}
```

**dash-45f3b2b8**
```css
@keyframes dash-45f3b2b8 {
  100% { stroke-dashoffset: 0; }
}
```

**icons-45f3b2b8**
```css
@keyframes icons-45f3b2b8 {
  0% { opacity: 1; }
  10% { opacity: 0; }
  60% { opacity: 0; }
  70% { opacity: 1; }
}
```

**icons-45f3b2b8**
```css
@keyframes icons-45f3b2b8 {
  0% { opacity: 1; }
  10% { opacity: 0; }
  60% { opacity: 0; }
  70% { opacity: 1; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (6 instances)

```css
.button {
  background-color: rgb(6, 105, 255);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 40px;
  border-radius: 28px;
}
```

### Cards (2 instances)

```css
.card {
  background-color: rgb(0, 0, 0);
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.25) 0px 24px 50px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  border-color: rgb(6, 105, 255);
  border-radius: 28px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 25px;
}
```

### Links (65 instances)

```css
.link {
  color: rgb(51, 51, 51);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: fixed;
  box-shadow: rgba(14, 12, 27, 0.05) 0px 14px 20px -8px;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(250, 250, 250);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (2 instances)

```css
.modal {
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (3 instances)

```css
.dropdown {
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

### Badges (9 instances)

```css
.badge {
  background-color: rgb(226, 238, 255);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Avatars (15 instances)

```css
.avatar {
  border-radius: 10px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgb(6, 105, 255);
  color: rgb(255, 255, 255);
  padding: 0px 25px 0px 25px;
  border-radius: 20px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 700;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(246, 246, 246);
  color: rgb(0, 0, 0);
  padding: 0px 40px 0px 40px;
  border-radius: 28px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 700;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 0px 25px 0px 25px;
  border-radius: 28px;
  border: 1px solid rgb(6, 105, 255);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**1 grid containers** and **157 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1224px | 102.391px |
| 500px | 0px |
| 600px | 0px |
| 100% | 0px |
| 810px | 0px |
| 640px | 0px |
| 764px | 0px |
| 665px | 0px |
| 300px | 0px |
| 800px | 102.391px |
| 750px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 318.406px 320.406px 316.406px;
gap: 60px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 137x |
| row-reverse/nowrap | 4x |
| row/wrap | 2x |
| column/nowrap | 14x |

**Gap values:** `60px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 1 | No | 13056px |
| tablet (768px) | 16px | No | 2 | No | 12691px |
| desktop (1280px) | 16px | No | 3 | No | 10308px |
| wide (1920px) | 16px | No | 3 | No | 10824px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `1` → `2`
- Page height: `13056px` → `12691px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `2` → `3`
- Page height: `12691px` → `10308px`

**1280px → 1920px** (desktop → wide):
- H1 size: `40px` → `48px`
- Page height: `10308px` → `10824px`

## Interaction States

### Button States

**"Buy now"**
```css
/* Hover */
background-color: rgb(6, 105, 255) → rgb(0, 80, 201);
```
```css
/* Focus */
background-color: rgb(6, 105, 255) → rgb(0, 78, 197);
box-shadow: none → rgba(6, 105, 255, 0.3) 0px 0px 0px 3px;
```

**"Buy now"**
```css
/* Hover */
background-color: rgb(6, 105, 255) → rgb(0, 80, 201);
```
```css
/* Focus */
background-color: rgb(6, 105, 255) → rgb(0, 78, 197);
box-shadow: none → rgba(6, 105, 255, 0.3) 0px 0px 0px 4px;
```

**"How it works"**
```css
/* Hover */
background-color: rgb(246, 246, 246) → rgb(224, 224, 224);
```
```css
/* Focus */
background-color: rgb(246, 246, 246) → rgb(222, 222, 222);
box-shadow: none → rgba(0, 0, 0, 0.1) 0px 0px 0px 4px;
```

### Link Hover

```css
color: rgb(102, 102, 102) → rgb(0, 0, 0);
border-color: rgb(102, 102, 102) → rgb(0, 0, 0);
outline: rgb(102, 102, 102) none 3px → rgb(0, 0, 0) none 3px;
```

### Input Focus

```css
border-color: rgb(233, 233, 233) → rgb(6, 105, 255);
box-shadow: rgba(0, 0, 0, 0.05) 0px 3px 7px 0px → rgb(226, 238, 255) 0px 0px 0px 4px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 0%** — 0 passing, 3 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#0669ff` | `#e2eeff` | 4:1 | FAIL | span (3x) |

## Design System Score

**Overall: 75/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 92/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 0/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Good CSS variable tokenization

**Issues:**
- 3 WCAG contrast failures
- 293 !important rules — prefer specificity over overrides
- 80% of CSS is unused — consider purging
- 2865 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 270deg | 2 | brand |

```css
background: linear-gradient(270deg, rgb(255, 255, 255) 50%, rgba(255, 255, 255, 0));
```

## Z-Index Map

**6 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,9999 | div.p.l.a.y.e.r.-.m.o.d.a.l |
| dropdown | 100,100 | div.n.a.v.-.b.a.r. .-.s.t.i.c.k.y, div.c.o.l.-.1.2.2.4 |
| sticky | 99,99 | div.m.e.n.u.-.o.v.e.r.l.a.y |
| base | 0,2 | svg.a.c.t.i.v.e.-.b.o.r.d.e.r, svg.a.c.t.i.v.e.-.b.o.r.d.e.r, svg.a.c.t.i.v.e.-.b.o.r.d.e.r |

## SVG Icons

**17 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 11 |
| sm | 3 |
| md | 2 |
| xl | 1 |

**Icon colors:** `rgb(6, 105, 255)`, `rgb(0, 0, 0)`, `black`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter | self-hosted | 400, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 51 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 14 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 3 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (48x), 4:3 (17x), 4.38:1 (1x), 3:2 (1x), 6.33:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `loading-ed25e6bc` | rotate | transform | 4 |
| `loading-ed25e6bc` | rotate | transform | 4 |
| `loading-ed25e6bc` | rotate | transform | 4 |
| `loading-ed25e6bc` | rotate | transform | 4 |

## Component Anatomy

### button — 7 instances

**Slots:** label
**Variants:** primary · secondary
**Sizes:** small

| variant | count | sample label |
|---|---|---|
| primary | 5 | Buy now |
| default | 1 | Buy now |
| secondary | 1 | How it works |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **buy** (4)
- **how** (1)
- **learn** (1)
- **subscribe** (1)

### Button Copy Patterns

- "buy now" (4×)
- "how it works" (1×)
- "learn more" (1×)
- "subscribe" (1×)

### Sample Headings

> Capture your Mac’s screen like a pro.
> Quick Access
> Annotate
> CleanShot Cloud
> Scrolling capture
> Screen recording
> Self-timer
> Scale down Retina
> Crosshair mode
> Custom wallpaper

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** CleanShot X is the best screenshot and screen recording app for Mac with a built-in annotation tool, Cloud uploading, scrolling capture, and a lot more.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): hero → content → testimonial → feature-grid → testimonial → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | hero | Capture your Mac’s screen like a pro. | 0.85 |
| 1 | content | — | 0.3 |
| 2 | testimonial | Quick Access | 0.8 |
| 3 | feature-grid | Self-timer | 0.8 |
| 4 | testimonial | — | 0.8 |
| 5 | content | — | 0.3 |
| 6 | content | — | 0.3 |
| 7 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.396 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.049)
**Counts:** total 68, svg 35, icon 30, screenshot-like 0, photo-like 2
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| pricing | https://cleanshot.com/pricing | ok |

## Component Screenshots

7 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 110 × 40 | `screenshots/button-default-0.png` |
| button--primary--small | 0 | 110 × 40 | `screenshots/button-primary-small-0.png` |
| button--primary | 0 | 148 × 56 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 171 × 56 | `screenshots/button-primary-1.png` |
| button--primary | 2 | 148 × 56 | `screenshots/button-primary-2.png` |
| button--secondary | 0 | 214 × 56 | `screenshots/button-secondary-0.png` |
| input--default | 0 | 419 × 55 | `screenshots/input-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
