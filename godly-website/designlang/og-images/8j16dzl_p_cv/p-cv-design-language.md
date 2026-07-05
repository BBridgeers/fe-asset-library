# Design Language: P.CV

> Extracted from `https://p.cv/` on July 4, 2026
> 118 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#36363e` | hsl(240, 7%, 23%) | 236 |
| `#cccccf` | hsl(240, 3%, 81%) | 3 |

### Background Colors

Used on large-area elements: `#cccccf`

### Text Colors

Text color palette: `#36363e`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#36363e` | text, border | 236 |
| `#cccccf` | background | 3 |

## Typography

### Font Families

- **iaWriter** — used for body (118 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 16px | 1rem | 400 | 24px | normal | html, head, script, meta |

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (118x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-3 | 3px | 0.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 15 |

## CSS Custom Properties

### Colors

```css
--foreground: #2B303B;
```

### Typography

```css
--copy-text: " [+]";
```

### Other

```css
--container-width: calc(100vw - 74px);
--container-height: calc(100vh - 80px);
--interval-width: 9.63px;
--interval-height: 24px;
--background: #95ABC0;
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

## Transitions & Animations

### Common Transitions

```css
transition: all;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (11 instances)

```css
.button {
  color: rgb(54, 54, 62);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 2px;
}
```

### Badges (11 instances)

```css
.badge {
  color: rgb(54, 54, 62);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Switches (1 instances)

```css
.switche {
  border-radius: 2px;
  border-color: rgb(54, 54, 62);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 9 instances, 1 variant

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(54, 54, 62);
  padding: 0px 0px 0px 3px;
  border-radius: 2px;
  border: 0px none rgb(54, 54, 62);
  font-size: 16px;
  font-weight: 400;
```

### Button — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(54, 54, 62);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(54, 54, 62);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(54, 54, 62);
  padding: 0px 0px 0px 3px;
  border-radius: 2px;
  border: 0px none rgb(54, 54, 62);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**1 grid containers** and **0 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 1x |

### Grid Templates

```css
grid-template-columns: 1206px;
```

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 18px | No | 0 | No | 812px |
| tablet (768px) | 18px | No | 0 | No | 1024px |
| desktop (1280px) | 16px | No | 1 | Yes | 800px |
| wide (1920px) | 16px | No | 1 | Yes | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Body font size: `18px` → `16px`
- Hamburger menu: `hidden` → `shown`
- Max grid columns: `0` → `1`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Interaction States

### Button States

**"Linear   2024 → ····
         "**
```css
/* Focus */
color: rgb(54, 54, 62) → rgb(204, 204, 207);
background-color: rgba(0, 0, 0, 0) → rgb(54, 54, 62);
border-color: rgb(54, 54, 62) → rgb(204, 204, 207);
outline: rgb(54, 54, 62) none 3px → rgb(204, 204, 207) none 3px;
```

**"Tumblr   2023 → 2024
         "**
```css
/* Focus */
color: rgb(54, 54, 62) → rgb(204, 204, 207);
background-color: rgba(0, 0, 0, 0) → rgb(54, 54, 62);
border-color: rgb(54, 54, 62) → rgb(204, 204, 207);
outline: rgb(54, 54, 62) none 3px → rgb(204, 204, 207) none 3px;
```

**"Twitter  2018 → 2023
         "**
```css
/* Focus */
color: rgb(54, 54, 62) → rgb(204, 204, 207);
background-color: rgba(0, 0, 0, 0) → rgb(54, 54, 62);
border-color: rgb(54, 54, 62) → rgb(204, 204, 207);
outline: rgb(54, 54, 62) none 3px → rgb(204, 204, 207) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 84/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 100/100 |
| Spacing System | 55/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 75/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- No consistent spacing base unit detected — values appear arbitrary
- 61% of CSS is unused — consider purging
- 83 duplicate CSS declarations

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| iaWriter | self-hosted | 400, normal | normal |

## Component Anatomy

### button — 21 instances

**Slots:** label
**Variants:** link

| variant | count | sample label |
|---|---|---|
| default | 13 | LINEAR   2024 → ···· |
| link | 8 | LINEAR   2024 → ···· |

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **twitter** (4)
- **linear** (2)
- **tumblr** (2)
- **portfolio** (2)
- **email** (2)
- **bluesky** (2)
- **instagram** (2)
- **linkedin** (2)

### Button Copy Patterns

- "linear   2024 → ····" (2×)
- "tumblr   2023 → 2024" (2×)
- "twitter  2018 → 2023" (2×)
- "portfolio" (2×)
- "email" (2×)
- "bluesky" (2×)
- "instagram" (2×)
- "linkedin" (2×)
- "twitter" (2×)
- "theme" (2×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Paul Macgregor - Designer

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.072 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 2px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Component Library

**Detected:** `tailwindcss` (confidence 0.497)

Evidence:
- tailwind-like class density 51%

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 203 × 24 | `screenshots/button-default-0.png` |
| button--default | 1 | 200 × 20 | `screenshots/button-default-1.png` |
| button--default | 2 | 203 × 24 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `iaWriter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
