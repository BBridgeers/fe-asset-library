# Design Language: Bécane

> Extracted from `https://www.becaneparis.com/` on July 4, 2026
> 188 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ff0000` | rgb(255, 0, 0) | hsl(0, 100%, 50%) | 12 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#0a0a0a` | hsl(0, 0%, 4%) | 238 |
| `#000000` | hsl(0, 0%, 0%) | 116 |
| `#b2b2b2` | hsl(0, 0%, 70%) | 20 |
| `#ffffff` | hsl(0, 0%, 100%) | 9 |
| `#f6f6f6` | hsl(0, 0%, 96%) | 5 |
| `#e6e6e6` | hsl(0, 0%, 90%) | 1 |

### Background Colors

Used on large-area elements: `#f6f6f6`, `#ff0000`

### Text Colors

Text color palette: `#000000`, `#0a0a0a`, `#b2b2b2`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#0a0a0a` | text, border | 238 |
| `#000000` | text, border | 116 |
| `#b2b2b2` | text, border | 20 |
| `#ff0000` | background | 12 |
| `#ffffff` | background | 9 |
| `#f6f6f6` | background, border | 5 |
| `#e6e6e6` | border | 1 |

## Typography

### Font Families

- **Eurostile Becane** — used for all (187 elements)
- **Times New Roman** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 30px | 1.875rem | 700 | 30px | normal | div, h1 |
| 16px | 1rem | 400 | normal | normal | source |
| 12px | 0.75rem | 400 | normal | normal | body, div, script, next-route-announcer |
| 8px | 0.5rem | 400 | 8.8px | 0.32px | main, header, div, a |
| 1px | 0.0625rem | 400 | normal | normal | html, head, link, title |

### Heading Scale

```css
h1 { font-size: 30px; font-weight: 700; line-height: 30px; }
h5 { font-size: 8px; font-weight: 400; line-height: 8.8px; }
```

### Body Text

```css
body { font-size: 8px; font-weight: 400; line-height: 8.8px; }
```

### Font Weights in Use

`400` (185x), `700` (3x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-86 | 86px | 5.375rem |
| spacing-100 | 100px | 6.25rem |
| spacing-443 | 443px | 27.6875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 2 |

## CSS Custom Properties

### Colors

```css
--color-off-black: #0a0a0a;
--color-medium-grey: #b2b2b2;
--color-divider: #e6e6e6;
--color-off-white: #f6f6f6;
--color-white: #fff;
--color-overlay: hsla(0,0%,96%,.8);
--color-hover: #666;
--color-main: var(--color-off-black);
--color-background: var(--color-off-white);
--color-inner-background: var(--color-white);
--border-size: 0.5rem;
--border-radius: 3rem;
--inner-border-radius: 1rem;
```

### Spacing

```css
--gap-s: 8rem;
--gap: 10rem;
--grid-margin: 30rem;
--bar-margin: 2rem;
```

### Typography

```css
--main-font-name: "Eurostile Becane";
--main-font: var(--main-font-name),"Helvetica Neue","Arial",sans-serif;
```

### Other

```css
--vw: 100vw;
--vh: 100vh;
--ivh: 100vh;
--rem: 1px;
--grid-gutter: 20rem;
--grid-column: calc((var(--vw) - 11 * var(--grid-gutter) - 2 * var(--grid-margin)) / 12);
--viewport-inset: var(--grid-gutter);
--bar-height: 28rem;
--header-height: calc(var(--bar-height) * 2);
--offset-top: calc(var(--header-height) + var(--grid-gutter));
--info-offset: calc(var(--offset-top) + 68rem);
--headings-height: 46rem;
--width-reference: 1440;
```

### Dependencies

```css
--main-font: --main-font-name;
--color-main: --color-off-black;
--color-background: --color-off-white;
--color-inner-background: --color-white;
--grid-column: --vw,--grid-gutter,--grid-margin;
--viewport-inset: --grid-gutter;
--header-height: --bar-height;
--offset-top: --header-height,--grid-gutter;
--info-offset: --offset-top;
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
| 900px | 900px | max-width |
| 901px | 901px | min-width |

## Transitions & Animations

**Durations:** `0.3s`

### Common Transitions

```css
transition: all;
transition: transform 0.3s;
```

### Keyframe Animations

**Header_shine__UHnJg**
```css
@keyframes Header_shine__UHnJg {
  0% { background-position: 100px 0px; }
  100% { background-position: -100px 0px; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (10 instances)

```css
.button {
  color: rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Links (9 instances)

```css
.link {
  color: rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
}
```

### Navigation (16 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(10, 10, 10);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (10 instances)

```css
.foote {
  background-color: rgb(255, 255, 255);
  color: rgb(10, 10, 10);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 8px;
}
```

### Dropdowns (3 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  border-color: rgb(10, 10, 10);
  padding-top: 0px;
}
```

### Badges (1 instances)

```css
.badge {
  color: rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 0px 0px 0px 0px;
  border-radius: 1px;
  border: 0px none rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(10, 10, 10);
  padding: 10px 10px 9px 10px;
  border-radius: 0px;
  border: 0px 1px 0px 0px none solid none none rgb(10, 10, 10) rgb(230, 230, 230) rgb(10, 10, 10) rgb(10, 10, 10);
  font-size: 8px;
  font-weight: 400;
```

## Layout System

**6 grid containers** and **39 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 5x |
| 12-column | 1x |

### Grid Templates

```css
grid-template-columns: 1280px;
grid-template-columns: 83.3281px 83.3281px 83.3438px 83.3281px 83.3281px 83.3438px 83.3281px 83.3281px 83.3438px 83.3281px 83.3281px 83.3438px;
gap: 20px;
grid-template-columns: 280.141px;
grid-template-columns: 280.141px;
grid-template-columns: 280.141px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 6x |
| row/nowrap | 33x |

**Gap values:** `10px`, `20px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 14px | Yes | 8 | No | 1284px |
| tablet (768px) | 14px | Yes | 8 | No | 1342px |
| desktop (1280px) | 12px | Yes | 12 | No | 1623px |
| wide (1920px) | 12px | Yes | 12 | No | 1672px |

### Breakpoint Changes

**768px → 1280px** (tablet → desktop):
- Body font size: `14px` → `12px`
- H1 size: `20px` → `30px`
- Max grid columns: `8` → `12`
- Page height: `1342px` → `1623px`

## Interaction States

### Button States

**"Cart00"**
```css
/* Hover */
color: rgb(10, 10, 10) → rgb(178, 178, 178);
border-color: rgb(10, 10, 10) → rgb(178, 178, 178);
outline: rgb(10, 10, 10) none 3px → rgb(178, 178, 178) none 3px;
```
```css
/* Focus */
color: rgb(10, 10, 10) → rgb(178, 178, 178);
border-color: rgb(10, 10, 10) → rgb(178, 178, 178);
outline: rgb(10, 10, 10) none 3px → rgb(178, 178, 178) none 3px;
```

### Link Hover

```css
color: rgb(10, 10, 10) → rgb(178, 178, 178);
border-color: rgb(10, 10, 10) → rgb(178, 178, 178);
outline: rgb(10, 10, 10) none 3px → rgb(178, 178, 178) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 92/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 100/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 9 !important rules — prefer specificity over overrides
- 68% of CSS is unused — consider purging
- 538 duplicate CSS declarations

## Z-Index Map

**13 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,99999 | div.R.o.o.t._.s.t.i.c.k.y._._.D.d.J.e.w. .R.o.o.t._.p.a.g.e.I.n.f.o._._.8.F.I.k.A, header.H.e.a.d.e.r._.w.r.a.p.p.e.r._._.S.K.B.6.q, div.A.d.a.p.t.a.b.l.e.W.r.a.p.p.e.r._.w.r.a.p.p.e.r._._.b.T.o.A.F. .P.a.n.e.l._.w.r.a.p.p.e.r._._.V.1.5.n.e. .A.d.a.p.t.a.b.l.e.W.r.a.p.p.e.r._.v.e.r.t.i.c.a.l._._.v.g.4.Z.q. .A.d.a.p.t.a.b.l.e.W.r.a.p.p.e.r._.e.n.a.b.l.e.d._._.4.c.y.J.p |
| dropdown | 100,900 | div.F.o.o.t.e.r._.w.r.a.p.p.e.r._._.y.x.A.O.D, div.A.d.a.p.t.a.b.l.e.W.r.a.p.p.e.r._.w.r.a.p.p.e.r._._.b.T.o.A.F. .H.e.a.d.i.n.g.s._.w.r.a.p.p.e.r._._.7.5.B.9.v. .P.a.g.e.I.n.f.o._.h.e.a.d.i.n.g.s._._.c.v.U.v.j. .A.d.a.p.t.a.b.l.e.W.r.a.p.p.e.r._.v.e.r.t.i.c.a.l._._.v.g.4.Z.q. .A.d.a.p.t.a.b.l.e.W.r.a.p.p.e.r._.e.n.a.b.l.e.d._._.4.c.y.J.p, div.P.a.g.e.I.n.f.o._.o.u.t.e.r._._.n.n.t.O.E. .P.a.g.e.I.n.f.o._.h.a.s.B.o.t.t.o.m.L.e.f.t.B.a.r._._.B.R.4.g.E |
| sticky | 20,20 | div.P.a.g.e.I.n.f.o._.b.a.r._._.0.A.q.V.I. .P.a.g.e.I.n.f.o._.e.m.p.t.y._._.Q.0.I.y.x |
| base | -1,5 | div.H.e.a.d.e.r._.b.o.t.t.o.m.B.a.r._._.T.t.3.0.D. .H.e.a.d.e.r._.b.a.r._._.v.s.q.r.k, div.B.a.c.k.g.r.o.u.n.d._.w.r.a.p.p.e.r._._.A.7.j.5.c, div.R.o.o.t._.i.n.n.e.r._._.c.x.F.2.x |

**Issues:**
- [object Object]

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| xl | 1 |

**Icon colors:** `#0A0A0A`, `#fff`, `#0D0D0D`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Eurostile Becane | self-hosted | 400, 700 | normal |

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `md` | `300ms` | 300 |

## Component Anatomy

### button — 10 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **cart** (2)
- **all** (1)
- **stories** (1)
- **terms** (1)
- **shipping** (1)
- **size** (1)
- **hello** (1)
- **instagram** (1)

### Button Copy Patterns

- "cart
00" (2×)
- "all
27" (1×)
- "stories
04" (1×)
- "terms of service" (1×)
- "shipping policy" (1×)
- "size guide" (1×)
- "hello@becaneparis.com" (1×)
- "instagram" (1×)

### Sample Headings

> COLLECTION

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Born on the road, made for the city. Technical, protective and unapologetically feminine, our pieces give women the confidence to move freely. A call to carve your own path, with no compromise and no 

Alternates: legal (0.4)

## Section Roles

Reading order (top→bottom): hero → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | hero | COLLECTION | 0.85 |
| 1 | nav | — | 0.4 |
| 2 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.143 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 1px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 24 × 24 | `screenshots/button-default-0.png` |
| button--default | 1 | 105 × 28 | `screenshots/button-default-1.png` |
| button--default | 2 | 97 × 28 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Eurostile Becane` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
