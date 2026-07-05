# Design Language: Cash App Tags - Wand

> Extracted from `https://cash.app/tags/wand` on July 5, 2026
> 274 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#00e013` | rgb(0, 224, 19) | hsl(125, 100%, 44%) | 4 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 532 |
| `#ffffff` | hsl(0, 0%, 100%) | 22 |
| `#efefef` | hsl(0, 0%, 94%) | 1 |

### Background Colors

Used on large-area elements: `#00e013`

### Text Colors

Text color palette: `#000000`, `#ffffff`

### Gradients

```css
background-image: linear-gradient(to top, rgb(204, 221, 237), rgb(121, 151, 189));
```

```css
background-image: radial-gradient(circle, rgba(255, 255, 255, 0.85), rgba(235, 245, 255, 0.5) 32%, rgba(200, 220, 240, 0) 78%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 532 |
| `#ffffff` | background, text, border | 22 |
| `#00e013` | background | 4 |
| `#efefef` | background | 1 |

## Typography

### Font Families

- **Cash Sans** — used for body (188 elements)
- **Times New Roman** — used for body (70 elements)
- **Arial** — used for body (16 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 60px | 3.75rem | 400 | 60px | -2% | text, textpath |
| 28px | 1.75rem | 400 | 33.6px | -2% | div, span |
| 20px | 1.25rem | 400 | 20px | normal | div, span |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 15px | 0.9375rem | 400 | 15px | normal | a |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, path |
| 13px | 0.8125rem | 700 | 13px | normal | div |
| 12px | 0.75rem | 400 | 12px | normal | div, span |
| 10px | 0.625rem | 400 | 11px | -0.1px | div, p |

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (273x), `700` (1x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-30 | 30px | 1.875rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-53 | 53px | 3.3125rem |
| spacing-58 | 58px | 3.625rem |
| spacing-70 | 70px | 4.375rem |
| spacing-80 | 80px | 5rem |
| spacing-133 | 133px | 8.3125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| lg | 12px | 4 |
| full | 40px | 1 |
| full | 50px | 7 |

## CSS Custom Properties

### Other

```css
--page-width-breakpoint: 1280px;
--cf-show: 1;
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
| 391px | 391px | min-width |
| md | 759px | min-width |
| md | 760px | min-width |
| md | 767px | max-width |
| md | 768px | max-width |
| lg | 1023px | max-width |
| lg | 1024px | max-width |
| 1400px | 1400px | min-width |
| 1440px | 1440px | min-width |
| 2xl | 1480px | min-width |
| 1680px | 1680px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.25s`, `1.4s`, `0.5s`, `0.6s`, `1s`, `0.2s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: opacity 0.25s;
transition: transform 1.4s cubic-bezier(0.08, 0.88, 0.12, 1);
transition: opacity 0.5s;
transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
transition: opacity 0.6s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: transform 1s cubic-bezier(0.77, 0, 0.175, 1), border-radius 1s cubic-bezier(0.77, 0, 0.175, 1);
transition: opacity 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) 0.2s, transform 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) 0.2s;
transition: background-color 0.3s, color 0.3s;
transition: opacity 0.6s cubic-bezier(0.215, 0.61, 0.355, 1), transform 0.6s cubic-bezier(0.215, 0.61, 0.355, 1);
```

### Keyframe Animations

**image-module-sass-module__r2BKGa__fadein**
```css
@keyframes image-module-sass-module__r2BKGa__fadein {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**fall-release-floating-cta-module-sass-module__dyHkFW__ctaSlideIn**
```css
@keyframes fall-release-floating-cta-module-sass-module__dyHkFW__ctaSlideIn {
  100% { width: 90vw; left: 5vw; transform: translateY(0px); }
}
```

**fall-release-floating-cta-module-sass-module__dyHkFW__ctaSlideOut**
```css
@keyframes fall-release-floating-cta-module-sass-module__dyHkFW__ctaSlideOut {
  100% { width: 90vw; left: 5vw; transform: translateY(calc(100% + 20px)); }
}
```

**my-first-stock-splash-screen-module-sass-module__W6u6EG__introAnimation**
```css
@keyframes my-first-stock-splash-screen-module-sass-module__W6u6EG__introAnimation {
  0% { opacity: 0; transform: scale(1.05); }
  100% { opacity: 1; transform: scale(1); }
}
```

**gallery-content-toggle-section-module-sass-module__ogwTgG__fadein**
```css
@keyframes gallery-content-toggle-section-module-sass-module__ogwTgG__fadein {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**modal-module-sass-module__HkZrsW__fadein**
```css
@keyframes modal-module-sass-module__HkZrsW__fadein {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**campaign-form-module-sass-module__B0Q0GW__pulse**
```css
@keyframes campaign-form-module-sass-module__B0Q0GW__pulse {
  0% { opacity: 1; transform: scale(0.4); }
  100% { opacity: 0.1; transform: scale(1.1); }
}
```

**tags-nav-module-sass-module__RXP5GG__tagsMenuFadeIn**
```css
@keyframes tags-nav-module-sass-module__RXP5GG__tagsMenuFadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**tags-nav-module-sass-module__RXP5GG__tagsMenuFadeOut**
```css
@keyframes tags-nav-module-sass-module__RXP5GG__tagsMenuFadeOut {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**tags-nav-module-sass-module__RXP5GG__tagsMenuContentDriftIn**
```css
@keyframes tags-nav-module-sass-module__RXP5GG__tagsMenuContentDriftIn {
  0% { transform: translateY(calc(-1*var(--tags-menu-content-drift-distance))); }
  100% { transform: translateY(0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (10 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 50%;
}
```

### Cards (7 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (4 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (26 instances)

```css
.navigatio {
  background-color: rgb(0, 224, 19);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (3 instances)

```css
.foote {
  background-color: rgb(0, 224, 19);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (3 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 18px;
  padding-right: 20px;
}
```

### Dropdowns (15 instances)

```css
.dropdown {
  background-color: rgb(0, 224, 19);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

### Badges (6 instances)

```css
.badge {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 5 instances, 4 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(239, 239, 239);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

**Variant 3** (1 instance)

```css
  background: rgb(0, 224, 19);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

**Variant 4** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

### Other — 1 instance, 1 variant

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

### Button — 4 instances, 2 variants

**Variant 1** (3 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 30px 30px 30px 30px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 30px 30px 30px 30px;
  border-radius: 50%;
  border: 0px none rgb(255, 255, 255);
  font-size: 13.3333px;
  font-weight: 400;
```

## Layout System

**4 grid containers** and **27 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 600px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 2x |

### Grid Templates

```css
grid-template-columns: 388px;
gap: 14px;
grid-template-columns: none;
grid-template-columns: none;
grid-template-columns: 388px;
gap: 12px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 20x |
| column/nowrap | 7x |

**Gap values:** `10px`, `12px`, `14px`, `16px`, `18px`, `30px`, `36px`, `4px`, `80px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 0 | No | 11270px |
| tablet (768px) | 16px | No | 0 | No | 12246px |
| desktop (1280px) | 16px | No | 0 | No | 18961px |
| wide (1920px) | 16px | No | 0 | No | 28239px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `11270px` → `12246px`

**768px → 1280px** (tablet → desktop):
- Page height: `12246px` → `18961px`

**1280px → 1920px** (desktop → wide):
- Page height: `18961px` → `28239px`

## Interaction States

### Button States

**"Menu"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
border-color: rgb(255, 255, 255) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
border-color: rgb(255, 255, 255) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 1 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |

## Design System Score

**Overall: 89/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 98% of CSS is unused — consider purging
- 7854 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | to top | 2 | brand |
| radial | circle | 3 | bold |

```css
background: linear-gradient(to top, rgb(204, 221, 237), rgb(121, 151, 189));
background: radial-gradient(circle, rgba(255, 255, 255, 0.85), rgba(235, 245, 255, 0.5) 32%, rgba(200, 220, 240, 0) 78%);
```

## Z-Index Map

**9 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 10000,10000 | div.F.X.L.a.y.e.r.-.m.o.d.u.l.e._._.H.L.6.w.M.G._._.r.o.o.t |
| dropdown | 130,130 | div.t.a.g.s.-.n.a.v.-.m.o.d.u.l.e.-.s.a.s.s.-.m.o.d.u.l.e._._.R.X.P.5.G.G._._.o.v.e.r.l.a.y.R.o.o.t |
| sticky | 20,20 | div.S.h.a.r.e.C.a.n.v.a.s.-.m.o.d.u.l.e._._.u.b.E.8.h.W._._.r.o.o.t |
| base | 0,5 | button.t.a.g.s.-.n.a.v.-.m.o.d.u.l.e.-.s.a.s.s.-.m.o.d.u.l.e._._.R.X.P.5.G.G._._.b.a.c.k.d.r.o.p, div.t.a.g.s.-.n.a.v.-.m.o.d.u.l.e.-.s.a.s.s.-.m.o.d.u.l.e._._.R.X.P.5.G.G._._.m.e.n.u.C.a.r.d.V.i.d.e.o, div.t.a.g.s.-.n.a.v.-.m.o.d.u.l.e.-.s.a.s.s.-.m.o.d.u.l.e._._.R.X.P.5.G.G._._.m.e.n.u.C.a.r.d.V.i.d.e.o |

**Issues:**
- [object Object]

## SVG Icons

**6 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 2 |
| md | 2 |
| lg | 1 |

**Icon colors:** `#000000`, `#00e013`, `currentColor`, `black`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Cash Sans | self-hosted | 400, 500, 600, 700, 900 | normal |
| Cash Sans Wide | self-hosted | 400, 500, 600, 700, 900 | normal |
| Cash Sans Mono | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 1 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (1x), 16:9 (1x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |
| `xxl` | `1.4s` | 1400 |

### Easing Families

- **ease-out** (7 uses) — `cubic-bezier(0.08, 0.88, 0.12, 1)`, `cubic-bezier(0.215, 0.61, 0.355, 1)`
- **spring** (1 uses) — `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **custom** (1 uses) — `cubic-bezier(0.77, 0, 0.175, 1)`

### Spring / Overshoot Easings

- `cubic-bezier(0.34, 1.56, 0.64, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `tags-nav-module-sass-module__RXP5GG__tagsMenuFadeIn` | fade | opacity | 1 |
| `tags-nav-module-sass-module__RXP5GG__tagsMenuContentDriftIn` | slide-y | transform | 6 |

## Component Anatomy

### button — 9 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **close** (1)

### Button Copy Patterns

- "close" (1×)

## Page Intent

**Type:** `blog-post` (confidence 0.35)
**Description:** Tap to pay anywhere with the Cash App Wand.

## Section Roles

Reading order (top→bottom): content → nav → sidebar

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | content | — | 0.3 |
| 1 | nav | — | 0.4 |
| 2 | sidebar | — | 0.4 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.25 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 50px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `photography` (confidence 0.15)
**Counts:** total 2, svg 1, icon 1, screenshot-like 0, photo-like 1
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 41 × 16 | `screenshots/button-default-0.png` |
| button--default | 1 | 84 × 87 | `screenshots/button-default-1.png` |
| button--default | 2 | 84 × 87 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Cash Sans` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
