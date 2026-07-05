# Design Language: Augen Pro

> Extracted from `https://augen.pro/?ref=godly` on July 4, 2026
> 599 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0071e3` | rgb(0, 113, 227) | hsl(210, 100%, 45%) | 198 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#0f1012` | hsl(220, 9%, 6%) | 463 |
| `#f2f2f4` | hsl(240, 8%, 95%) | 356 |
| `#000000` | hsl(0, 0%, 0%) | 176 |
| `#5e5e5e` | hsl(0, 0%, 37%) | 14 |
| `#ffffff` | hsl(0, 0%, 100%) | 12 |
| `#787878` | hsl(0, 0%, 47%) | 11 |
| `#1d1e20` | hsl(220, 5%, 12%) | 1 |

### Background Colors

Used on large-area elements: `#efefef`, `#ffffff`, `#f2f2f4`, `#fdfdfd`, `#0f1012`, `#1d1e20`, `#0071e3`

### Text Colors

Text color palette: `#000000`, `#0f1012`, `#0071e3`, `#020201`, `#f2f2f4`, `#ffffff`, `#5e5e5e`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#0f1012` | text, border, background | 463 |
| `#f2f2f4` | background, text, border | 356 |
| `#0071e3` | text, border, background | 198 |
| `#000000` | text, border | 176 |
| `#5e5e5e` | text, border | 14 |
| `#ffffff` | background, text, border | 12 |
| `#787878` | background | 11 |
| `#1d1e20` | background | 1 |

## Typography

### Font Families

- **PP Neue Montreal** — used for all (599 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 124.444px | 7.7778rem | 300 | 149.333px | 0.995556px | h2, div |
| 35px | 2.1875rem | 350 | 42px | -0.7px | h2, div |
| 25px | 1.5625rem | 350 | 30px | -0.5px | h1, div, p, span |
| 18px | 1.125rem | 350 | 21.6px | -0.36px | div, input, span, a |
| 16px | 1rem | 350 | 19.2px | -0.32px | p, span, div |
| 14px | 0.875rem | 350 | 16.8px | -0.28px | button, a, span, div |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, rect, path |
| 12px | 0.75rem | 350 | 14.4px | -0.24px | a, span, svg, path |
| 10px | 0.625rem | 350 | normal | normal | html, head, meta, title |

### Heading Scale

```css
h2 { font-size: 124.444px; font-weight: 300; line-height: 149.333px; }
h2 { font-size: 35px; font-weight: 350; line-height: 42px; }
h1 { font-size: 25px; font-weight: 350; line-height: 30px; }
h3 { font-size: 14px; font-weight: 350; line-height: 16.8px; }
h2 { font-size: 12px; font-weight: 350; line-height: 14.4px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 350; line-height: 16.8px; }
```

### Font Weights in Use

`350` (548x), `400` (47x), `300` (4x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-20 | 20px | 1.25rem |
| spacing-25 | 25px | 1.5625rem |
| spacing-34 | 34px | 2.125rem |
| spacing-42 | 42px | 2.625rem |
| spacing-57 | 57px | 3.5625rem |
| spacing-60 | 60px | 3.75rem |
| spacing-65 | 65px | 4.0625rem |
| spacing-72 | 72px | 4.5rem |
| spacing-76 | 76px | 4.75rem |
| spacing-82 | 82px | 5.125rem |
| spacing-94 | 94px | 5.875rem |
| spacing-98 | 98px | 6.125rem |
| spacing-104 | 104px | 6.5rem |
| spacing-107 | 107px | 6.6875rem |
| spacing-116 | 116px | 7.25rem |
| spacing-124 | 124px | 7.75rem |
| spacing-128 | 128px | 8rem |
| spacing-133 | 133px | 8.3125rem |
| spacing-151 | 151px | 9.4375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 2 |
| md | 10px | 11 |
| full | 26px | 1 |
| full | 50px | 1 |
| full | 54px | 5 |
| full | 63px | 11 |
| full | 94px | 6 |

## CSS Custom Properties

### Colors

```css
--color-black: #000;
--color-blue: #0071e3;
--color-green: #00b982;
--color-greyDark: #1d1e20;
--color-greyLight: #efefef;
--color-greyLighter: #f8f8f8;
--color-offBlack: #0f1012;
--color-offWhite: #f2f2f4;
--color-orange: #ff5102;
--color-yellow: #fca311;
--color-white: #fff;
```

### Typography

```css
--font-base: "PP Neue Montreal";
```

### Other

```css
--header-height: 7.9rem;
--grid-columnCount: 5;
--grid-gutter: 2.5641025641vw;
--grid-outerGutter: 5.1282051282vw;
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
| 833px | 833px | max-width |
| 834px | 834px | min-width |
| lg | 1024px | min-width |
| 1440px | 1440px | min-width |

## Transitions & Animations

**Durations:** `0.3s`, `0.2s`, `0.4s`, `0.6s`

### Common Transitions

```css
transition: all;
transition: opacity 0.3s, visibility 0.3s;
transition: background-color 0.2s, color 0.2s;
transition: opacity 0.3s;
transition: opacity 0.2s;
transition: transform 0.3s, top 0.3s;
transition: opacity 0.4s, visibility 0.4s, background-color 0.3s;
transition: background-color 0.6s;
transition: background-color 0.3s, color 0.3s;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (12 instances)

```css
.button {
  background-color: rgba(120, 120, 120, 0.1);
  color: rgb(15, 16, 18);
  font-size: 13.3333px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Inputs (1 instances)

```css
.input {
  color: rgb(15, 16, 18);
  border-color: rgb(15, 16, 18);
  border-radius: 0px;
  font-size: 18px;
  padding-top: 1px;
  padding-right: 2px;
}
```

### Links (28 instances)

```css
.link {
  color: rgb(15, 16, 18);
  font-size: 14px;
  font-weight: 350;
}
```

### Navigation (70 instances)

```css
.navigatio {
  background-color: rgba(120, 120, 120, 0.1);
  color: rgb(15, 16, 18);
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
  background-color: rgb(15, 16, 18);
  color: rgb(242, 242, 244);
  padding-top: 44.4444px;
  padding-bottom: 35.5556px;
  font-size: 10px;
}
```

### Dropdowns (1 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(15, 16, 18);
  padding-top: 0px;
}
```

### Badges (18 instances)

```css
.badge {
  background-color: rgb(0, 113, 227);
  color: rgb(0, 113, 227);
  font-size: 14px;
  font-weight: 350;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 4 instances, 2 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(15, 16, 18);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(15, 16, 18);
  font-size: 14px;
  font-weight: 350;
```

**Variant 2** (1 instance)

```css
  background: rgba(255, 255, 255, 0.3);
  color: rgb(15, 16, 18);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(15, 16, 18);
  font-size: 13.3333px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(12, 13, 15, 0.05);
  color: rgb(2, 2, 1);
  padding: 0px 0px 0px 0px;
  border-radius: 26px;
  border: 0px none rgb(2, 2, 1);
  font-size: 13.3333px;
  font-weight: 400;
```

## Layout System

**17 grid containers** and **75 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 711.111px | 0px |
| 718.222px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 5-column | 9x |
| 4-column | 6x |
| 1-column | 1x |
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 206.891px 206.891px 206.891px 206.891px 206.906px;
gap: normal 30.6954px;
grid-template-columns: 206.891px 206.891px 206.891px 206.891px 206.891px;
gap: normal 30.6954px;
grid-template-columns: 206.891px 206.891px 206.891px 206.891px 206.891px;
gap: normal 30.6954px;
grid-template-columns: 198.781px 198.781px 198.781px 239.312px 198.797px;
gap: normal 30.6954px;
grid-template-columns: 206.891px 206.891px 206.891px 206.906px;
gap: 40.8889px 30.6954px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 51x |
| column/nowrap | 24x |

**Gap values:** `0px 30.6954px`, `0px 35px`, `0px 38px`, `0px 50px`, `20px normal`, `22px normal`, `40.8889px 30.6954px`, `42px 30.6954px`, `42px normal`, `52px 30.6954px`, `5px normal`, `normal 21px`, `normal 22.2222px`, `normal 30.6954px`, `normal 3px`, `normal 5px`, `normal 60px`, `normal 6px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 10px | No | 5 | Yes | 7609px |
| tablet (768px) | 10px | No | 5 | Yes | 9372px |
| desktop (1280px) | 10px | Yes | 5 | No | 5843px |
| wide (1920px) | 10px | Yes | 5 | No | 7792px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `7609px` → `9372px`

**768px → 1280px** (tablet → desktop):
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Page height: `9372px` → `5843px`

**1280px → 1920px** (desktop → wide):
- H1 size: `25px` → `27px`
- Page height: `5843px` → `7792px`

## Interaction States

### Button States

**"Wearable"**
```css
/* Focus */
outline: rgb(15, 16, 18) none 3px → rgb(0, 113, 227) dashed 1px;
```

**"Neural"**
```css
/* Hover */
opacity: 0.352597 → 0.785814;
```
```css
/* Focus */
opacity: 0.352597 → 0.972009;
outline: rgb(15, 16, 18) none 3px → rgb(0, 113, 227) dashed 1px;
```

**"Search"**
```css
/* Hover */
opacity: 0.3 → 0.628137;
```
```css
/* Focus */
opacity: 0.3 → 0.924787;
outline: rgb(15, 16, 18) none 3px → rgb(0, 113, 227) dashed 1px;
```

### Link Hover

```css
opacity: 0.702779 → 0.988443;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 89/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 92/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 28 !important rules — prefer specificity over overrides
- 69% of CSS is unused — consider purging
- 3104 duplicate CSS declarations

## Z-Index Map

**4 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 101,101 | div.m.e.n.u. .o.f.f.-.w.h.i.t.e |
| base | -1,1 | button.b.a.c.k.g.r.o.u.n.d, div.p.a.g.e.-.b.a.c.k.g.r.o.u.n.d. .w.h.i.t.e, div.i.m.a.g.e.-.w.r.a.p.p.e.r |

## SVG Icons

**15 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 10 |
| md | 1 |
| lg | 1 |
| xl | 3 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| PP Neue Montreal | self-hosted | 300, 350 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (1x), 1:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `600ms` | 600 |

## Component Anatomy

### button — 5 instances

**Slots:** label
**Variants:** link

| variant | count | sample label |
|---|---|---|
| link | 3 | Wearable |
| default | 2 |  |

## Brand Voice

**Tone:** friendly · **Pronoun:** we-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **wearable** (1)
- **neural** (1)
- **search** (1)

### Button Copy Patterns

- "wearable" (1×)
- "neural" (1×)
- "search" (1×)

### Sample Headings

> Beyond Humanware.
> At Augen Pro
We make humans better
> Invisible Approach
> Our Progress
> The new Method
> At Augen Pro
We make humans better
> Invisible Approach
> Our Progress
> The new Method
> Where the future is wearable

## Page Intent

**Type:** `landing` (confidence 0.59)
**Description:** We design Pro-Human, AI-driven Invisible Computing that works effortlessly for you, enhancing life and unlocking limitless potential.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): hero → nav → content → content → content → content → content → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | hero | Beyond Humanware. | 0.85 |
| 2 | content | — | 0.3 |
| 3 | content | — | 0.3 |
| 4 | content | At Augen Pro
We make humans better | 0.3 |
| 5 | content | Invisible Approach | 0.3 |
| 6 | content | Our Progress | 0.3 |
| 7 | content | Scientific Evidence | 0.3 |
| 8 | content | Driven by People | 0.3 |
| 9 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.159 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 94px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 2, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| blog | https://augen.pro/updates | ok |

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 56 × 17 | `screenshots/button-default-0.png` |
| button--default | 1 | 38 × 17 | `screenshots/button-default-1.png` |
| button--default | 2 | 41 × 17 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `PP Neue Montreal` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
