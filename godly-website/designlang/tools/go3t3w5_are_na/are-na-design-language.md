# Design Language: Are.na

> Extracted from `https://www.are.na` on July 4, 2026
> 242 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#00075f` | rgb(0, 7, 95) | hsl(236, 100%, 19%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 192 |
| `#333333` | hsl(0, 0%, 20%) | 174 |
| `#ffffff` | hsl(0, 0%, 100%) | 98 |
| `#696969` | hsl(0, 0%, 41%) | 22 |
| `#dedede` | hsl(0, 0%, 87%) | 4 |
| `#ededed` | hsl(0, 0%, 93%) | 2 |
| `#999999` | hsl(0, 0%, 60%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#00075f`

### Text Colors

Text color palette: `#000000`, `#696969`, `#333333`, `#ffffff`, `#dedede`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border | 192 |
| `#333333` | text, border | 174 |
| `#ffffff` | background, text, border | 98 |
| `#696969` | text, border | 22 |
| `#dedede` | border, text | 4 |
| `#ededed` | background | 2 |
| `#999999` | background | 1 |
| `#00075f` | background | 1 |

## Typography

### Font Families

- **areal** — used for all (159 elements)
- **Times New Roman** — used for body (83 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 14.4px | 0.9rem | 700 | 0px | normal | a, div, svg, title |
| 12.5px | 0.7813rem | 700 | 0px | normal | a, div, strong, button |

### Heading Scale

```css
h3 { font-size: 16px; font-weight: 400; line-height: normal; }
h3 { font-size: 12.5px; font-weight: 700; line-height: 0px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (198x), `700` (44x)

## Spacing

**Base unit:** 5px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-5 | 5px | 0.3125rem |
| spacing-35 | 35px | 2.1875rem |
| spacing-65 | 65px | 4.0625rem |
| spacing-100 | 100px | 6.25rem |
| spacing-130 | 130px | 8.125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 10 |
| full | 50px | 2 |

## CSS Custom Properties

### Colors

```css
--colors-channelPrivate2: #DFBEBE;
--colors-foregroundLight: rgba(0, 0, 0, 0.6);
--colors-focus: #3D46C2;
--colors-red2: #DFBEBE;
--colors-link: #333;
--colors-slate: #696969;
--colors-gray7: #000;
--colors-darkModeSetting: "DRKM" 0;
--colors-channelClosed3: #333;
--colors-channelPublic1: #F4F8F3;
--colors-notification: #A87253;
--colors-foregroundShadow: rgba(0, 0, 0, 0.08);
--colors-blend: multiply;
--colors-gray3: #DEDEDE;
--colors-blue2: #3D46C2;
--colors-gray0: #FFF;
--colors-blue3: #00075F;
--colors-green1: #F4F8F3;
--colors-green3: #238020;
--colors-gray2: #EDEDED;
--colors-gray6: #333;
--colors-foregroundHeavy: rgba(0, 0, 0, 0.85);
--colors-gray5: #696969;
--colors-foreground: #000;
--colors-red1: #FAF4F3;
--colors-brandLight: #EBECF7;
--colors-channelClosed2: #DEDEDE;
--colors-channelClosed1: #F7F7F7;
--colors-backgroundShadow: rgba(255, 255, 255, 0.08);
--colors-blendInverted: screen;
--colors-gray1: #F7F7F7;
--colors-green2: #B4D6B3;
--colors-brandDark: #00075F;
--colors-blue1: #EBECF7;
--colors-backgroundLight: rgba(247, 247, 247, 0.6);
--colors-alert: #E15100;
--colors-channelPublic2: #B4D6B3;
--colors-red3: #B93D3D;
--colors-channelPrivate1: #FAF4F3;
--colors-channelPrivate3: #B93D3D;
--colors-background: #FFF;
--colors-gray4: #999;
--colors-channelPublic3: #238020;
--colors-backgroundHeavy: rgba(255, 255, 255, 0.95);
```

### Spacing

```css
--fontSizes-9: 3rem;
--sizes-2: 10px;
--space-9: 80px;
--space-4: 20px;
--space-7: 45px;
--space-8: 65px;
--sizes-9: 80px;
--fontSizes-7: 2rem;
--fontSizes-8: 2.5rem;
--sizes-7: 45px;
--sizes-1: 5px;
--sizes-nudge: 2px;
--sizes-11: 130px;
--space-6: 35px;
--space-11: 130px;
--space-5: 25px;
--fontSizes-6: 1.75rem;
--sizes-8: 65px;
--sizes-5: 25px;
--space-2: 10px;
--space-3: 15px;
--fontSizes-2: 0.9rem;
--fontSizes-3: 1rem;
--space-1: 5px;
--space-10: 100px;
--sizes-3: 15px;
--sizes-4: 20px;
--fontSizes-4: 1.2rem;
--sizes-10: 100px;
--sizes-6: 35px;
--fontSizes-1: 0.78125rem;
--space-nudge: 2px;
--fontSizes-5: 1.5rem;
```

### Typography

```css
--fonts-serif: Times New Roman, Times, serif;
--fonts-sans: 'areal', 'areal Fallback', Arial, Helvetica, sans-serif, Arial, Helvetica, sans-serif;
--fonts-mono: 'areal', 'areal Fallback', Arial, Helvetica, sans-serif, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
```

### Shadows

```css
--shadows-1: 0px 0px 20px 0px rgba(0, 0, 0, 0.08);
```

### Other

```css
--blurs-1: blur(15px);
--radii-round: 50%;
--radii-1: 3px;
--radii-pill: 9999px;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.25s`, `0.125s`

### Common Transitions

```css
transition: all;
transition: transform 0.25s ease-out, opacity 0.125s ease-in 0.125s;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (2 instances)

```css
.button {
  background-color: rgba(255, 255, 255, 0.95);
  color: rgb(51, 51, 51);
  font-size: 12.5px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 3px;
}
```

### Links (30 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 12.5px;
  font-weight: 700;
}
```

### Navigation (1 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: fixed;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(0, 7, 95);
  color: rgb(255, 255, 255);
  padding-top: 100px;
  padding-bottom: 100px;
  font-size: 16px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(255, 255, 255, 0.95);
  color: rgb(51, 51, 51);
  padding: 0px 0px 0px 0px;
  border-radius: 3px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 12.5px;
  font-weight: 700;
```

## Layout System

**2 grid containers** and **49 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 675px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 2x |

### Grid Templates

```css
grid-template-columns: 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px;
gap: 15px;
grid-template-columns: 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0781px 82.0938px;
gap: 35px 15px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 29x |
| row/nowrap | 20x |

**Gap values:** `10px`, `130px`, `15px`, `20px`, `25px`, `35px`, `35px 15px`, `5px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 12 | No | 3551px |
| tablet (768px) | 16px | Yes | 12 | No | 3150px |
| desktop (1280px) | 16px | Yes | 12 | No | 2705px |
| wide (1920px) | 16px | Yes | 12 | No | 2681px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Nav visibility: `hidden` → `visible`
- Page height: `3551px` → `3150px`

**768px → 1280px** (tablet → desktop):
- Page height: `3150px` → `2705px`

## Interaction States

### Button States

**""**
```css
/* Hover */
background-color: rgba(255, 255, 255, 0.95) → rgb(247, 247, 247);
border-color: rgba(0, 0, 0, 0) → rgb(247, 247, 247);
```
```css
/* Focus */
background-color: rgba(255, 255, 255, 0.95) → rgb(247, 247, 247);
border-color: rgba(0, 0, 0, 0) → rgb(61, 70, 194);
```

**""**
```css
/* Hover */
background-color: rgba(255, 255, 255, 0.95) → rgb(247, 247, 247);
border-color: rgba(0, 0, 0, 0) → rgb(247, 247, 247);
```
```css
/* Focus */
background-color: rgba(255, 255, 255, 0.95) → rgb(247, 247, 247);
border-color: rgba(0, 0, 0, 0) → rgb(61, 70, 194);
```

### Link Hover

```css
color: rgb(105, 105, 105) → rgb(0, 0, 0);
border-color: rgb(105, 105, 105) → rgb(0, 0, 0);
outline: rgb(105, 105, 105) none 3px → rgb(0, 0, 0) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 6 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#333333` | `#f7f7f7` | 11.79:1 | AAA |

## Design System Score

**Overall: 94/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 100/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 16 !important rules — prefer specificity over overrides
- 84% of CSS is unused — consider purging
- 1378 duplicate CSS declarations

## Z-Index Map

**3 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483647,2147483647 | ol.c.-.e.K.a.m.h.T |
| dropdown | 100,200 | nav.P.J.L.V. .P.J.L.V.-.i.k.G.h.N.D.q.-.c.s.s, div.c.-.i.Y.g.l.R.F |

**Issues:**
- [object Object]

## SVG Icons

**4 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 2 |
| md | 1 |

**Icon colors:** `rgb(105, 105, 105)`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| areal | self-hosted | 400, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 3 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 16:9 (3x), 3:2 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `125ms` | 125 |
| `sm` | `250ms` | 250 |

### Easing Families

- **ease-in-out** (1 uses) — `ease`

## Component Anatomy

### button — 2 instances

**Slots:** label, icon

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Sample Headings

> Long-term vision
> The Secret
> Downloads
> Extended Are.na
> Editorial
> Downloads
> Extended Are.na
> Editorial
> Info

## Page Intent

**Type:** `pricing` (confidence 0.42)
**Description:** Are.na is a platform for connecting ideas and building knowledge.

Alternates: landing (0.45), blog-post (0.35), auth (0.35)

## Section Roles

Reading order (top→bottom): pricing-table → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | pricing-table | Long-term vision | 0.9 |
| 2 | footer | Downloads | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.125 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0.5)
**Counts:** total 4, svg 3, icon 3, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| auth | https://www.are.na/login | ok |

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 24 × 24 | `screenshots/button-default-0.png` |
| button--default | 1 | 24 × 24 | `screenshots/button-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `areal` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
