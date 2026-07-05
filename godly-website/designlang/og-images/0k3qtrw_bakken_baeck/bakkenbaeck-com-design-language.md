# Design Language: Bakken & Bæck is a design and technology studio. We build digital products, from zero to launch.

> Extracted from `https://bakkenbaeck.com/` on July 4, 2026
> 472 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#fff9d7` | rgb(255, 249, 215) | hsl(51, 100%, 92%) | 1 |
| Secondary | `#c9daf0` | rgb(201, 218, 240) | hsl(214, 57%, 86%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#fafafa` | hsl(0, 0%, 98%) | 507 |
| `#121212` | hsl(0, 0%, 7%) | 347 |
| `#000000` | hsl(0, 0%, 0%) | 94 |
| `#2d2d2d` | hsl(0, 0%, 18%) | 8 |
| `#d8d8d8` | hsl(0, 0%, 85%) | 1 |
| `#43385b` | hsl(259, 24%, 29%) | 1 |
| `#a6a6a6` | hsl(0, 0%, 65%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#43385b`, `#a6a6a6`, `#fff9d7`

### Text Colors

Text color palette: `#000000`, `#121212`, `#ffffff`, `#020202`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#fafafa` | border, background, text | 507 |
| `#121212` | text, border | 347 |
| `#000000` | text, border | 94 |
| `#2d2d2d` | background | 8 |
| `#d8d8d8` | background | 1 |
| `#c9daf0` | background | 1 |
| `#43385b` | background | 1 |
| `#a6a6a6` | background | 1 |
| `#fff9d7` | background | 1 |

## Typography

### Font Families

- **bbSans** — used for all (466 elements)
- **Times New Roman** — used for body (6 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 50px | 3.125rem | 400 | 55px | -1px | h1, span |
| 32px | 2rem | 400 | 38.4px | -0.64px | blockquote, h2, span, br |
| 20px | 1.25rem | 500 | 24px | -0.1px | h2, sup, p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 500 | 14px | -0.07px | a, button, span, svg |
| 12px | 0.75rem | 500 | 12px | -0.06px | ul, li, span, p |

### Heading Scale

```css
h1 { font-size: 50px; font-weight: 400; line-height: 55px; }
h2 { font-size: 32px; font-weight: 400; line-height: 38.4px; }
h2 { font-size: 20px; font-weight: 500; line-height: 24px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 500; line-height: 14px; }
```

### Font Weights in Use

`400` (276x), `500` (196x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 79 |

## CSS Custom Properties

### Colors

```css
--color-white: #fff;
--color-gray-400: #ededed;
--color-gray-800: #2d2d2d;
--tw-border-style: solid;
--color-burnt: #e08c5c;
--color-sand: #fff9d7;
--color-primary: #ecff31;
--color-gray-200: #fafafa;
--color-red: #d1692f;
--color-green: #41bd62;
--color-blue: #33a0f9;
--color-sky: #c9daf0;
--color-gray-500: #aeaeae;
--color-gray-900: #121212;
```

### Spacing

```css
--spacing: .25rem;
```

### Typography

```css
--default-font-feature-settings: ;
--default-font-variation-settings: ;
--default-mono-font-variation-settings: ;
--font-sans: "bbSans","bbSans Fallback";
--tracking-normal: 0em;
--font-jetbrainsmono: "jetBrainsMono","jetBrainsMono Fallback";
--font-bbsans: "bbSans","bbSans Fallback";
--default-font-family: "bbSans","bbSans Fallback";
--font-weight-medium: 500;
--font-weight-normal: 400;
--default-mono-font-feature-settings: ;
--font-mono: "jetBrainsMono","jetBrainsMono Fallback";
--default-mono-font-family: "jetBrainsMono","jetBrainsMono Fallback";
```

### Radii

```css
--radius-sm: .25rem;
--radius-3xl: 1.5rem;
--radius-xl: .75rem;
```

### Other

```css
--tw-divide-x-reverse: 0;
--tw-content: "";
--tw-rotate-y: rotateY(0);
--aspect-video: 16/9;
--tw-skew-x: skewX(0);
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-translate-x: 0;
--tw-outline-style: solid;
--page-offset-top: 45vh;
--tw-rotate-x: rotateX(0);
--tw-translate-z: 0;
--tw-rotate-z: rotateZ(0);
--default-transition-duration: .3s;
--tw-skew-y: skewY(0);
--tw-translate-y: 0;
--blur-xl: 24px;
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

**Durations:** `0.2s`, `0.4s`, `0.3s`, `0.5s`, `0.6s`, `0.8s`, `1s`, `1.2s`

### Common Transitions

```css
transition: all;
transition: top 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.4s;
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1), color 0.4s cubic-bezier(0.4, 0, 0.2, 1);
transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.5s 0.2s;
transition: 0.5s 0.4s;
```

### Keyframe Animations

**fadeIn**
```css
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**slideIn**
```css
@keyframes slideIn {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translate(0px); }
}
```

**dottedLines**
```css
@keyframes dottedLines {
  100% { stroke-dashoffset: 6px; }
}
```

**dottedLinesMobile**
```css
@keyframes dottedLinesMobile {
  100% { stroke-dashoffset: 4px; }
}
```

**marquee**
```css
@keyframes marquee {
  0% { transform: translate(0px); }
  100% { transform: translate(-100%); }
}
```

**marquee-2**
```css
@keyframes marquee-2 {
  0% { transform: translate(0px); }
  100% { transform: translate(calc(-100% - 0.5rem)); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (8 instances)

```css
.button {
  background-color: oklab(0.999994 0.0000455677 0.0000200868 / 0.6);
  color: rgb(18, 18, 18);
  font-size: 16px;
  font-weight: 400;
  padding-top: 4px;
  padding-right: 4px;
  border-radius: 4px;
}
```

### Links (40 instances)

```css
.link {
  color: rgb(18, 18, 18);
  font-size: 14px;
  font-weight: 500;
}
```

### Navigation (1 instances)

```css
.navigatio {
  color: rgb(18, 18, 18);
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
  color: rgb(18, 18, 18);
  padding-top: 56px;
  padding-bottom: 16px;
  font-size: 16px;
}
```

### Badges (16 instances)

```css
.badge {
  background-color: rgb(45, 45, 45);
  color: rgb(18, 18, 18);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 4px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(45, 45, 45);
  color: rgb(255, 255, 255);
  padding: 16px 16px 16px 16px;
  border-radius: 4px;
  border: 0px solid rgb(250, 250, 250);
  font-size: 14px;
  font-weight: 500;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: oklab(0.999994 0.0000455677 0.0000200868 / 0.6);
  color: rgb(18, 18, 18);
  padding: 4px 4px 4px 4px;
  border-radius: 4px;
  border: 0px solid rgb(250, 250, 250);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**9 grid containers** and **113 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 8x |
| 8-column | 1x |

### Grid Templates

```css
grid-template-columns: 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px;
gap: 32px 8px;
grid-template-columns: 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px;
gap: 32px 8px;
grid-template-columns: 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px;
gap: 0px 8px;
grid-template-columns: 96.6562px 96.6562px 96.6562px 96.6562px 96.6719px 96.6719px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px;
gap: 56px 8px;
grid-template-columns: 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px 96.6562px;
gap: 8px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 11x |
| row/nowrap | 96x |
| row/wrap | 6x |

**Gap values:** `0px 8px`, `16px`, `32px`, `32px 8px`, `32px normal`, `4px`, `56px`, `56px 8px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 14 | No | 6533px |
| tablet (768px) | 16px | Yes | 14 | Yes | 4625px |
| desktop (1280px) | 16px | Yes | 12 | Yes | 3688px |
| wide (1920px) | 16px | Yes | 12 | Yes | 4567px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Hamburger menu: `hidden` → `shown`
- Page height: `6533px` → `4625px`

**768px → 1280px** (tablet → desktop):
- H1 size: `28px` → `50px`
- Max grid columns: `14` → `12`
- Page height: `4625px` → `3688px`

**1280px → 1920px** (desktop → wide):
- H1 size: `50px` → `64px`
- Page height: `3688px` → `4567px`

## Interaction States

### Button States

**"Get in touchhello@bakkenbaeck."**
```css
/* Hover */
background-color: rgb(45, 45, 45) → rgb(39, 39, 39);
```
```css
/* Focus */
background-color: rgb(45, 45, 45) → rgb(22, 22, 22);
outline: rgb(255, 255, 255) none 3px → rgb(65, 189, 98) solid 3px;
```

**""**
```css
/* Hover */
background-color: oklab(0.999994 0.0000455677 0.0000200868 / 0.6) → oklab(0.999994 0.0000455678 0.0000200868 / 0.782981);
opacity: 0 → 0.457453;
```
```css
/* Focus */
background-color: oklab(0.999994 0.0000455677 0.0000200868 / 0.6) → oklab(0.999994 0.0000455678 0.0000200868 / 0.979367);
opacity: 0 → 0.948417;
outline: rgb(18, 18, 18) none 3px → rgb(65, 189, 98) solid 3px;
```

**""**
```css
/* Hover */
background-color: oklab(0.999994 0.0000455677 0.0000200868 / 0.6) → oklab(0.999994 0.0000455678 0.0000200868 / 0.836157);
opacity: 0 → 0.590392;
```
```css
/* Focus */
background-color: oklab(0.999994 0.0000455677 0.0000200868 / 0.6) → oklab(0.999994 0.0000455678 0.0000200868 / 0.997185);
opacity: 0 → 0.992963;
outline: rgb(18, 18, 18) none 3px → rgb(65, 189, 98) solid 3px;
```

### Link Hover

```css
color: rgb(18, 18, 18) → oklab(0.182203 0.0000082776 0.00000365078 / 0.645988);
outline: rgb(18, 18, 18) none 3px → oklab(0.182203 0.0000082776 0.00000365078 / 0.645988) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 6 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#2d2d2d` | 13.77:1 | AAA |

## Design System Score

**Overall: 97/100 (Grade: A)**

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
- 479 duplicate CSS declarations

## Z-Index Map

**2 unique z-index values** across 1 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 20,30 | button.a.b.s.o.l.u.t.e. .b.o.t.t.o.m.-.2. .r.i.g.h.t.-.2. .z.-.2.0. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.f.u.l.l. .b.g.-.w.h.i.t.e./.6.0. .p.-.1. .t.e.x.t.-.g.r.a.y.-.9.0.0. .o.u.t.l.i.n.e.-.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.[.b.a.c.k.g.r.o.u.n.d.-.c.o.l.o.r.,.o.p.a.c.i.t.y.]. .h.o.v.e.r.:.b.g.-.w.h.i.t.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.s.o.l.i.d. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.g.r.e.e.n. .a.c.t.i.v.e.:.b.g.-.g.r.a.y.-.8.0.0./.2.0. .l.g.:.o.p.a.c.i.t.y.-.0. .l.g.:.f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.p.a.c.i.t.y.-.1.0.0. .l.g.:.g.r.o.u.p.-.h.o.v.e.r./.v.i.d.e.o.:.o.p.a.c.i.t.y.-.1.0.0. .l.g.:.g.r.o.u.p.-.f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.p.a.c.i.t.y.-.1.0.0. .x.l.:.r.o.u.n.d.e.d.-.s.m, button.a.b.s.o.l.u.t.e. .r.i.g.h.t.-.2. .z.-.2.0. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.f.u.l.l. .b.g.-.w.h.i.t.e./.6.0. .p.-.1. .t.e.x.t.-.g.r.a.y.-.9.0.0. .o.u.t.l.i.n.e.-.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.[.b.a.c.k.g.r.o.u.n.d.-.c.o.l.o.r.,.o.p.a.c.i.t.y.]. .h.o.v.e.r.:.b.g.-.w.h.i.t.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.s.o.l.i.d. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.g.r.e.e.n. .a.c.t.i.v.e.:.b.g.-.g.r.a.y.-.8.0.0./.2.0. .l.g.:.o.p.a.c.i.t.y.-.0. .l.g.:.f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.p.a.c.i.t.y.-.1.0.0. .l.g.:.g.r.o.u.p.-.h.o.v.e.r./.v.i.d.e.o.:.o.p.a.c.i.t.y.-.1.0.0. .l.g.:.g.r.o.u.p.-.f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.p.a.c.i.t.y.-.1.0.0. .x.l.:.r.o.u.n.d.e.d.-.s.m. .l.g.:.g.r.o.u.p.-.h.o.v.e.r.:.o.p.a.c.i.t.y.-.1.0.0. .b.o.t.t.o.m.-.a.u.t.o. .t.o.p.-.2, button.a.b.s.o.l.u.t.e. .r.i.g.h.t.-.2. .z.-.2.0. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.f.u.l.l. .b.g.-.w.h.i.t.e./.6.0. .p.-.1. .t.e.x.t.-.g.r.a.y.-.9.0.0. .o.u.t.l.i.n.e.-.h.i.d.d.e.n. .t.r.a.n.s.i.t.i.o.n.-.[.b.a.c.k.g.r.o.u.n.d.-.c.o.l.o.r.,.o.p.a.c.i.t.y.]. .h.o.v.e.r.:.b.g.-.w.h.i.t.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.s.o.l.i.d. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.u.t.l.i.n.e.-.g.r.e.e.n. .a.c.t.i.v.e.:.b.g.-.g.r.a.y.-.8.0.0./.2.0. .l.g.:.o.p.a.c.i.t.y.-.0. .l.g.:.f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.p.a.c.i.t.y.-.1.0.0. .l.g.:.g.r.o.u.p.-.h.o.v.e.r./.v.i.d.e.o.:.o.p.a.c.i.t.y.-.1.0.0. .l.g.:.g.r.o.u.p.-.f.o.c.u.s.-.v.i.s.i.b.l.e.:.o.p.a.c.i.t.y.-.1.0.0. .x.l.:.r.o.u.n.d.e.d.-.s.m. .l.g.:.g.r.o.u.p.-.h.o.v.e.r.:.o.p.a.c.i.t.y.-.1.0.0. .b.o.t.t.o.m.-.a.u.t.o. .t.o.p.-.2 |

## SVG Icons

**3 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| md | 1 |
| xl | 1 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| bbSans | self-hosted | 400, normal | normal |
| jetBrainsMono | self-hosted | 400, normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 22 | objectFit: contain, borderRadius: 0px, shape: square |
| gallery | 2 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 2:1 (22x), 3:4 (2x), 4:3 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `800ms` | 800 |

### Easing Families

- **custom** (69 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `marquee-2` | slide | transform | 2 |

## Component Anatomy

### button — 7 instances

**Slots:** label
**Variants:** outline
**Sizes:** sm · lg

## Brand Voice

**Tone:** friendly · **Pronoun:** we→you · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **get** (2)

### Button Copy Patterns

- "get in touch
hello@bakkenbaeck.com" (2×)

### Sample Headings

> ()
> Bakken & Bæck is a design and technology studio. We build digital products, from zero to launch.
> Our Work
> Want to work with us?
We’d love to hear from you!
> Our Work
> Our Work
> Want to work with us?
We’d love to hear from you!

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Since 2011, we have built products with some of the most ambitious companies out there. From defining the future of conversational AI with Sierra to building decentralised platforms with Coinbase.

## Section Roles

Reading order (top→bottom): logo-wall → testimonial → nav → content → hero → nav → testimonial → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | logo-wall | () | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | testimonial | Bakken & Bæck is a design and technology studio. We build digital products, from | 0.8 |
| 3 | content | — | 0.3 |
| 4 | hero | Our Work | 0.4 |
| 5 | nav | Our Work | 0.4 |
| 6 | testimonial | — | 0.8 |
| 7 | content | Want to work with us?
We’d love to hear from you! | 0.3 |
| 8 | content | — | 0.3 |
| 9 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.078 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 4px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.493)
**Counts:** total 25, svg 22, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.643)

Evidence:
- tailwind-like class density 64%

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| about | https://bakkenbaeck.com/about | ok |

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--sm | 0 | 111 × 40 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 175 × 72 | `screenshots/button-outline-sm-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `bbSans` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
