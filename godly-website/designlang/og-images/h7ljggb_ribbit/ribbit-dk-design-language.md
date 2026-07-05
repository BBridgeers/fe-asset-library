# Design Language: Ribbit

> Extracted from `https://ribbit.dk/` on July 5, 2026
> 1524 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#a88bfa` | rgb(168, 139, 250) | hsl(256, 92%, 76%) | 2 |
| Secondary | `#5b21b6` | rgb(91, 33, 182) | hsl(263, 69%, 42%) | 14 |
| Accent | `#502b1a` | rgb(80, 43, 26) | hsl(19, 51%, 21%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#2f2f2f` | hsl(0, 0%, 18%) | 1809 |
| `#ffffff` | hsl(0, 0%, 100%) | 1151 |
| `#000000` | hsl(0, 0%, 0%) | 60 |
| `#b9aaa3` | hsl(19, 14%, 68%) | 22 |
| `#a7958c` | hsl(20, 13%, 60%) | 2 |

### Background Colors

Used on large-area elements: `#fafafa`, `#2f2f2f`, `#502b1a`

### Text Colors

Text color palette: `#000000`, `#2f2f2f`, `#fafafa`, `#ffffff`, `#a7958c`, `#b9aaa3`, `#5b21b6`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#2f2f2f` | text, border, background | 1809 |
| `#ffffff` | background, text, border | 1151 |
| `#000000` | text, border | 60 |
| `#b9aaa3` | text, border | 22 |
| `#5b21b6` | text, border | 14 |
| `#a7958c` | text, border | 2 |
| `#a88bfa` | background | 2 |
| `#502b1a` | background | 1 |

## Typography

### Font Families

- **FKGroteskNeue** — used for body (1462 elements)
- **FKTEcho** — used for all (32 elements)
- **Times New Roman** — used for body (30 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 249.6px | 15.6rem | 400 | 234.624px | -6.4px | span |
| 240px | 15rem | 400 | 201.6px | -0.3px | h1 |
| 120px | 7.5rem | 400 | 105.6px | -3.3px | h2, div, br |
| 62px | 3.875rem | 400 | 52.08px | -0.275px | h3 |
| 36px | 2.25rem | 400 | 30.24px | -1.25px | h5, span, div |
| 32px | 2rem | 400 | 32px | 0.36px | span |
| 18px | 1.125rem | 400 | 14.4px | 0.54px | p |
| 16px | 1rem | 400 | normal | normal | source, form, div |
| 14px | 0.875rem | 400 | 19.6px | 0.21px | p, br, label, span |
| 12px | 0.75rem | 500 | 12px | 0.36px | a, button, span, p |
| 10px | 0.625rem | 400 | normal | normal | html, head, meta, link |
| 0px | 0rem | 400 | 0px | normal | a, div, img, nav |

### Heading Scale

```css
h1 { font-size: 240px; font-weight: 400; line-height: 201.6px; }
h2 { font-size: 120px; font-weight: 400; line-height: 105.6px; }
h3 { font-size: 62px; font-weight: 400; line-height: 52.08px; }
h5 { font-size: 36px; font-weight: 400; line-height: 30.24px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 500; line-height: 12px; }
```

### Font Weights in Use

`400` (1422x), `500` (59x), `700` (43x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-24 | 24px | 1.5rem |
| spacing-34 | 34px | 2.125rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-72 | 72px | 4.5rem |
| spacing-81 | 81px | 5.0625rem |
| spacing-85 | 85px | 5.3125rem |
| spacing-96 | 96px | 6rem |
| spacing-100 | 100px | 6.25rem |
| spacing-105 | 105px | 6.5625rem |
| spacing-117 | 117px | 7.3125rem |
| spacing-120 | 120px | 7.5rem |
| spacing-129 | 129px | 8.0625rem |
| spacing-160 | 160px | 10rem |
| spacing-228 | 228px | 14.25rem |
| spacing-260 | 260px | 16.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 5px | 2 |
| md | 8px | 32 |
| lg | 12px | 4 |
| xl | 21px | 1 |
| xl | 24px | 1 |
| full | 113px | 1 |

## CSS Custom Properties

### Other

```css
--sine: cubic-bezier(0.39, 0.575, 0.565, 1);
--quad: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--quad-in-out: cubic-bezier(0.455, 0.03, 0.515, 0.955);
--cubic: cubic-bezier(0.215, 0.61, 0.355, 1);
--cubic-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);
--quart: cubic-bezier(0.25, 1, 0.5, 1);
--quart-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--quint: cubic-bezier(0.23, 1, 0.32, 1);
--expo: cubic-bezier(0.16, 1, 0.3, 1);
--expo-in-out: cubic-bezier(0.87, 0, 0.13, 1);
--back: cubic-bezier(0.175, 0.885, 0.32, 1.275);
--delay: 0s;
--lightgrey: #FAFAFA;
--lightpurple: #A88BFA;
--midpurple: #5B21B6;
--darkpurple: #23234A;
--lightgreen: #95C154;
--darkgreen: #004B1E;
--yellow: #FFD948;
--orange: #FF9C00;
--lightbrown: #FFE3C9;
--darkbrown: #502B1A;
--darkink: #2F2F2F;
--gutter: 24px;
--column: calc((100vw - (var(--gutter) * 13)) / 12);
```

### Dependencies

```css
--column: --gutter;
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
| md | 768px | max-width |
| lg | 1001px | min-width |
| xl | 1251px | max-width |
| xl | 1301px | max-width |
| 1401px | 1401px | max-width |
| 1430px | 1430px | max-width |
| 2xl | 1550px | max-width |
| 2xl | 1581px | max-width |
| 1601px | 1601px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `1s`, `0.2s`, `0.5s`, `0.1s`, `0.15s`, `0.4s`, `0.8s`, `0.3s`, `1.5s`, `1.2s`, `0.6s`, `0.05s`

### Common Transitions

```css
transition: all;
transition: opacity 1s ease-in-out;
transition: opacity 0.2s;
transition: opacity 0.5s ease-in-out 0.1s;
transition: transform 0.15s;
transition: background-color 0.2s;
transition: max-width 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s;
transition: opacity 0.2s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.2s, max-width 1s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.3s ease-out;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (22 instances)

```css
.button {
  color: rgb(47, 47, 47);
  font-size: 12px;
  font-weight: 700;
  padding-top: 16px;
  padding-right: 19px;
  border-radius: 0px;
}
```

### Inputs (21 instances)

```css
.input {
  background-color: rgb(250, 250, 250);
  color: rgb(47, 47, 47);
  border-radius: 8px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (21 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 700;
}
```

### Navigation (2 instances)

```css
.navigatio {
  background-color: rgb(47, 47, 47);
  color: rgb(250, 250, 250);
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
  background-color: rgb(80, 43, 26);
  color: rgb(255, 255, 255);
  padding-top: 50px;
  padding-bottom: 24px;
  font-size: 0px;
}
```

### Dropdowns (1 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(47, 47, 47);
  padding-top: 0px;
}
```

### Badges (4 instances)

```css
.badge {
  color: rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Accordions (1 instances)

```css
.accordion {
  color: rgb(47, 47, 47);
  font-size: 0px;
  padding-top: 80.6667px;
  padding-right: 0px;
  border-color: rgb(47, 47, 47);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(47, 47, 47);
  padding: 16px 19px 14px 19px;
  border-radius: 0px;
  border: 0px none rgb(47, 47, 47);
  font-size: 12px;
  font-weight: 700;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(47, 47, 47);
  padding: 12px 19px 12px 19px;
  border-radius: 0px;
  border: 0px none rgb(47, 47, 47);
  font-size: 12px;
  font-weight: 700;
```

## Layout System

**0 grid containers** and **22 flex containers** detected.

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 22x |

**Gap values:** `normal 48px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 10px | Yes | 0 | No | 3793px |
| tablet (768px) | 10px | Yes | 0 | No | 5436px |
| desktop (1280px) | 10px | Yes | 0 | No | 4774px |
| wide (1920px) | 10px | Yes | 0 | No | 6559px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `90px` → `180px`
- Page height: `3793px` → `5436px`

**768px → 1280px** (tablet → desktop):
- H1 size: `180px` → `240px`
- Page height: `5436px` → `4774px`

**1280px → 1920px** (desktop → wide):
- Page height: `4774px` → `6559px`

## Interaction States

### Button States

**"Ribbit who?"**
```css
/* Focus */
outline: rgb(47, 47, 47) none 3px → rgb(16, 16, 16) auto 1px;
```

**"All Projects"**
```css
/* Focus */
outline: rgb(255, 255, 255) none 3px → rgb(16, 16, 16) auto 1px;
```

### Link Hover

```css
transform: matrix(0.56, 0, 0, 0.56, 0, 0) → matrix(0.718261, 0, 0, 0.718261, 0, 0);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 87/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 76% of CSS is unused — consider purging
- 2230 duplicate CSS declarations

## Z-Index Map

**9 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,15 | header, div.b.o.o.k.i.n.g.-.f.l.o.w |
| base | -10,5 | div, div.v.h, div.r.i.g.h.t. .e.y.e |

**Issues:**
- [object Object]

## SVG Icons

**6 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| md | 6 |

**Icon colors:** `rgb(47,47,47)`, `rgb(0, 0, 0)`, `rgb(46,46,46)`, `#ffffff`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| FKGroteskNeue | self-hosted | 500, bold, normal | normal |
| FKTEcho | self-hosted | normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 416 | objectFit: fill, borderRadius: 0px, shape: square |
| thumbnail | 282 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (376x), 4:3 (214x), 3:4 (46x), 1.15:1 (40x), 9:16 (11x), 16:9 (3x), 3.12:1 (2x), 2:3 (2x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `50ms` | 50 |
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `800ms` | 800 |
| `xxl` | `1.5s` | 1500 |

### Easing Families

- **ease-in-out** (56 uses) — `ease`
- **ease-out** (66 uses) — `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.25, 1, 0.5, 1)`

## Component Anatomy

### button — 3 instances

**Slots:** label

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **book** (2)
- **play** (1)

### Button Copy Patterns

- "book a meeting" (2×)
- "play" (1×)

### Sample Headings

> Ribbit is a creative motion agency based in Copenhagen
> From Idea to Done.

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Ribbit is a creative motion agency based in Copenhagen founded to create memorable and engaging animations and motion graphics for your strategy and branding.

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): testimonials → nav → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | testimonials | Ribbit is a creative motion agency based in Copenhagen | 0.4 |
| 3 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.277 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 113px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.051)
**Counts:** total 698, svg 10, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| about | https://ribbit.dk/about/ | ok |

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 52 × 40 | `screenshots/button-default-0.png` |
| button--default | 1 | 151 × 40 | `screenshots/button-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `FKGroteskNeue` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
