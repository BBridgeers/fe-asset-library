# Design Language: New Genre — Global Design & Technology Studio

> Extracted from `https://newgenre.studio/` on July 5, 2026
> 1232 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#99a1af` | rgb(153, 161, 175) | hsl(218, 12%, 64%) | 25 |
| Secondary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 740 |
| Accent | `#1e1310` | rgb(30, 19, 16) | hsl(13, 30%, 9%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 1315 |
| `#f9fafb` | hsl(210, 20%, 98%) | 80 |
| `#767676` | hsl(0, 0%, 46%) | 11 |
| `#44546b` | hsl(215, 22%, 34%) | 9 |

### Background Colors

Used on large-area elements: `#ffffff`, `#99a1af`, `#1e1310`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#0c1018`, `#f9fafb`

### Gradients

```css
background-image: linear-gradient(rgb(40, 14, 1) 0%, rgb(24, 38, 68) 15.2608%, rgb(90, 118, 159) 30.284%, rgb(135, 161, 196) 43.3787%, rgb(193, 211, 230) 58.8313%, rgb(254, 249, 225) 79.7139%, rgb(247, 243, 240) 100%);
```

```css
background-image: linear-gradient(rgb(247, 243, 240) 6.92392%, rgba(255, 255, 255, 0) 100%);
```

```css
background-image: linear-gradient(270deg, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%);
```

```css
background-image: linear-gradient(rgba(11, 15, 23, 0) 0%, rgba(0, 0, 0, 0.2) 100%);
```

```css
background-image: radial-gradient(75% 300% at 109.6% 147.1%, rgb(255, 230, 0) 0%, rgb(237, 148, 84) 29.5837%, rgba(153, 161, 175, 0.06) 100%);
```

```css
background-image: linear-gradient(rgba(247, 243, 240, 0) 0%, rgba(241, 189, 122, 0.97) 17.3899%, rgb(252, 190, 109) 32.9462%, rgb(228, 108, 68) 51.4622%, rgb(84, 37, 18) 78.2939%, rgb(30, 19, 16) 100%);
```

```css
background-image: linear-gradient(rgb(30, 19, 16) 25.1883%, rgb(144, 60, 39) 50.2763%, rgb(228, 108, 68) 76.0487%, rgb(237, 148, 84) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 1315 |
| `#0000ee` | text, border | 740 |
| `#0c1018` | text, border, background | 345 |
| `#f9fafb` | background, text, border | 80 |
| `#99a1af` | background | 25 |
| `#767676` | border | 11 |
| `#44546b` | background | 9 |
| `#1e1310` | background | 1 |

## Typography

### Font Families

- **Saans Variable** — used for all (148 elements)
- **Serrif Condensed Regular** — used for all (49 elements)
- **Times New Roman** — used for body (47 elements)
- **Inter** — used for body (4 elements)
- **Saans Medium** — used for body (2 elements)
- **Saans Regular** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 64px | 4rem | 400 | 67.2px | -1.28px | h2, span |
| 56px | 3.5rem | 400 | 58.8px | -1.12px | h2, span, h3 |
| 28px | 1.75rem | 400 | 30.8px | -0.28px | h2, p, h3 |
| 21px | 1.3125rem | 400 | 24.15px | -0.21px | p |
| 17.5px | 1.0938rem | 400 | 20.125px | -0.175px | p, span, div |
| 14px | 0.875rem | 400 | normal | normal | html, head, meta, title |
| 12.25px | 0.7656rem | 400 | 13.475px | -0.1225px | p, span, a |
| 12px | 0.75rem | 400 | normal | normal | body, script, div, style |
| 10.5px | 0.6563rem | 400 | 10.5px | -0.105px | p, a |

### Heading Scale

```css
h2 { font-size: 64px; font-weight: 400; line-height: 67.2px; }
h2 { font-size: 56px; font-weight: 400; line-height: 58.8px; }
h2 { font-size: 28px; font-weight: 400; line-height: 30.8px; }
```

### Body Text

```css
body { font-size: 17.5px; font-weight: 400; line-height: 20.125px; }
```

### Font Weights in Use

`400` (1224x), `500` (4x), `300` (2x), `380` (1x), `570` (1x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-16 | 16px | 1rem |
| spacing-24 | 24px | 1.5rem |
| spacing-32 | 32px | 2rem |
| spacing-48 | 48px | 3rem |
| spacing-52 | 52px | 3.25rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 1 |
| md | 8px | 33 |
| lg | 16px | 25 |
| full | 50px | 3 |
| full | 90px | 1 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset;
```

## CSS Custom Properties

### Colors

```css
--swiper-theme-color: #007aff;
```

### Spacing

```css
--swiper-navigation-size: 44px;
```

### Other

```css
--one-if-corner-shape-supported: 1;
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
| 0px | 0px | min-width |
| md | 767px | max-width |
| md | 768px | max-width |
| lg | 1023px | max-width |
| lg | 1024px | max-width |
| 1439px | 1439px | max-width |
| 1440px | 1440px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.4s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: background-color 0.4s ease-in-out;
transition: transform;
transition: box-shadow, background;
transition: background, box-shadow;
transition: color 0.3s cubic-bezier(0.12, 0.23, 0.5, 1);
```

### Keyframe Animations

**__framer-loading-spin**
```css
@keyframes __framer-loading-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (5 instances)

```css
.button {
  background-color: rgba(0, 102, 255, 0);
  color: rgba(249, 250, 251, 0.4);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (1 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 16px;
  box-shadow: rgba(0, 0, 0, 0.05) 0px 0px 0px 1px inset;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (14 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  border-color: rgb(118, 118, 118);
  border-radius: 0px;
  font-size: 12px;
  padding-top: 1px;
  padding-right: 2px;
}
```

### Links (42 instances)

```css
.link {
  color: rgb(0, 0, 238);
  font-size: 12px;
  font-weight: 400;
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
  position: relative;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(30, 19, 16);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 12px;
}
```

### ProgressBars (1 instances)

```css
.progressBar {
  color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(12, 16, 24);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(12, 16, 24);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(153, 161, 175, 0.06);
  color: rgb(0, 0, 0);
  padding: 16px 24px 16px 24px;
  border-radius: 90px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 12px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 102, 255, 0);
  color: rgba(249, 250, 251, 0.4);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgba(249, 250, 251, 0.4);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(153, 161, 175, 0.06);
  color: rgb(12, 16, 24);
  padding: 16px 16px 16px 16px;
  border-radius: 50px;
  border: 0px none rgb(12, 16, 24);
  font-size: 14px;
  font-weight: 570;
```

## Layout System

**1 grid containers** and **396 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1440px | 0px |
| 1100px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 373.328px 373.328px 373.344px;
gap: 16px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 225x |
| row/nowrap | 157x |
| row/wrap | 10x |
| column/wrap | 4x |

**Gap values:** `10px`, `12px`, `16px`, `20px`, `24px`, `26px`, `32px`, `32px 0px`, `48px`, `4px`, `56px`, `64px`, `6px`, `8px`, `8px 14px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | Yes | 1 | No | 11957px |
| tablet (768px) | 12px | Yes | 2 | No | 14066px |
| desktop (1280px) | 12px | Yes | 3 | No | 12170px |
| wide (1920px) | 12px | Yes | 3 | No | 15193px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `1` → `2`
- Page height: `11957px` → `14066px`

**768px → 1280px** (tablet → desktop):
- H1 size: `n/a` → `64px`
- Max grid columns: `2` → `3`
- Page height: `14066px` → `12170px`

**1280px → 1920px** (desktop → wide):
- H1 size: `64px` → `72px`
- Page height: `12170px` → `15193px`

## Interaction States

### Button States

**"Sign me up"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"london@newgenre.studio"**
```css
/* Hover */
color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
border-color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
outline: rgba(249, 250, 251, 0.4) none 3px → rgba(249, 250, 251, 0.6) none 3px;
```
```css
/* Focus */
color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
border-color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
outline: rgba(249, 250, 251, 0.4) none 3px → rgba(249, 250, 251, 0.6) none 3px;
```

**"+44 20 4572 6788"**
```css
/* Hover */
color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
border-color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
outline: rgba(249, 250, 251, 0.4) none 3px → rgba(249, 250, 251, 0.6) none 3px;
```
```css
/* Focus */
color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
border-color: rgba(249, 250, 251, 0.4) → rgba(249, 250, 251, 0.6);
outline: rgba(249, 250, 251, 0.4) none 3px → rgba(249, 250, 251, 0.6) none 3px;
```

### Link Hover

```css
background-color: rgba(0, 0, 0, 0) → rgba(227, 227, 227, 0.082);
```

### Input Focus

```css
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 82/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 6 font families — consider limiting to 2 (heading + body)
- 23 !important rules — prefer specificity over overrides
- 99% of CSS is unused — consider purging
- 4920 duplicate CSS declarations

## Gradients

**7 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 7 | complex |
| linear | — | 2 | brand |
| linear | 270deg | 2 | brand |
| linear | — | 2 | brand |
| radial | — | 4 | bold |
| linear | — | 6 | complex |
| linear | — | 4 | bold |

```css
background: linear-gradient(rgb(40, 14, 1) 0%, rgb(24, 38, 68) 15.2608%, rgb(90, 118, 159) 30.284%, rgb(135, 161, 196) 43.3787%, rgb(193, 211, 230) 58.8313%, rgb(254, 249, 225) 79.7139%, rgb(247, 243, 240) 100%);
background: linear-gradient(rgb(247, 243, 240) 6.92392%, rgba(255, 255, 255, 0) 100%);
background: linear-gradient(270deg, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%);
background: linear-gradient(rgba(11, 15, 23, 0) 0%, rgba(0, 0, 0, 0.2) 100%);
background: radial-gradient(75% 300% at 109.6% 147.1%, rgb(255, 230, 0) 0%, rgb(237, 148, 84) 29.5837%, rgba(153, 161, 175, 0.06) 100%);
```

## Z-Index Map

**13 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483647,2147483647 | iframe.s.t.a.t.u.s._.h.i.d.d.e.n |
| dropdown | 100,999 | div, div |
| sticky | 10,10 | div.f.r.a.m.e.r.-.w.7.i.9.z.w.-.c.o.n.t.a.i.n.e.r, div |
| base | 0,8 | div.f.r.a.m.e.r.-.e.d.v.q.8.e.-.c.o.n.t.a.i.n.e.r, div, div |

**Issues:**
- [object Object]

## SVG Icons

**5 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 1 |
| xl | 3 |

**Icon colors:** `rgb(0, 0, 0)`, `black`, `white`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Fragment Mono | cdn | 400 | normal |
| Saans Regular | self-hosted | 380 | normal |
| Saans Medium | self-hosted | 400, 570, normal | normal |
| Saans Variable | self-hosted | 300, 400, normal | normal |
| Serrif Condensed Regular | self-hosted | 400, normal | normal |
| Saans Light | self-hosted | 300 | normal |
| Saans Variable Light | self-hosted | 300 | normal |
| Inter | self-hosted | 400, 500, 600, 700, 900 | normal, italic |
| Phosphor | self-hosted | 400, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 13 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 6 | objectFit: contain, borderRadius: 0px, shape: square |
| hero | 5 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (9x), 21:9 (6x), 1:1 (5x), 16:9 (4x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `md` | `300ms` | 300 |

### Easing Families

- **ease-in-out** (1 uses) — `ease`
- **ease-out** (1 uses) — `cubic-bezier(0.12, 0.23, 0.5, 1)`

## Component Anatomy

### button — 6 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** we→you · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **sign** (1)
- **london** (1)
- **sf** (1)

### Button Copy Patterns

- "sign me up" (1×)
- "london@newgenre.studio" (1×)
- "+44 20 4572 6788" (1×)
- "sf@newgenre.studio" (1×)
- "+1 650 466 6274" (1×)

### Sample Headings

> We create strategies, brand systems, digital products, and experiences for the world's most disruptive thinkers.
> Our trusted partners, from bold startups to global icons
> Our work, from petal to planet
> Overmind
> Sylvera

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** We are a global design & technology studio creating strategies, brand systems, digital products, and experiences with the world's most disruptive thinkers.

## Section Roles

Reading order (top→bottom): testimonial → nav → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | testimonial | We create strategies, brand systems, digital products, and experiences for the w | 0.8 |
| 3 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.308 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 90px |
| backdrop-filter in use | no |
| Gradients | 7 |

## Imagery Style

**Label:** `photography` (confidence 0.375)
**Counts:** total 24, svg 0, icon 0, screenshot-like 0, photo-like 16
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Library

**Detected:** `vuetify` (confidence 0.9)

Evidence:
- 36 v-* classes

## Component Screenshots

4 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| input--default | 0 | 336 × 17 | `screenshots/input-default-0.png` |
| button--default | 0 | 120 × 46 | `screenshots/button-default-0.png` |
| button--default | 1 | 167 × 20 | `screenshots/button-default-1.png` |
| button--default | 2 | 126 × 20 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Saans Variable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
