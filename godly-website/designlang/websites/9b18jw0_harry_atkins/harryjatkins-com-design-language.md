# Design Language: Harry Atkins — Independent Developer

> Extracted from `https://harryjatkins.com/` on July 4, 2026
> 400 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 40 |
| Secondary | `#ffe0e1` | rgb(255, 224, 225) | hsl(358, 100%, 94%) | 1 |
| Accent | `#f82e2a` | rgb(248, 46, 42) | hsl(1, 94%, 57%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#292929` | hsl(0, 0%, 16%) | 528 |
| `#999999` | hsl(0, 0%, 60%) | 101 |
| `#c4c4c4` | hsl(0, 0%, 77%) | 64 |
| `#000000` | hsl(0, 0%, 0%) | 43 |
| `#f7f7f7` | hsl(0, 0%, 97%) | 34 |
| `#ebebeb` | hsl(0, 0%, 92%) | 32 |
| `#808080` | hsl(0, 0%, 50%) | 2 |
| `#afb2c0` | hsl(229, 12%, 72%) | 1 |
| `#1b1c28` | hsl(235, 19%, 13%) | 1 |
| `#171717` | hsl(0, 0%, 9%) | 1 |
| `#666666` | hsl(0, 0%, 40%) | 1 |
| `#929e6b` | hsl(74, 21%, 52%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#f7f7f7`, `#afb2c0`, `#949494`, `#f82e2a`, `#379ab9`, `#000000`, `#ebebeb`, `#ae966f`, `#eaeae1`, `#1b1c28`, `#ea602e`, `#171717`, `#eeeeec`, `#666666`, `#e4e7ec`, `#929e6b`, `#75291a`, `#839186`, `#ffe0e1`, `#c3e5d5`

### Text Colors

Text color palette: `#000000`, `#292929`, `#0000ee`, `#999999`, `#c4c4c4`, `#808080`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#292929` | text, border | 528 |
| `#999999` | text, border, background | 101 |
| `#c4c4c4` | text, border | 64 |
| `#000000` | text, border, background | 43 |
| `#0000ee` | text, border | 40 |
| `#f7f7f7` | background | 34 |
| `#ebebeb` | background, border | 32 |
| `#808080` | text, border | 2 |
| `#afb2c0` | background | 1 |
| `#f82e2a` | background | 1 |
| `#379ab9` | background | 1 |
| `#ae966f` | background | 1 |
| `#1b1c28` | background | 1 |
| `#ea602e` | background | 1 |
| `#171717` | background | 1 |
| `#666666` | background | 1 |
| `#929e6b` | background | 1 |
| `#75291a` | background | 1 |
| `#839186` | background | 1 |
| `#ffe0e1` | background | 1 |
| `#c3e5d5` | background | 1 |

## Typography

### Font Families

- **SoehneBuch** — used for body (380 elements)
- **Times New Roman** — used for body (20 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 15.96px | -0.28px | body, svg, defs, symbol |
| 12px | 0.75rem | 400 | 12px | -0.28px | header, div, a, svg |
| 8px | 0.5rem | 400 | 12px | normal | button, svg, use |

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 15.96px; }
```

### Font Weights in Use

`400` (400x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-8 | 8px | 0.5rem |
| spacing-21 | 21px | 1.3125rem |
| spacing-32 | 32px | 2rem |
| spacing-120 | 120px | 7.5rem |
| spacing-221 | 221px | 13.8125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 27 |
| full | 100px | 1 |

## CSS Custom Properties

### Spacing

```css
--pageMarginTotal: 32px;
--negPageMargin: calc(var(--pageMarginTotal) * -1);
--pageMargin: calc(var(--pageMarginTotal) - (var(--gutter) / 2));
```

### Other

```css
--gutter: 16px;
--fullBleedWidth: calc(100% + (var(--pageMarginTotal) * 2));
--innerWidth: calc(100% - (var(--pageMarginTotal) * 2));
--easingOut: cubic-bezier(.16, 1, .3, 1);
--easing: cubic-bezier(.83, 0, .17, 1);
--black: hsla(0, 0%, 11%, 1);
--grey-80: hsla(0, 0%, 16%, 1);
--grey-70: hsla(0, 0%, 20%, 1);
--grey-60: hsla(0, 0%, 27%, 1);
--grey-50: hsla(0, 0%, 42%, 1);
--grey-40: hsla(60, 0%, 60%, 1);
--grey-30: hsla(0, 0%, 77%, 1);
--grey-20: hsla(0, 0%, 82%, 1);
--grey-10: hsla(0, 0%, 92%, 1);
--grey-5: hsla(0, 0%, 97%, 1);
--white: hsla(0, 0%, 100%, 1);
--headerheight: calc(10.983009vw + 80px);
```

### Dependencies

```css
--negPageMargin: --pageMarginTotal;
--fullBleedWidth: --pageMarginTotal;
--innerWidth: --pageMarginTotal;
--pageMargin: --pageMarginTotal,--gutter;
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
| 950px | 950px | max-width |
| 1200px | 1200px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.4s`, `0.2s`, `0.8s`, `0.3s`, `0.06s`, `0.12s`, `0.18s`, `0.24s`, `0.36s`, `0.42s`, `0.48s`

### Common Transitions

```css
transition: all;
transition: background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
transition: padding-left 0.2s, padding-right 0.2s;
transition: background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
transition: fill 0.4s cubic-bezier(0.16, 1, 0.3, 1);
transition: background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.83, 0, 0.17, 1), border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.2s, visibility 0.2s;
transition: opacity 0.3s cubic-bezier(0.83, 0, 0.17, 1);
transition: background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1);
transition: transform 0.8s cubic-bezier(0.83, 0, 0.17, 1) 0.06s, opacity 0.2s cubic-bezier(0.83, 0, 0.17, 1) 0.06s, clip-path 0.8s cubic-bezier(0.83, 0, 0.17, 1) 0.06s;
```

### Keyframe Animations

**mobileMenuBoxIn**
```css
@keyframes mobileMenuBoxIn {
  0% { width: 0px; height: 48px; }
  50% { width: calc(100vw - var(--pageMarginTotal) * 2); height: 48px; }
  100% { width: calc(100vw - var(--pageMarginTotal) * 2); height: var(--targetHeight); }
}
```

**mobileMenuBoxOut**
```css
@keyframes mobileMenuBoxOut {
  0% { width: calc(100vw - var(--pageMarginTotal) * 2); height: var(--targetHeight); }
  50% { width: calc(100vw - var(--pageMarginTotal) * 2); height: 48px; }
  100% { width: 0px; height: 48px; }
}
```

**fadeIn**
```css
@keyframes fadeIn {
  100% { opacity: 1; }
}
```

**fadeOut**
```css
@keyframes fadeOut {
  100% { opacity: 0; }
}
```

**pulse**
```css
@keyframes pulse {
  0% { background-color: hsla(var(--project-hue),var(--project-sat),var(--project-lum),1); }
  10% { background-color: hsla(var(--project-hue),var(--project-sat),var(--project-pulse),1); }
  20%, 100% { background-color: hsla(var(--project-hue),var(--project-sat),var(--project-lum),1); }
}
```

**pageImageTransition**
```css
@keyframes pageImageTransition {
  100% { width: var(--targetWidth); top: var(--targetTop); left: var(--targetLeft); }
}
```

**pageImageClose**
```css
@keyframes pageImageClose {
  100% { width: var(--endWidth); top: var(--endTop); left: var(--endLeft); height: var(--endHeight); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (7 instances)

```css
.button {
  background-color: rgb(235, 235, 235);
  color: rgb(153, 153, 153);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (26 instances)

```css
.card {
  background-color: rgb(247, 247, 247);
  border-radius: 6px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (31 instances)

```css
.link {
  color: rgb(41, 41, 41);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (3 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(41, 41, 41);
  padding-top: 13px;
  padding-bottom: 11px;
  padding-left: 0px;
  padding-right: 0px;
  position: relative;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(41, 41, 41);
  padding-top: 0px;
  padding-bottom: 16px;
  font-size: 14px;
}
```

### Dropdowns (4 instances)

```css
.dropdown {
  background-color: rgb(235, 235, 235);
  border-radius: 0px;
  border-color: rgb(41, 41, 41);
  padding-top: 0px;
}
```

### Switches (5 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(153, 153, 153);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(153, 153, 153);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(153, 153, 153);
  font-size: 12px;
  font-weight: 400;
```

### Card — 26 instances, 1 variant

**Variant 1** (26 instances)

```css
  background: rgb(247, 247, 247);
  color: rgb(41, 41, 41);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 0px none rgb(41, 41, 41);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**2 grid containers** and **39 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 1x |
| 4-column | 1x |

### Grid Templates

```css
grid-template-columns: 292px 292px 292px 292px;
gap: 40px 16px;
grid-template-columns: repeat(2, 1fr);
gap: 16px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/wrap | 5x |
| row/nowrap | 34x |

**Gap values:** `16px`, `40px 16px`, `8px`, `normal 16px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 12px | No | 2 | Yes | 11999px |
| tablet (768px) | 12px | No | 2 | Yes | 22260px |
| desktop (1280px) | 14px | No | 4 | Yes | 3139px |
| wide (1920px) | 14px | No | 4 | Yes | 4329px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `11999px` → `22260px`

**768px → 1280px** (tablet → desktop):
- Body font size: `12px` → `14px`
- Max grid columns: `2` → `4`
- Page height: `22260px` → `3139px`

**1280px → 1920px** (desktop → wide):
- Page height: `3139px` → `4329px`

## Interaction States

### Button States

**"Text mode( N )"**
```css
/* Hover */
color: rgb(153, 153, 153) → rgb(41, 41, 41);
border-color: rgb(153, 153, 153) → rgb(41, 41, 41);
outline: rgb(153, 153, 153) none 0px → rgb(41, 41, 41) none 0px;
```
```css
/* Focus */
color: rgb(153, 153, 153) → rgb(41, 41, 41);
border-color: rgb(153, 153, 153) → rgb(41, 41, 41);
outline: rgb(153, 153, 153) none 0px → rgb(41, 41, 41) none 0px;
```

**"Dark mode( N )"**
```css
/* Hover */
color: rgb(153, 153, 153) → rgb(41, 41, 41);
border-color: rgb(153, 153, 153) → rgb(41, 41, 41);
outline: rgb(153, 153, 153) none 0px → rgb(41, 41, 41) none 0px;
```
```css
/* Focus */
color: rgb(153, 153, 153) → rgb(41, 41, 41);
border-color: rgb(153, 153, 153) → rgb(41, 41, 41);
outline: rgb(153, 153, 153) none 0px → rgb(41, 41, 41) none 0px;
```

**"Monochrome( N )"**
```css
/* Hover */
color: rgb(153, 153, 153) → rgb(41, 41, 41);
border-color: rgb(153, 153, 153) → rgb(41, 41, 41);
outline: rgb(153, 153, 153) none 0px → rgb(41, 41, 41) none 0px;
```
```css
/* Focus */
color: rgb(153, 153, 153) → rgb(41, 41, 41);
border-color: rgb(153, 153, 153) → rgb(41, 41, 41);
outline: rgb(153, 153, 153) none 0px → rgb(41, 41, 41) none 0px;
```

### Link Hover

```css
color: rgb(41, 41, 41) → rgb(153, 153, 153);
border-color: rgb(41, 41, 41) → rgb(153, 153, 153);
outline: rgb(41, 41, 41) none 3px → rgb(153, 153, 153) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 100/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 9 !important rules — prefer specificity over overrides
- 83% of CSS is unused — consider purging
- 585 duplicate CSS declarations

## Z-Index Map

**6 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 20,25 | header.h.i.d.e. .s.c.r.o.l.l.e.d, div.m.o.b.i.l.e.-.m.e.n.u.-.b.o.x.-.a.n.i.m.a.t.e, div.m.o.b.i.l.e.-.m.e.n.u.-.b.o.x |
| base | 2,5 | div.h.e.a.d.e.r.-.b.o.t.t.o.m, div.h.e.a.d.e.r.-.l.o.g.o, main |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| SoehneBuch | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 26 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (26x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `60ms` | 60 |
| `xs` | `120ms` | 120 |
| `sm` | `180ms` | 180 |
| `md` | `300ms` | 300 |
| `lg` | `420ms` | 420 |
| `xl` | `800ms` | 800 |

### Easing Families

- **ease-out** (42 uses) — `cubic-bezier(0.16, 1, 0.3, 1)`
- **custom** (28 uses) — `cubic-bezier(0.83, 0, 0.17, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `fadeOut` | fade | opacity | 9 |

## Component Anatomy

### card — 26 instances

**Slots:** media

### button — 3 instances

**Slots:** label

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **text** (1)
- **dark** (1)
- **monochrome** (1)

### Button Copy Patterns

- "text mode
( n )" (1×)
- "dark mode
( n )" (1×)
- "monochrome
( n )" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Harry Atkins — Independent frontend developer

## Section Roles

Reading order (top→bottom): content → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | content | — | 0.3 |
| 2 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.266 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 100px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.538)
**Counts:** total 26, svg 0, icon 0, screenshot-like 0, photo-like 26
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Screenshots

6 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 119 × 12 | `screenshots/button-default-0.png` |
| button--default | 1 | 119 × 12 | `screenshots/button-default-1.png` |
| button--default | 2 | 119 × 12 | `screenshots/button-default-2.png` |
| card--default | 0 | 292 × 292 | `screenshots/card-default-0.png` |
| card--default | 1 | 292 × 292 | `screenshots/card-default-1.png` |
| card--default | 2 | 292 × 292 | `screenshots/card-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `SoehneBuch` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
