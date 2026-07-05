# Design Language: Fontshare: Quality Fonts. Free.

> Extracted from `https://www.fontshare.com` on July 4, 2026
> 728 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#fff1b5` | rgb(255, 241, 181) | hsl(49, 100%, 85%) | 1 |
| Secondary | `#bafbff` | rgb(186, 251, 255) | hsl(183, 100%, 86%) | 1 |
| Accent | `#ffcfcf` | rgb(255, 207, 207) | hsl(0, 100%, 91%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#10100e` | hsl(60, 7%, 6%) | 782 |
| `#c0c0ab` | hsl(60, 14%, 71%) | 546 |
| `#000000` | hsl(0, 0%, 0%) | 60 |
| `#30302b` | hsl(60, 5%, 18%) | 44 |
| `#ffffe3` | hsl(60, 100%, 95%) | 34 |
| `#606055` | hsl(60, 6%, 35%) | 32 |
| `#ffffff` | hsl(0, 0%, 100%) | 1 |

### Background Colors

Used on large-area elements: `#ffffe3`, `#f8f8dd`

### Text Colors

Text color palette: `#000000`, `#10100e`, `#ffffe3`, `#606055`, `#c0c0ab`, `#e8e8cf`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#10100e` | text, border, background | 782 |
| `#c0c0ab` | text, border, background | 546 |
| `#000000` | text, border | 60 |
| `#30302b` | background, border | 44 |
| `#e8e8cf` | border, text, background | 41 |
| `#ffffe3` | background, text, border | 34 |
| `#606055` | text, border | 32 |
| `#fff1b5` | background | 1 |
| `#ffcfcf` | background | 1 |
| `#c4fdc7` | background | 1 |
| `#bafbff` | background | 1 |
| `#ffffff` | background | 1 |

## Typography

### Font Families

- **Passenger-Sans** — used for body (726 elements)
- **_Satoshi_Variable** — used for body (1 elements)
- **_Clash_Display_Variable** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 120px | 7.5rem | 400 | 144px | normal | div |
| 64px | 4rem | 600 | 72px | normal | div |
| 24px | 1.5rem | 500 | 29px | normal | div |
| 16px | 1rem | 400 | 19px | normal | div, a, span, svg |
| 14px | 0.875rem | 500 | 14px | normal | div |
| 12px | 0.75rem | 500 | 14px | normal | span, div, svg, path |
| 10px | 0.625rem | 400 | 11.5px | normal | html, head, meta, title |

### Body Text

```css
body { font-size: 12px; font-weight: 500; line-height: 14px; }
```

### Font Weights in Use

`400` (686x), `500` (25x), `700` (14x), `600` (3x)

## Spacing

**Base unit:** 5px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-40 | 40px | 2.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-75 | 75px | 4.6875rem |
| spacing-100 | 100px | 6.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| full | 9999px | 79 |

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-color: #fff;
--gray-d3-color: #191815;
--gray-d2-color: #30302b;
--scrollbar-primary: #c0c0ab;
--theme-b-color: #FFFFE3;
--tw-ring-shadow: 0 0 #0000;
--tw-ring-offset-shadow: 0 0 #0000;
--white-b-color: #FFFFE3;
--black-b-color: #10100e;
--scrollbar-bg: #FFFFE3;
--tw-ring-color: rgba(59, 130, 246, 0.5);
--inverted-color: #FFFFE3;
--gray-l1-color: #e8e8cf;
--gray-b-color: #c0c0ab;
--current-color: #10100e;
--tw-ring-inset: ;
--gray-l2-color: #f8f8dd;
--tw-ring-offset-width: 0px;
--scrollbar-primary-hover: #10100e;
--gray-d1-color: #606055;
```

### Spacing

```css
--padding: 4rem;
```

### Shadows

```css
--tw-shadow: 0 0 #0000;
```

### Other

```css
--one-column: calc((calc(var(--vw) * 100) - var(--padding) * 2) / 8);
--vh: 8px;
--vh100: 800;
--vw100: 1280;
--scrollbar-width: 0px;
--vw: 12.8px;
```

### Dependencies

```css
--one-column: --vw,--padding;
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
| xs | 360px | max-width |
| sm | 430px | max-width |
| sm | 460px | max-width |
| sm | 500px | max-width |
| sm | 576px | max-width |
| sm | 700px | max-width |
| md | 767px | max-width |
| lg | 1000px | max-width |
| lg | 1022px | min-width |
| lg | 1023px | max-width |
| 1200px | 1200px | max-width |
| xl | 1279px | max-width |
| 1400px | 1400px | max-width |
| 2xl | 1535px | max-width |
| 1700px | 1700px | max-width |
| 2079px | 2079px | min-width |
| 2080px | 2080px | max-width |
| 2159px | 2159px | min-width |
| 2200px | 2200px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.15s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: border-b 0.15s;
transition: opacity 0.15s, transform 0.15s, height 0.15s;
transition: color 0.15s;
transition: background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: fill 0.15s;
transition: border-color 0.15s;
transition: opacity 0.3s;
transition: transform 0.15s;
transition: opacity 0.15s;
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**ping**
```css
@keyframes ping {
  75%, 100% { transform: scale(2); opacity: 0; }
}
```

**ping**
```css
@keyframes ping {
  75%, 100% { transform: scale(2); opacity: 0; }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**bounce**
```css
@keyframes bounce {
  0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
  50% { transform: none; animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
}
```

**bounce**
```css
@keyframes bounce {
  0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
  50% { transform: none; animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
}
```

**pQ4TzM0C**
```css
@keyframes pQ4TzM0C {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**pQ4TzM0C**
```css
@keyframes pQ4TzM0C {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Inputs (57 instances)

```css
.input {
  color: rgb(16, 16, 14);
  border-color: rgb(16, 16, 14);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (6 instances)

```css
.link {
  color: rgb(16, 16, 14);
  font-size: 16px;
  font-weight: 500;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(248, 248, 221);
  color: rgb(16, 16, 14);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Dropdowns (2 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(16, 16, 14);
  padding-top: 40px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Input — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(16, 16, 14);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(16, 16, 14);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**169 grid containers** and **1 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 80x |
| 1-column | 53x |
| 3-column | 12x |
| 8-column | 8x |
| 4-column | 7x |
| 5-column | 2x |
| 11-column | 1x |

### Grid Templates

```css
grid-template-columns: 1280px;
grid-template-columns: 1200px;
grid-template-columns: 150px 150px 150px 150px 150px 150px 150px 150px;
grid-template-columns: 1199px;
grid-template-columns: 1199px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 1x |

**Gap values:** `10px`, `15px`, `20px`, `5px`, `6px`, `normal 20px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 10px | No | 11 | No | 812px |
| tablet (768px) | 10px | No | 11 | No | 1024px |
| desktop (1280px) | 10px | No | 11 | No | 800px |
| wide (1920px) | 10px | No | 11 | No | 1080px |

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
border-color: rgb(16, 16, 14) rgb(232, 232, 207) rgb(232, 232, 207) rgb(16, 16, 14) → rgb(16, 16, 14) rgb(232, 232, 207) rgb(33, 33, 29) rgb(16, 16, 14);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 23 !important rules — prefer specificity over overrides
- 73% of CSS is unused — consider purging
- 2787 duplicate CSS declarations

## Z-Index Map

**7 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,75 | div.e.8.W.7.T.Z.G.k. .Y.T.y.d.B.q.5.K, div.g.I.w.w.W.O.S.s. .E.N.X.h.m.y.v.j, div.R.y.J.Y.R.C.o.r |
| base | -1,-1 | div.R.7.Y.f.R.-.u.G |

## SVG Icons

**29 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 14 |
| sm | 6 |
| lg | 2 |
| xl | 7 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `var(--xheight_xColor)`, `var(--xheight_hColor)`, `var(--right-semicircle-color, var(--current-color))`, `var(--outline-color, var(--current-color))`, `var(--left-semicircle-color, var(--inverted-color))`, `var(--stroke-color, currentColor)`, `var(--fill-color, transparent)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Passenger-Sans | self-hosted | 100 900 | normal |

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `md` | `300ms` | 300 |

### Easing Families

- **custom** (110 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Component Anatomy

### input — 2 instances


## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Fontshare is a free fonts service from the Indian Type Foundry (ITF), making quality fonts accessible to all.

## Section Roles

Reading order (top→bottom): nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.137 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| input--default | 0 | 278 × 59 | `screenshots/input-default-0.png` |
| input--default | 1 | 277 × 59 | `screenshots/input-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Passenger-Sans` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
