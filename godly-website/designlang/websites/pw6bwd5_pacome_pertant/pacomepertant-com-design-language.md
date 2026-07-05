# Design Language: Pacôme Pertant ✲ Portfolio

> Extracted from `https://pacomepertant.com/` on July 5, 2026
> 479 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#fafafa` | hsl(0, 0%, 98%) | 856 |
| `#0a0a0a` | hsl(0, 0%, 4%) | 114 |

### Background Colors

Used on large-area elements: `#0a0a0a`

### Text Colors

Text color palette: `#fafafa`, `#0a0a0a`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#fafafa` | text, border, background | 856 |
| `#0a0a0a` | background, text, border | 114 |

## Typography

### Font Families

- **Indivisible Variable** — used for body (406 elements)
- **Indivisible** — used for body (73 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 81.2px | 5.075rem | 500 | 81.2px | -0.72px | g, path |
| 80px | 5rem | 500 | 80px | -4px | div, a, span |
| 24px | 1.5rem | 500 | 24px | -0.72px | div, svg, defs, clippath |
| 18px | 1.125rem | 400 | 18px | -0.72px | body, div, svg, g |
| 16px | 1rem | 500 | 16px | -0.72px | a |
| 14px | 0.875rem | 400 | 14px | -0.72px | button |
| 1px | 0.0625rem | 400 | 1px | -0.04px | html, head, meta, script |

### Body Text

```css
body { font-size: 18px; font-weight: 400; line-height: 18px; }
```

### Font Weights in Use

`500` (267x), `400` (212x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-14 | 14px | 0.875rem |
| spacing-20 | 20px | 1.25rem |
| spacing-45 | 45px | 2.8125rem |
| spacing-490 | 490px | 30.625rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xl | 20px | 1 |
| xl | 24px | 2 |
| full | 50px | 8 |
| full | 100px | 1 |

## Box Shadows

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 8px 0px;
```

## CSS Custom Properties

### Colors

```css
--color-black: #0a0a0a;
--color-white: #fafafa;
--color-white20: #fafafa20;
--color-bg-dark: #0a0a0a;
--color-bg-dark20: #0a0a0a20;
--color-bg-dark40: #0a0a0a40;
--color-bg-dark60: #0a0a0a60;
--color-bg-dark-transparent: #0a0a0a00;
--color-bg-grey: #171717;
--color-pop-green: #21ffc0;
--color-grey: #e6e6e6;
--ease-spring: linear(0,.0014,.0055 1.03%,.0239,.053 3.44%,.0961 4.81%,.1957 7.39%,.4354 12.88%,.5484,.6494,.7362,.8083 23.88%,.8696,.9168 29.72%,.9368,.9536 32.81%,.9793 35.9%,.997 39.17%,1.0084 42.77%,1.0142 47.07%,1.0144 53.43%,1.0054 68.37%,1.0019 77.3%,.9998 99.98%);
```

### Spacing

```css
--grid-margin: 30rem;
--gap-xs: 10rem;
--gap-s: 15rem;
--gap-m: 30rem;
--gap-l: 60rem;
--gap-xl: 90rem;
--gap-xxl: 120rem;
--gap-xxxl: 180rem;
--gap-20: 20rem;
--gap-45: 45rem;
--padding: 10rem;
```

### Typography

```css
--main-font-name: "Indivisible Variable";
--display-font-name: "Indivisible Variable";
--main-font: var(--main-font-name),"Helvetica Neue","Arial",sans-serif;
--display-font: var(--display-font-name),"Helvetica Neue","Arial",sans-serif;
```

### Radii

```css
--radius-xs: 4rem;
--radius-s: 8rem;
--radius-m: 12rem;
--radius-l: 16rem;
--radius-xl: 20rem;
--radius-full: 9999px;
```

### Other

```css
--vw: 100vw;
--vh: 100vh;
--ivh: 100dvh;
--rem: 1px;
--grid-gutter: 16rem;
--grid-column: calc(var(--vw)/12 - var(--grid-gutter)*11/12 - var(--grid-margin)*2/12);
--ease-quad-in-out: cubic-bezier(.455,.03,.515,.955);
--ease-expo-out: cubic-bezier(.19,1,.22,1);
```

### Dependencies

```css
--main-font: --main-font-name;
--display-font: --display-font-name;
--grid-column: --vw,--grid-gutter,--grid-margin;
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
| sm | 420px | max-width |
| 900px | 900px | max-width |
| lg | 1024px | max-width |
| 1400px | 1400px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.5s`, `0.2s`, `0.3s`, `0.35s`, `0.8s`, `0.1s`, `0.9s`, `1s`, `0.15s`

### Common Transitions

```css
transition: all;
transition: opacity 0.5s ease-out;
transition: transform 0.2s ease-out;
transition: opacity 0.2s ease-out, transform 0.5s linear(0 0%, 0.0014 0.515%, 0.0055 1.03%, 0.0239 2.235%, 0.053 3.44%, 0.0961 4.81%, 0.1957 7.39%, 0.4354 12.88%, 0.5484 15.63%, 0.6494 18.38%, 0.7362 21.13%, 0.8083 23.88%, 0.8696 26.8%, 0.9168 29.72%, 0.9368 31.265%, 0.9536 32.81%, 0.9793 35.9%, 0.997 39.17%, 1.0084 42.77%, 1.0142 47.07%, 1.0144 53.43%, 1.0054 68.37%, 1.0019 77.3%, 0.9998 99.98%);
transition: opacity 0.3s ease-out;
transition: transform 0.3s linear(0 0%, 0.0014 0.515%, 0.0055 1.03%, 0.0239 2.235%, 0.053 3.44%, 0.0961 4.81%, 0.1957 7.39%, 0.4354 12.88%, 0.5484 15.63%, 0.6494 18.38%, 0.7362 21.13%, 0.8083 23.88%, 0.8696 26.8%, 0.9168 29.72%, 0.9368 31.265%, 0.9536 32.81%, 0.9793 35.9%, 0.997 39.17%, 1.0084 42.77%, 1.0142 47.07%, 1.0144 53.43%, 1.0054 68.37%, 1.0019 77.3%, 0.9998 99.98%), opacity 0.3s;
transition: opacity 0.2s 0.35s, transform 0.2s 0.35s;
transition: transform 0.8s linear(0 0%, 0.0014 0.515%, 0.0055 1.03%, 0.0239 2.235%, 0.053 3.44%, 0.0961 4.81%, 0.1957 7.39%, 0.4354 12.88%, 0.5484 15.63%, 0.6494 18.38%, 0.7362 21.13%, 0.8083 23.88%, 0.8696 26.8%, 0.9168 29.72%, 0.9368 31.265%, 0.9536 32.81%, 0.9793 35.9%, 0.997 39.17%, 1.0084 42.77%, 1.0142 47.07%, 1.0144 53.43%, 1.0054 68.37%, 1.0019 77.3%, 0.9998 99.98%), right 0.8s linear(0 0%, 0.0014 0.515%, 0.0055 1.03%, 0.0239 2.235%, 0.053 3.44%, 0.0961 4.81%, 0.1957 7.39%, 0.4354 12.88%, 0.5484 15.63%, 0.6494 18.38%, 0.7362 21.13%, 0.8083 23.88%, 0.8696 26.8%, 0.9168 29.72%, 0.9368 31.265%, 0.9536 32.81%, 0.9793 35.9%, 0.997 39.17%, 1.0084 42.77%, 1.0142 47.07%, 1.0144 53.43%, 1.0054 68.37%, 1.0019 77.3%, 0.9998 99.98%), top 0.8s linear(0 0%, 0.0014 0.515%, 0.0055 1.03%, 0.0239 2.235%, 0.053 3.44%, 0.0961 4.81%, 0.1957 7.39%, 0.4354 12.88%, 0.5484 15.63%, 0.6494 18.38%, 0.7362 21.13%, 0.8083 23.88%, 0.8696 26.8%, 0.9168 29.72%, 0.9368 31.265%, 0.9536 32.81%, 0.9793 35.9%, 0.997 39.17%, 1.0084 42.77%, 1.0142 47.07%, 1.0144 53.43%, 1.0054 68.37%, 1.0019 77.3%, 0.9998 99.98%);
transition: transform 0.5s, opacity 0.3s;
transition: opacity 0.1s, transform 0.1s;
```

### Keyframe Animations

**moveAlong-447240ac**
```css
@keyframes moveAlong-447240ac {
  0% { offset-distance: -100%; }
  100% { offset-distance: 0px; }
}
```

**moveAlong-447240ac**
```css
@keyframes moveAlong-447240ac {
  0% { offset-distance: -100%; }
  100% { offset-distance: 0px; }
}
```

**fadeInScale-e208648f**
```css
@keyframes fadeInScale-e208648f {
  0% { opacity: 0; transform: scale(0); }
  100% { opacity: 1; transform: scale(1); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (7 instances)

```css
.button {
  background-color: rgb(10, 10, 10);
  color: rgb(250, 250, 250);
  font-size: 18px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Links (8 instances)

```css
.link {
  color: rgb(10, 10, 10);
  font-size: 18px;
  font-weight: 500;
}
```

### Navigation (1 instances)

```css
.navigatio {
  color: rgb(250, 250, 250);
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
  color: rgb(10, 10, 10);
  padding-top: 20px;
  padding-bottom: 20px;
  font-size: 18px;
}
```

### Modals (1 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (2 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(10, 10, 10);
  padding-top: 20px;
}
```

### Badges (4 instances)

```css
.badge {
  color: rgb(250, 250, 250);
  font-size: 18px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Switches (1 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(250, 250, 250);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(250, 250, 250);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(250, 250, 250);
  font-size: 18px;
  font-weight: 500;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(250, 250, 250);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(250, 250, 250);
  font-size: 18px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 15px 28px 15px 15px;
  border-radius: 100px;
  border: 0px none rgb(10, 10, 10);
  font-size: 18px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(10, 10, 10);
  color: rgb(250, 250, 250);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px none rgb(250, 250, 250);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(10, 10, 10);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(250, 250, 250);
  color: rgb(10, 10, 10);
  padding: 14px 14px 14px 14px;
  border-radius: 50px;
  border: 0px none rgb(10, 10, 10);
  font-size: 18px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(250, 250, 250);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(250, 250, 250);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**0 grid containers** and **18 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 5x |
| row/nowrap | 12x |
| row/wrap | 1x |

**Gap values:** `15px`, `20px`, `30px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 19px | Yes | 0 | No | 812px |
| tablet (768px) | 19px | Yes | 0 | No | 1024px |
| desktop (1280px) | 18px | Yes | 0 | No | 800px |
| wide (1920px) | 18px | Yes | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Body font size: `19px` → `18px`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 95/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 100/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 5 !important rules — prefer specificity over overrides
- 565 duplicate CSS declarations

## Z-Index Map

**8 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.l.o.a.d.e.r |
| sticky | 10,40 | div.s.h.o.w.r.e.e.l.-.t.h.u.m.b.n.a.i.l, button.s.o.u.n.d.-.b.u.t.t.o.n, div.s.u.b.w.r.a.p.p.e.r |
| base | -1,0 | svg.s.t.a.r, div.b.a.c.k.g.r.o.u.n.d, svg |

## SVG Icons

**8 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 6 |
| xl | 2 |

**Icon colors:** `rgb(255,255,255)`, `rgb(0,0,0)`, `rgb(0, 0, 0)`, `url(#a)`, `#f8f8f8`, `currentColor`, `white`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Indivisible | self-hosted | 400 | normal |
| indivisible-variable | self-hosted | 110 900, 200 900 | italic, normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 1 | objectFit: cover, borderRadius: 20px, shape: pill |

**Aspect ratios:** 4:3 (1x)

## Motion Language

**Feel:** mechanical · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `800ms` | 800 |

### Easing Families

- **ease-in-out** (10 uses) — `ease`
- **linear** (12 uses) — `linear`
- **custom** (1 uses) — `cubic-bezier(0.455, 0.03, 0.515, 0.955)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `moveAlong-447240ac` | custom | offset-distance | 88 |
| `moveAlong-447240ac` | custom | offset-distance | 88 |

## Component Anatomy

### button — 9 instances

**Slots:** label

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **spiral** (2)
- **list** (2)
- **enter** (2)
- **menu** (1)
- **close** (1)

### Button Copy Patterns

- "spiral
spiral" (2×)
- "list
list" (2×)
- "menu" (1×)
- "close" (1×)
- "enter with sound" (1×)
- "enter without sound" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** I’m Pacome Pertant, motion and sound designer based in Paris. I move shapes and sound  to create emotional content. Always playing with rhythm, sound and visual narrative on a 2D and/or 3D canvas. Cle

## Section Roles

Reading order (top→bottom): content → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 100px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.05)
**Counts:** total 1, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** soft

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| about | https://pacomepertant.com/about | ok |

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 60 × 18 | `screenshots/button-default-0.png` |
| button--default | 1 | 39 × 18 | `screenshots/button-default-1.png` |
| button--default | 2 | 60 × 18 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Indivisible Variable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
