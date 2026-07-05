# Design Language: Runway | Building AI to Simulate the World

> Extracted from `https://runwayml.com` on July 5, 2026
> 1856 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#9ecbff` | rgb(158, 203, 255) | hsl(212, 100%, 81%) | 4 |
| Secondary | `#f97583` | rgb(249, 117, 131) | hsl(354, 92%, 72%) | 9 |
| Accent | `#eef1f5` | rgb(238, 241, 245) | hsl(214, 26%, 95%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 1272 |
| `#e5e7eb` | hsl(220, 13%, 91%) | 1174 |
| `#404040` | hsl(0, 0%, 25%) | 828 |
| `#000000` | hsl(0, 0%, 0%) | 242 |
| `#0c0c0c` | hsl(0, 0%, 5%) | 148 |
| `#1a1a1a` | hsl(0, 0%, 10%) | 67 |
| `#dcdcdc` | hsl(0, 0%, 86%) | 14 |
| `#999999` | hsl(0, 0%, 60%) | 12 |
| `#666e7a` | hsl(216, 9%, 44%) | 5 |
| `#303030` | hsl(0, 0%, 19%) | 2 |
| `#262626` | hsl(0, 0%, 15%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#0c0c0c`, `#000000`, `#14141e`, `#fafafa`

### Text Colors

Text color palette: `#404040`, `#ffffff`, `#0c0c0c`, `#000000`, `#9d968e`, `#eeeeee`, `#1a1a1a`, `#e1e4e8`, `#f97583`, `#9ecbff`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.42) 38%, rgba(0, 0, 0, 0.36) 72%, rgba(0, 0, 0, 0.58) 100%);
```

```css
background-image: linear-gradient(to top, rgba(12, 12, 12, 0.85), rgba(0, 0, 0, 0));
```

```css
background-image: radial-gradient(circle at 50% 44%, rgb(70, 58, 47) 0%, rgb(29, 26, 22) 53%, rgb(12, 8, 6) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | background, text, border | 1272 |
| `#e5e7eb` | border, text | 1174 |
| `#404040` | text, border | 828 |
| `#000000` | text, border, background | 242 |
| `#0c0c0c` | background, text, border | 148 |
| `#1a1a1a` | background, text | 67 |
| `#dcdcdc` | border | 14 |
| `#999999` | text, border | 12 |
| `#f97583` | text | 9 |
| `#666e7a` | text | 5 |
| `#9ecbff` | text | 4 |
| `#b392f0` | text | 3 |
| `#303030` | background | 2 |
| `#262626` | background | 1 |
| `#eef1f5` | background | 1 |
| `#79b8ff` | text | 1 |

## Typography

### Font Families

- **abcNormal** — used for all (1096 elements)
- **Roboto** — used for all (459 elements)
- **Times New Roman** — used for body (254 elements)
- **helvetica neue** — used for all (6 elements)
- **Arial** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 124px | 7.75rem | 400 | 117.8px | -3.72px | h1 |
| 84px | 5.25rem | 400 | 84px | -3.36px | div |
| 64px | 4rem | 400 | 67.2px | -1.6px | h2, br |
| 44px | 2.75rem | 400 | 46.2px | -1.1px | h3 |
| 36px | 2.25rem | 400 | 45px | -0.9px | blockquote |
| 24px | 1.5rem | 400 | 30px | -0.24px | p, h3, span |
| 20px | 1.25rem | 400 | 25px | -0.5px | p, span |
| 16.38px | 1.0237rem | 700 | 22.932px | normal | h3 |
| 16px | 1rem | 400 | 24px | normal | html, head, link, script |
| 15px | 0.9375rem | 400 | 0px | normal | media-controller, style, slot, media-gesture-receiver |
| 14px | 0.875rem | 600 | 20px | normal | a, media-error-dialog, style, slot |
| 13.3333px | 0.8333rem | 400 | normal | normal | input |
| 13px | 0.8125rem | 400 | 15.6px | normal | media-tooltip, style, slot, div |
| 12px | 0.75rem | 400 | 17px | normal | media-preview-chapter-display, style, slot, button |
| 11.2px | 0.7rem | 400 | 40px | normal | span |

### Heading Scale

```css
h1 { font-size: 124px; font-weight: 400; line-height: 117.8px; }
h2 { font-size: 64px; font-weight: 400; line-height: 67.2px; }
h3 { font-size: 44px; font-weight: 400; line-height: 46.2px; }
h3 { font-size: 24px; font-weight: 400; line-height: 30px; }
h3 { font-size: 16.38px; font-weight: 700; line-height: 22.932px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (1645x), `700` (99x), `600` (73x), `450` (23x), `500` (16x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-44 | 44px | 2.75rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |
| spacing-96 | 96px | 6rem |
| spacing-100 | 100px | 6.25rem |
| spacing-108 | 108px | 6.75rem |
| spacing-112 | 112px | 7rem |
| spacing-128 | 128px | 8rem |
| spacing-149 | 149px | 9.3125rem |
| spacing-176 | 176px | 11rem |
| spacing-200 | 200px | 12.5rem |
| spacing-208 | 208px | 13rem |
| spacing-224 | 224px | 14rem |
| spacing-236 | 236px | 14.75rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 15 |
| md | 6px | 41 |
| md | 10px | 3 |
| xl | 20px | 1 |
| full | 25px | 8 |
| full | 9999px | 14 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
```

**xs** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0) 1px 1px 1px 0px;
```

**sm** — blur: 4px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 4px 0px;
```

## CSS Custom Properties

### Colors

```css
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-shadow: 0 0 #0000;
--tw-bg-opacity: 1;
--tw-ring-offset-width: 0px;
--tw-ring-inset: ;
--tw-border-spacing-x: 0;
--tw-shadow-colored: 0 0 #0000;
--tw-border-spacing-y: 0;
--tw-ring-color: #3b82f680;
--tw-ring-offset-color: #fff;
```

### Spacing

```css
--tw-contain-size: ;
--tw-numeric-spacing: ;
```

### Typography

```css
--tw-text-opacity: 1;
```

### Shadows

```css
--tw-shadow: 0 0 #0000;
--tw-drop-shadow: ;
```

### Other

```css
--tw-contrast: ;
--tw-backdrop-sepia: ;
--tw-sepia: ;
--tw-skew-x: 0;
--tw-ordinal: ;
--tw-backdrop-saturate: ;
--tw-contain-style: ;
--tw-backdrop-blur: ;
--tw-translate-x: 0;
--tw-gradient-via-position: ;
--tw-backdrop-invert: ;
--tw-saturate: ;
--tw-scroll-snap-strictness: proximity;
--tw-grayscale: ;
--tw-scale-x: 1;
--tw-backdrop-hue-rotate: ;
--tw-gradient-to-position: ;
--tw-brightness: ;
--tw-numeric-fraction: ;
--tw-backdrop-grayscale: ;
--tw-hue-rotate: ;
--tw-scale-y: 1;
--tw-pan-y: ;
--tw-backdrop-contrast: ;
--tw-skew-y: 0;
--tw-backdrop-brightness: ;
--tw-slashed-zero: ;
--tw-blur: ;
--tw-invert: ;
--tw-pan-x: ;
--tw-translate-y: 0;
--tw-backdrop-opacity: ;
--tw-gradient-from-position: ;
--tw-numeric-figure: ;
--tw-rotate: 0;
--tw-pinch-zoom: ;
--tw-contain-paint: ;
--tw-contain-layout: ;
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
| sm | 640px | min-width |
| md | 768px | min-width |
| lg | 1024px | min-width |
| 1200px | 1200px | min-width |
| xl | 1280px | min-width |
| 2xl | 1536px | min-width |
| 2xl | 1600px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.2s`, `0.15s`, `0.25s`, `1s`, `0.3s`, `0s`, `9s`, `0.5s`, `0.4s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.25s ease-in-out;
transition: opacity 0.25s;
transition: display 0.15s, visibility 0.15s, opacity 0.15s ease-in, transform 0.15s ease-in;
transition: opacity 1s;
transition: visibility 0.15s ease-in, opacity 0.15s ease-in, transform 0.15s ease-in;
transition: transform 0.2s ease-out;
transition: background 0.15s linear, opacity 0.2s ease-in-out;
```

### Keyframe Animations

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**fadeIn**
```css
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (64 instances)

```css
.button {
  background-color: rgba(12, 12, 12, 0.45);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (6 instances)

```css
.card {
  background-color: rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(157, 150, 142);
  border-color: rgb(157, 150, 142);
  border-radius: 0px;
  font-size: 13.3333px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (90 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (1 instances)

```css
.navigatio {
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (41 instances)

```css
.foote {
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (1 instances)

```css
.modal {
  background-color: rgba(20, 20, 30, 0.8);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (4 instances)

```css
.dropdown {
  background-color: rgba(28, 28, 28, 0.6);
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Tabs (3 instances)

```css
.tab {
  background-color: rgb(255, 255, 255);
  color: rgba(255, 255, 255, 0.55);
  font-size: 12px;
  font-weight: 400;
  padding-top: 8px;
  padding-right: 12px;
  border-color: rgb(229, 231, 235);
  border-radius: 6px;
}
```

### Accordions (12 instances)

```css
.accordion {
  color: rgb(64, 64, 64);
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(229, 231, 235);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 16 instances, 1 variant

**Variant 1** (16 instances)

```css
  background: rgba(12, 12, 12, 0.45);
  color: rgb(255, 255, 255);
  padding: 6px 12px 6px 12px;
  border-radius: 6px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 16px;
  font-weight: 400;
```

### Button — 14 instances, 1 variant

**Variant 1** (14 instances)

```css
  background: rgba(255, 255, 255, 0.3);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 3 variants

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(12, 12, 12);
  padding: 8px 12px 8px 12px;
  border-radius: 6px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 12px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(255, 255, 255, 0.55);
  padding: 8px 12px 8px 12px;
  border-radius: 6px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 12px;
  font-weight: 400;
```

**Variant 3** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(153, 153, 153);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 11px;
  font-weight: 450;
```

## Layout System

**37 grid containers** and **261 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1800px | 0px |
| 100% | 0px |
| 1600px | 20px |
| 936px | 0px |
| 1248px | 40px |
| 768px | 0px |
| 1152px | 16px |
| 1024px | 0px |
| 896px | 0px |
| 942px | 64px |
| 726px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 20x |
| 2-column | 6x |
| 4-column | 4x |
| 3-column | 4x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 392px 392px 392px;
gap: 48px 32px;
grid-template-columns: 1280px;
grid-template-columns: 1280px;
grid-template-columns: none;
grid-template-columns: 1280px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 45x |
| row/nowrap | 213x |
| row/wrap | 3x |

**Gap values:** `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px 32px`, `4px`, `64px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 1 | No | 11272px |
| tablet (768px) | 16px | Yes | 3 | No | 8981px |
| desktop (1280px) | 16px | Yes | 5 | No | 6055px |
| wide (1920px) | 16px | Yes | 5 | No | 6389px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `1` → `3`
- Page height: `11272px` → `8981px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `3` → `5`
- Page height: `8981px` → `6055px`

**1280px → 1920px** (desktop → wide):
- Page height: `6055px` → `6389px`

## Interaction States

### Button States

**"Learn more"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgba(26, 26, 26, 0.835);
outline: rgba(0, 0, 0, 0) solid 3px → rgba(58, 58, 58, 0.835) solid 3px;
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgb(26, 26, 26);
box-shadow: none → rgba(255, 255, 255, 0.92) 0px 0px 0px 1.84231px, rgba(59, 130, 246, 0.92) 0px 0px 0px 3.68462px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgba(0, 0, 0, 0) solid 3px → rgba(58, 58, 58, 0.02) solid 2px;
```

**"Learn more"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgba(26, 26, 26, 0.84);
outline: rgba(0, 0, 0, 0) solid 3px → rgba(58, 58, 58, 0.84) solid 3px;
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgb(26, 26, 26);
box-shadow: none → rgba(255, 255, 255, 0.835) 0px 0px 0px 1.67383px, rgba(59, 130, 246, 0.835) 0px 0px 0px 3.34767px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgba(0, 0, 0, 0) solid 3px → rgba(58, 58, 58, 0.114) solid 2px;
```

**"Learn more"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgba(26, 26, 26, 0.97);
outline: rgba(0, 0, 0, 0) solid 3px → rgba(58, 58, 58, 0.97) solid 3px;
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgb(26, 26, 26);
box-shadow: none → rgba(255, 255, 255, 0.92) 0px 0px 0px 1.84079px, rgba(59, 130, 246, 0.92) 0px 0px 0px 3.68158px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgba(0, 0, 0, 0) solid 3px → rgba(58, 58, 58, 0.067) solid 2px;
```

### Link Hover

```css
color: rgb(255, 255, 255) → rgb(208, 212, 212);
outline: rgb(255, 255, 255) none 3px → rgb(208, 212, 212) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 6 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#303030` | 13.2:1 | AAA |
| `#0c0c0c` | `#f7f7f7` | 18.26:1 | AAA |
| `#ffffff` | `#262626` | 15.13:1 | AAA |
| `#1a1a1a` | `#eef1f5` | 15.36:1 | AAA |
| `#0c0c0c` | `#ffffff` | 19.56:1 | AAA |

## Design System Score

**Overall: 83/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 5 font families — consider limiting to 2 (heading + body)
- 82 !important rules — prefer specificity over overrides
- 88% of CSS is unused — consider purging
- 1736 duplicate CSS declarations

## Gradients

**3 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 4 | bold |
| linear | to top | 2 | brand |
| radial | circle at 50% 44% | 3 | bold |

```css
background: linear-gradient(rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.42) 38%, rgba(0, 0, 0, 0.36) 72%, rgba(0, 0, 0, 0.58) 100%);
background: linear-gradient(to top, rgba(12, 12, 12, 0.85), rgba(0, 0, 0, 0));
background: radial-gradient(circle at 50% 44%, rgb(70, 58, 47) 0%, rgb(29, 26, 22) 53%, rgb(12, 8, 6) 100%);
```

## Z-Index Map

**6 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,40 | div.s.t.a.t.i.c. .z.-.1.0. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.b.e.t.w.e.e.n, button.a.b.s.o.l.u.t.e. .l.e.f.t.-.2...5. .t.o.p.-.2...5. .z.-.1.0. .i.n.l.i.n.e.-.f.l.e.x. .w.-.f.i.t. .m.a.x.-.w.-.[.c.a.l.c.(.1.0.0.%.-.2.0.p.x.).]. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .i.t.e.m.s.-.s.t.a.r.t. .g.a.p.-.2. .r.o.u.n.d.e.d.-.[.6.p.x.]. .b.g.-.o.f.f.B.l.a.c.k./.4.5. .p.x.-.3. .p.y.-.1...5. .t.e.x.t.-.l.e.f.t. .t.e.x.t.-.w.h.i.t.e. .b.a.c.k.d.r.o.p.-.b.l.u.r.-.s.m. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .h.o.v.e.r.:.b.g.-.o.f.f.B.l.a.c.k./.3.5, button.a.b.s.o.l.u.t.e. .l.e.f.t.-.2...5. .t.o.p.-.2...5. .z.-.1.0. .i.n.l.i.n.e.-.f.l.e.x. .w.-.f.i.t. .m.a.x.-.w.-.[.c.a.l.c.(.1.0.0.%.-.2.0.p.x.).]. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .i.t.e.m.s.-.s.t.a.r.t. .g.a.p.-.2. .r.o.u.n.d.e.d.-.[.6.p.x.]. .b.g.-.o.f.f.B.l.a.c.k./.4.5. .p.x.-.3. .p.y.-.1...5. .t.e.x.t.-.l.e.f.t. .t.e.x.t.-.w.h.i.t.e. .b.a.c.k.d.r.o.p.-.b.l.u.r.-.s.m. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .h.o.v.e.r.:.b.g.-.o.f.f.B.l.a.c.k./.3.5 |
| base | 0,2 | div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .m.x.-.a.u.t.o. .m.a.x.-.w.-.[.1.8.0.0.p.x.], div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .[.&.>.d.i.v.].:.h.-.f.u.l.l. .[.&.>.d.i.v.].:.w.-.f.u.l.l, div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .c.u.r.s.o.r.-.p.o.i.n.t.e.r. .[.&.>.d.i.v.].:.h.-.f.u.l.l. .[.&.>.d.i.v.].:.w.-.f.u.l.l |

## SVG Icons

**13 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 5 |
| md | 4 |
| xl | 4 |

**Icon colors:** `currentColor`, `white`, `#0C0C0C`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| abcNormal | self-hosted | 300, 400, 500, 600 | normal |
| timesNow | self-hosted | 400, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 15 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 6 | objectFit: contain, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (15x), 16:9 (3x), 4:3 (3x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |
| `xxl` | `9s` | 9000 |

### Easing Families

- **custom** (95 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-in-out** (107 uses) — `ease`
- **linear** (80 uses) — `linear`
- **ease-in** (1 uses) — `cubic-bezier(0.4, 0, 1, 1)`
- **ease-out** (16 uses) — `cubic-bezier(0, 0, 0.2, 1)`

## Component Anatomy

### button — 34 instances

**Slots:** label, icon
**Sizes:** sm

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **unmute** (14)
- **k** (1)
- **test** (1)
- **language** (1)
- **higher** (1)
- **ecommerce** (1)
- **software** (1)
- **travel** (1)

### Button Copy Patterns

- "unmute" (14×)
- "k-12" (1×)
- "test prep" (1×)
- "language learning" (1×)
- "higher ed" (1×)
- "ecommerce" (1×)
- "software / saas" (1×)
- "travel & hospitality" (1×)
- "telecom" (1×)
- "sales coaching" (1×)

### Sample Headings

> Runway Characters
> Real-time video agents that drive action
> Real-Time Tutoring & Education
> Customer Support & Service
> Training Simulations
> Runway Characters
> Real-time video agents that drive action
> Real-Time Tutoring & Education
> Customer Support & Service
> Training Simulations

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Build real-time conversational video agents from a single image with custom voices, knowledge, tools and expressive character motion.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): testimonial → testimonial → content → feature-grid → nav → nav → testimonial → testimonial → testimonials → content → testimonial → faq → feature-grid → footer → pricing

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | testimonial | Runway Characters | 0.8 |
| 3 | testimonial | Runway Characters | 0.8 |
| 4 | content | — | 0.3 |
| 5 | feature-grid | Real-time video agents that drive action | 0.8 |
| 6 | testimonial | Real-time isn't a claim. It's a number. | 0.8 |
| 7 | testimonial | One platform.
Every character. | 0.8 |
| 8 | testimonials | Integrate real-time avatars into your app. | 0.4 |
| 9 | content | Build a character in minutes. | 0.3 |
| 10 | testimonial | Powering real work in production. | 0.8 |
| 11 | faq | Frequently asked questions | 0.85 |
| 12 | feature-grid | Build with Characters | 0.8 |
| 13 | footer | — | 0.95 |
| 14 | pricing | — | 0.4 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.128 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 3 |

## Imagery Style

**Label:** `photography` (confidence 0.548)
**Counts:** total 21, svg 0, icon 0, screenshot-like 0, photo-like 21
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.754)

Evidence:
- tailwind-like class density 73%

## Component Screenshots

5 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--sm | 0 | 114 × 28 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 114 × 28 | `screenshots/button-outline-sm-1.png` |
| button--outline--sm | 2 | 114 × 28 | `screenshots/button-outline-sm-2.png` |
| button--default | 0 | 80 × 14 | `screenshots/button-default-0.png` |
| button--default | 1 | 65 × 14 | `screenshots/button-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `abcNormal` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
