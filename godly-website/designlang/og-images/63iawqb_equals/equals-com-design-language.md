# Design Language: Trusted AI analytics | Equals

> Extracted from `https://equals.com/` on July 4, 2026
> 450 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#b074ce` | rgb(176, 116, 206) | hsl(280, 48%, 63%) | 4 |
| Secondary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 22 |
| Accent | `#ff3716` | rgb(255, 55, 22) | hsl(8, 100%, 54%) | 10 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 821 |
| `#262626` | hsl(0, 0%, 15%) | 32 |
| `#ffffff` | hsl(0, 0%, 100%) | 21 |
| `#616161` | hsl(0, 0%, 38%) | 14 |
| `#d7d5d0` | hsl(43, 8%, 83%) | 4 |
| `#ededed` | hsl(0, 0%, 93%) | 3 |

### Background Colors

Used on large-area elements: `#faf9f5`, `#ffffff`, `#000000`

### Text Colors

Text color palette: `#000000`, `#0000ee`, `#ffffff`, `#ff3716`, `#262626`, `#606060`, `#616161`, `#2e639e`, `#1264a3`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 75%, rgba(0, 0, 0, 0.04) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 821 |
| `#262626` | text, border | 32 |
| `#0000ee` | text, border | 22 |
| `#ffffff` | background, text, border | 21 |
| `#616161` | text, border | 14 |
| `#ff3716` | text, border | 10 |
| `#b074ce` | background | 4 |
| `#d7d5d0` | border | 4 |
| `#ededed` | border, background | 3 |
| `#2e639e` | text, border | 2 |
| `#1264a3` | text, border | 2 |

## Typography

### Font Families

- **Unica77** — used for body (326 elements)
- **Lato** — used for body (60 elements)
- **Times New Roman** — used for body (38 elements)
- **Serrif Condensed** — used for all (17 elements)
- **Aeonik Fono** — used for body (8 elements)
- **Arial** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 110px | 6.875rem | 400 | 110px | -2.2px | h1, br |
| 48px | 3rem | 400 | 50px | -0.48px | h2, br, span |
| 24px | 1.5rem | 400 | 32px | -0.09px | p |
| 18px | 1.125rem | 400 | 24px | -0.09px | body, script, div, header |
| 16px | 1rem | 400 | normal | normal | html, head, title, meta |
| 14px | 0.875rem | 400 | 20px | -0.09px | ul, li, a, button |
| 13.3333px | 0.8333rem | 400 | normal | normal | input |
| 13px | 0.8125rem | 400 | 20px | normal | p |
| 12px | 0.75rem | 700 | 15px | -0.09px | span |
| 11px | 0.6875rem | 400 | 15px | -0.09px | span |
| 8px | 0.5rem | 700 | 11px | 0.16px | span |

### Heading Scale

```css
h1 { font-size: 110px; font-weight: 400; line-height: 110px; }
h2 { font-size: 48px; font-weight: 400; line-height: 50px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 20px; }
```

### Font Weights in Use

`400` (441x), `700` (8x), `500` (1x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-28 | 28px | 1.75rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |
| spacing-60 | 60px | 3.75rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-108 | 108px | 6.75rem |
| spacing-128 | 128px | 8rem |
| spacing-150 | 150px | 9.375rem |
| spacing-160 | 160px | 10rem |
| spacing-180 | 180px | 11.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 2 |
| md | 6px | 31 |
| lg | 12px | 6 |
| lg | 16px | 3 |
| full | 30px | 1 |
| full | 50px | 4 |
| full | 60px | 4 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 2px 8px -2px, rgba(0, 0, 0, 0.15) 0px 8px 24px -4px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 2px 8px -2px, rgba(0, 0, 0, 0.14) 0px 2px 10px -4px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.18) 0px 0px 0px 0.5px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(38, 38, 38, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 2px 8px -4px;
```

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 2px 8px -4px;
```

## CSS Custom Properties

### Typography

```css
--font-sans-serif: "Aeonik Pro",sans-serif;
--font-serif-condensed: "Serrif Condensed",serif;
--font-unica: "Unica77",sans-serif;
--font-fono: "Aeonik Fono",sans-serif;
--font-lato: "Lato",sans-serif;
--font-hubspot: "HubSpot Sans",sans-serif;
```

### Other

```css
--brand-black: #000000;
--brand-white: #ffffff;
--brand-grey-1: #FAF9F5;
--brand-grey-2: rgba(0, 0, 0, 0.05);
--brand-grey-3: rgba(0, 0, 0, 0.08);
--brand-grey-4: rgba(0, 0, 0, 0.15);
--brand-grey-5: rgba(0, 0, 0, 0.6);
--brand-orchid: #B074CE;
--brand-green: #20A277;
--brand-glacier: #2DCBDC;
--brand-purple: #611848;
--brand-blue: #00B;
--brand-amber: #FF3716;
--brand-peach: #FFCC91;
--brand-yellow: #FFCC00;
--brand-aquamarine: #85FAC1;
--brand-sky: #C4F2F7;
--scale-factor: calc(min(100vw - 40px, 1266px) / 1266);
--mobile-scale-factor: calc(min(100vw, 1100px) / 1100);
--header-height: 52px;
--banner-height: 0px;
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
| sm | 700px | max-width |
| 1100px | 1100px | max-width |
| 1101px | 1101px | min-width |
| 1150px | 1150px | max-width |
| xl | 1280px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.1s`, `0.16s`, `0.15s`, `0.3s`, `0.2s`, `0.25s`

### Common Transitions

```css
transition: all;
transition: text-decoration 0.1s ease-out;
transition: opacity 0.16s cubic-bezier(0.16, 1, 0.3, 1), transform 0.16s cubic-bezier(0.16, 1, 0.3, 1);
transition: box-shadow 0.1s ease-out;
transition: background-color 0.15s ease-out;
transition: width 0.15s ease-out;
transition: opacity 0.3s ease-in-out;
transition: opacity 0.2s ease-out;
transition: opacity 0.25s ease-out;
transition: opacity 0.1s ease-out;
```

### Keyframe Animations

**writebackTableBorder**
```css
@keyframes writebackTableBorder {
  0%, 30% { box-shadow: rgba(38, 38, 38, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 2px 8px -4px; }
  100%, 34% { box-shadow: 0 0 0 1px var(--accent-background),0 2px 8px -4px color-mix(in srgb,var(--accent-background) 30%,transparent); }
}
```

**writebackBorderFadeIn**
```css
@keyframes writebackBorderFadeIn {
  0%, 100% { opacity: 1; }
}
```

**writebackColumnExpand**
```css
@keyframes writebackColumnExpand {
  0% { width: 0px; }
  100%, 12% { width: 160px; }
}
```

**writebackHeaderFadeIn**
```css
@keyframes writebackHeaderFadeIn {
  0%, 8% { opacity: 0; }
  100%, 16% { opacity: 1; }
}
```

**writebackValueIn1**
```css
@keyframes writebackValueIn1 {
  0%, 12% { opacity: 0; transform: translateY(-4px); }
  100%, 18% { opacity: 1; transform: translateY(0px); }
}
```

**writebackValueIn2**
```css
@keyframes writebackValueIn2 {
  0%, 12.8% { opacity: 0; transform: translateY(-4px); }
  100%, 18.8% { opacity: 1; transform: translateY(0px); }
}
```

**writebackValueIn3**
```css
@keyframes writebackValueIn3 {
  0%, 13.6% { opacity: 0; transform: translateY(-4px); }
  100%, 19.6% { opacity: 1; transform: translateY(0px); }
}
```

**writebackValueIn4**
```css
@keyframes writebackValueIn4 {
  0%, 14.4% { opacity: 0; transform: translateY(-4px); }
  100%, 20.4% { opacity: 1; transform: translateY(0px); }
}
```

**writebackValueIn5**
```css
@keyframes writebackValueIn5 {
  0%, 15.2% { opacity: 0; transform: translateY(-4px); }
  100%, 21.2% { opacity: 1; transform: translateY(0px); }
}
```

**writebackValueIn6**
```css
@keyframes writebackValueIn6 {
  0%, 16% { opacity: 0; transform: translateY(-4px); }
  100%, 22% { opacity: 1; transform: translateY(0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (8 instances)

```css
.button {
  background-color: rgb(176, 116, 206);
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 12px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (28 instances)

```css
.card {
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 2px 8px -4px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (5 instances)

```css
.input {
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 18px;
  padding-right: 150px;
}
```

### Links (42 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (57 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 12px;
  padding-right: 12px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 2px 8px -2px, rgba(0, 0, 0, 0.15) 0px 8px 24px -4px;
}
```

### Footer (26 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Dropdowns (3 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.05) 0px 2px 8px -2px, rgba(0, 0, 0, 0.15) 0px 8px 24px -4px;
  border-color: rgb(0, 0, 0);
  padding-top: 15px;
}
```

### Badges (2 instances)

```css
.badge {
  background-color: rgb(237, 237, 237);
  color: rgb(97, 97, 97);
  font-size: 8px;
  font-weight: 700;
  padding-top: 1px;
  padding-right: 3px;
  border-radius: 2px;
}
```

### Avatars (10 instances)

```css
.avatar {
  border-radius: 6px;
  background-color: rgb(0, 0, 0);
}
```

### Tabs (3 instances)

```css
.tab {
  color: rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
  padding-top: 16px;
  padding-right: 0px;
  border-color: rgb(0, 0, 0) rgb(0, 0, 0) rgba(0, 0, 0, 0.1);
  border-radius: 0px;
}
```

### ProgressBars (3 instances)

```css
.progressBar {
  background-color: rgb(0, 0, 0);
  color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 18px;
}
```

### Switches (1 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 4 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

**Variant 2** (3 instances)

```css
  background: rgb(176, 116, 206);
  color: rgb(255, 255, 255);
  padding: 4px 12px 4px 12px;
  border-radius: 60px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Input — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 8px 108px 8px 16px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 16px 0px 32px 0px;
  border-radius: 0px;
  border: 0px 0px 1px none none solid rgb(0, 0, 0) rgb(0, 0, 0) rgba(0, 0, 0, 0.1);
  font-size: 18px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0.05);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 12px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
```

## Layout System

**14 grid containers** and **55 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1266px | 20px |
| 100% | 0px |
| 540px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 6x |
| 12-column | 6x |
| 5-column | 1x |
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 590px 590px;
gap: 60px;
grid-template-columns: 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8438px;
gap: normal 30px;
grid-template-columns: 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px;
gap: normal 30px;
grid-template-columns: 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px;
gap: normal 30px;
grid-template-columns: 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px 75.8281px;
gap: normal 30px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 35x |
| column/nowrap | 20x |

**Gap values:** `10px`, `12px`, `16px`, `20px normal`, `24px`, `30px`, `4px`, `60px`, `6px`, `8px`, `normal 30px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 18px | Yes | 3 | Yes | 9586px |
| tablet (768px) | 18px | Yes | 3 | Yes | 9795px |
| desktop (1280px) | 18px | Yes | 12 | Yes | 9051px |
| wide (1920px) | 18px | Yes | 12 | Yes | 9090px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `9586px` → `9795px`

**768px → 1280px** (tablet → desktop):
- H1 size: `48px` → `110px`
- Max grid columns: `3` → `12`
- Page height: `9795px` → `9051px`

## Interaction States

### Button States

**"Use cases"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"Get a demo"**
```css
/* Hover */
background-color: rgb(176, 116, 206) → oklab(0.612566 0.0918272 -0.0961443);
```
```css
/* Focus */
background-color: rgb(176, 116, 206) → color(srgb 0.607373 0.400314 0.710902);
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 255) none 0px;
```

**"Get a demo"**
```css
/* Hover */
background-color: rgb(176, 116, 206) → oklab(0.612587 0.0918307 -0.096148);
```
```css
/* Focus */
background-color: rgb(176, 116, 206) → color(srgb 0.607373 0.400314 0.710902);
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 255) none 0px;
```

### Input Focus

```css
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) none 0px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 33%** — 2 passing, 4 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#ffffff` | `#b074ce` | 3.37:1 | FAIL | button (4x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#616161` | `#ededed` | 5.29:1 | AA |

## Design System Score

**Overall: 76/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 33/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Good CSS variable tokenization

**Issues:**
- 6 font families — consider limiting to 2 (heading + body)
- 4 WCAG contrast failures
- 81% of CSS is unused — consider purging
- 1885 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |

```css
background: linear-gradient(rgba(0, 0, 0, 0) 75%, rgba(0, 0, 0, 0.04) 100%);
```

## Z-Index Map

**7 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.h.e.a.d.e.r._._.m.e.n.u. .h.e.a.d.e.r._._.m.e.n.u.-.-.u.s.e.-.c.a.s.e.s |
| dropdown | 200,200 | div.h.e.a.d.e.r.-.w.r.a.p.p.e.r |
| base | 0,4 | img.h.o.m.e._._.h.e.r.o.-.b.g. .d.e.s.k.t.o.p.-.o.n.l.y, div.m.o.c.k.u.p.-.s.l.a.c.k._._.m.e.s.s.a.g.e.s, h1.h.o.m.e._._.h.e.r.o.-.h.1 |

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| lg | 1 |
| xl | 1 |

**Icon colors:** `black`, `white`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Serrif Condensed | self-hosted | 400 | normal |
| Unica77 | self-hosted | 400, 500 | normal |
| Aeonik Fono | self-hosted | 400 | normal |
| Lato | google-fonts | 400, 700 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 23 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 6 | objectFit: fill, borderRadius: 8px, shape: rounded |
| gallery | 4 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (15x), 16:9 (6x), 1:1 (4x), 4:3 (3x), 4.36:1 (1x), 1.17:1 (1x), 21:9 (1x), 2.56:1 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `160ms` | 160 |
| `md` | `300ms` | 300 |

### Easing Families

- **ease-in-out** (35 uses) — `ease`
- **ease-out** (1 uses) — `cubic-bezier(0.16, 1, 0.3, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `build-tab-progress` | custom | width | 1 |

## Component Anatomy

### card — 12 instances

**Slots:** heading, description, media

### button — 8 instances

**Slots:** label
**Sizes:** small

### input — 3 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (verbose)

### Top CTA Verbs

- **get** (4)
- **build** (2)
- **use** (1)
- **head** (1)

### Button Copy Patterns

- "get a demo" (4×)
- "use cases" (1×)
- "revops analyst at a series c startup

build a daily pipeline pacing chart, created vs won across quarters" (1×)
- "founder at a series a startup

build a weekly arr dashboard with the key metrics for our gtm meeting" (1×)
- "head of revops at an ai company

which customers are dragging our ai margin into the red?" (1×)

### Sample Headings

> AI for the numbers
that can’t be wrong.
> A single source of truth for the entire team.
Same question? Same answer.
> Understand your pipeline, ARR, engagement, and more.
Build once, iterate for years.
> Wire your numbers into how your company operates.
A system, not an artifact.
> Equals syncs your team’s tools to a managed warehouse.
No data stack or team required.

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** AI for the numbers that can't be wrong. Build expert workbooks, trust every answer, and deploy them across your company.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): steps → comparison → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | comparison | — | 0.7 |
| 1 | nav | — | 0.9 |
| 2 | steps | AI for the numbers
that can’t be wrong. | 0.75 |
| 3 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.362 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 60px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.313)
**Counts:** total 33, svg 22, icon 0, screenshot-like 1, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Screenshots

10 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 65 × 20 | `screenshots/button-default-0.png` |
| button--default | 1 | 118 × 44 | `screenshots/button-default-1.png` |
| button--default | 2 | 393 × 129 | `screenshots/button-default-2.png` |
| input--default | 0 | 220 × 34 | `screenshots/input-default-0.png` |
| input--default | 1 | 380 × 56 | `screenshots/input-default-1.png` |
| input--default | 2 | 380 × 56 | `screenshots/input-default-2.png` |
| button--default--small | 0 | 97 × 26 | `screenshots/button-default-small-0.png` |
| card--default | 0 | 590 × 501 | `screenshots/card-default-0.png` |
| card--default | 1 | 590 × 393 | `screenshots/card-default-1.png` |
| card--default | 2 | 590 × 24 | `screenshots/card-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Unica77` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
