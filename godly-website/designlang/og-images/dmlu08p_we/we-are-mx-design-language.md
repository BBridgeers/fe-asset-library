# Design Language: We. A collab between humans & A.I.

> Extracted from `https://we-are.mx/` on July 5, 2026
> 57 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 112 |
| `#ffffff` | hsl(0, 0%, 100%) | 6 |

### Background Colors

Used on large-area elements: `#000000`, `#ffffff`

### Text Colors

Text color palette: `#000000`, `#ffffff`

### Gradients

```css
background-image: radial-gradient(circle, rgba(255, 255, 255, 0.25), rgba(0, 0, 0, 0) 50%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 112 |
| `#ffffff` | background, text, border | 6 |

## Typography

### Font Families

- **Times New Roman** — used for body (29 elements)
- **WhyteInktrap** — used for body (23 elements)
- **Arial** — used for body (3 elements)
- **Cirka** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 18px | 1.125rem | 400 | normal | normal | span |
| 16px | 1rem | 400 | normal | normal | html, head, script, meta |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, div |

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (55x), `500` (1x), `700` (1x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-6 | 6px | 0.375rem |
| spacing-8 | 8px | 0.5rem |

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
--_1bnhknb0: Cirka, sans-serif;
--_1bnhknb1: WhyteInktrap, times, serif;
--_1bnhknb2: #000000;
--_1bnhknb3: #ffffff;
--_1bnhknb4: #eff6ff;
--_1bnhknb5: #dbeafe;
--_1bnhknb6: #bfdbfe;
--_1bnhknb7: #374151;
--_1bnhknb8: #1f2937;
--_1bnhknb9: #111827;
--_1bnhknba: #ff32f5;
--_1bnhknbb: #f3fc47;
--_1bnhknbc: #f21d28;
--_1bnhknbd: #d711ed;
--_1bnhknbe: #62fa3c;
--vh: 8px;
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
| sm | 500px | min-width |
| md | 740px | min-width |
| md | 768px | min-width |
| lg | 1024px | min-width |
| 1360px | 1360px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.3s`, `0.5s`, `0.25s`

### Common Transitions

```css
transition: all;
transition: transform 0.3s ease-out;
transition: width 0.5s;
transition: opacity 0.25s;
transition: width 0.25s;
transition: transform 0.3s ease-out, opacity 0.3s ease-out;
```

### Keyframe Animations

**swiper-preloader-spin**
```css
@keyframes swiper-preloader-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**aawcov0**
```css
@keyframes aawcov0 {
  0% { opacity: 0; transform: translateY(50%); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**scroll**
```css
@keyframes scroll {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-100%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (1 instances)

```css
.button {
  color: rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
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
  font-size: 13.3333px;
  font-weight: 400;
```

## Layout System

**0 grid containers** and **6 flex containers** detected.

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 6x |

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 0 | No | 812px |
| tablet (768px) | 16px | No | 0 | No | 1024px |
| desktop (1280px) | 16px | No | 0 | No | 800px |
| wide (1920px) | 16px | No | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 2 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#ffffff` | `#000000` | 21:1 | AAA |

## Design System Score

**Overall: 76/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 50/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 4 font families — consider limiting to 2 (heading + body)
- 23 !important rules — prefer specificity over overrides
- 94% of CSS is unused — consider purging
- 1426 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | circle | 2 | brand |

```css
background: radial-gradient(circle, rgba(255, 255, 255, 0.25), rgba(0, 0, 0, 0) 50%);
```

## Z-Index Map

**3 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,9999 | div |
| base | 0,1 | span.a.t.r.o.p.o.s.-.h.i.g.h.l.i.g.h.t, div.a.t.r.o.p.o.s. ._.1.d.p.3.1.x.p.3. .a.t.r.o.p.o.s.-.r.o.t.a.t.e.-.t.o.u.c.h. .a.t.r.o.p.o.s.-.a.c.t.i.v.e |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Cirka | self-hosted | 300, 400, 500, 700 | normal |
| WhyteInktrap | self-hosted | 300, 400, 700 | normal |
| swiper-icons | self-hosted | 400 | normal |

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `250ms` | 250 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-in-out** (3 uses) — `ease`

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **enter** (1)

### Button Copy Patterns

- "enter
enter" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** We are a full digital agency that combines the objectivity of AI and the intuition of the human to find new creative solutions.

## Section Roles

Reading order (top→bottom): content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button | 0 | 81 × 30 | `screenshots/button-0.png` |
| button | 1 | 81 × 30 | `screenshots/button-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times New Roman` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
