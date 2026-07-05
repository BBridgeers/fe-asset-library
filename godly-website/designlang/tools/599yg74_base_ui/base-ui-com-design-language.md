# Design Language: Unstyled UI components for accessible design systems · Base UI

> Extracted from `https://base-ui.com` on July 4, 2026
> 467 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#2e2e2e` | hsl(0, 0%, 18%) | 752 |
| `#000000` | hsl(0, 0%, 0%) | 149 |
| `#767676` | hsl(0, 0%, 46%) | 21 |
| `#8c8c8c` | hsl(0, 0%, 55%) | 11 |
| `#f3f3f3` | hsl(0, 0%, 95%) | 8 |
| `#f9f9f9` | hsl(0, 0%, 98%) | 7 |
| `#e0e0e0` | hsl(0, 0%, 88%) | 1 |

### Background Colors

Used on large-area elements: `#fcfcfc`, `#000000`

### Text Colors

Text color palette: `#000000`, `#2e2e2e`, `#767676`, `#8c8c8c`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#2e2e2e` | text, border | 752 |
| `#000000` | text, border, background | 149 |
| `#767676` | text, border | 21 |
| `#8c8c8c` | text, border | 11 |
| `#f3f3f3` | background, border | 8 |
| `#f9f9f9` | background | 7 |
| `#e0e0e0` | border | 1 |

## Typography

### Font Families

- **die grotesk a** — used for all (462 elements)
- **Paper Mono** — used for body (4 elements)
- **die grotesk b** — used for headings (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 42px | 2.625rem | 400 | 44px | normal | h1 |
| 18px | 1.125rem | 400 | 25px | normal | a, svg, path, p |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 15px | 0.9375rem | 400 | 22px | normal | a, button, span, kbd |
| 13px | 0.8125rem | 400 | 13px | normal | div, span |
| 10px | 0.625rem | 400 | 10px | normal | kbd, svg, path |

### Heading Scale

```css
h1 { font-size: 42px; font-weight: 400; line-height: 44px; }
h2 { font-size: 18px; font-weight: 400; line-height: 25px; }
h3 { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Body Text

```css
body { font-size: 15px; font-weight: 400; line-height: 22px; }
```

### Font Weights in Use

`400` (467x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-32 | 32px | 2rem |
| spacing-48 | 48px | 3rem |
| spacing-72 | 72px | 4.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 1 |
| lg | 16px | 2 |

## Box Shadows

**xs** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 0.5px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px, rgba(0, 0, 0, 0.04) 0px 4px 8px -2px, rgba(0, 0, 0, 0.04) 0px 12px 14px -4px, rgba(0, 0, 0, 0.04) 0px 24px 64px -8px, rgba(0, 0, 0, 0.04) 0px 40px 48px -32px;
```

## CSS Custom Properties

### Colors

```css
--tw-ring-shadow: 0 0 #0000;
--color-prettylights-syntax-string-regexp: oklch(46% .12 150);
--color-line-highlight-strong: #cceaff;
--color-docs-infra-syntax-this: oklch(50% .22 31);
--color-prettylights-syntax-markup-deleted-bg: transparent;
--color-navy: oklch(31% .1 264);
--color-docs-infra-syntax-jsx-tag: oklch(45% .2 264);
--color-neutral-600: oklch(43.9% 0 0);
--color-prettylights-syntax-markup-inserted-bg: transparent;
--color-prettylights-syntax-brackethighlighter-angle: #767676;
--color-blue-700: oklch(48.8% .243 264.376);
--color-neutral-500: oklch(55.6% 0 0);
--color-neutral-300: oklch(87% 0 0);
--tw-mask-linear-to-color: transparent;
--tw-mask-linear-from-color: black;
--tw-inset-ring-shadow: 0 0 #0000;
--color-docs-infra-syntax-css-value: oklch(45% .2 264);
--color-neutral-200: oklch(92.2% 0 0);
--color-docs-infra-syntax-data-attr: oklch(45% .2 264);
--color-docs-infra-syntax-nullish: #767676;
--color-prettylights-syntax-markup-ignored-bg: transparent;
--color-prettylights-syntax-comment: #767676;
--color-content: white;
--color-docs-infra-syntax-attr-equals: oklch(50% .22 31);
--color-prettylights-syntax-markup-inserted-text: oklch(46% .12 150);
--tw-ring-offset-color: #fff;
--color-prettylights-syntax-sublimelinter-gutter-mark: #767676;
--color-red-400: oklch(70.4% .191 22.216);
--color-white: white;
--color-violet: oklch(40% .24 300);
--color-gridline: #e0e0e0;
--color-docs-infra-syntax-jsx: oklch(45% .2 264);
--color-prettylights-syntax-storage-modifier-import: oklch(31% .1 264);
--color-prettylights-syntax-markup-bold: #2e2e2e;
--color-prettylights-syntax-markup-changed-text: oklch(50% .22 31);
--color-background: #f9f9f9;
--tw-ring-offset-width: 0px;
--color-red: oklch(50% .22 31);
--color-prettylights-syntax-brackethighlighter-unmatched: oklch(50% .22 31);
--color-green: oklch(46% .12 150);
--color-neutral-700: oklch(37.1% 0 0);
--color-blue: oklch(45% .2 264);
--color-prettylights-syntax-meta-diff-range: oklch(40% .24 300);
--color-blue-800: oklch(42.4% .199 265.638);
--color-docs-infra-syntax-builtin-type: oklch(45% .2 264);
--color-neutral-900: oklch(20.5% 0 0);
--color-prettylights-syntax-constant: oklch(45% .2 264);
--tw-ring-offset-shadow: 0 0 #0000;
--color-neutral-100: oklch(97% 0 0);
--color-prettylights-syntax-variable: oklch(50% .22 31);
--color-prettylights-syntax-invalid-illegal-bg: oklch(50% .22 31);
--color-docs-infra-syntax-html-tag: oklch(46% .12 150);
--color-line-highlight-strong-mark: #99d5ff;
--color-prettylights-syntax-entity-tag: oklch(46% .12 150);
--color-prettylights-syntax-markup-deleted-text: oklch(50% .22 31);
--color-prettylights-syntax-markup-ignored-text: #767676;
--color-docs-infra-syntax-css-property: #2e2e2e;
--color-docs-infra-syntax-number: oklch(45% .2 264);
--color-docs-infra-syntax-attr-value: oklch(31% .1 264);
--color-selection: #ebebeb;
--color-docs-infra-syntax-attr-key: oklch(40% .24 300);
--color-docs-infra-syntax-boolean: oklch(45% .2 264);
--color-prettylights-syntax-keyword: oklch(50% .22 31);
--color-red-700: oklch(50.5% .213 27.518);
--color-blue-500: oklch(62.3% .214 259.815);
--color-prettylights-syntax-string: oklch(31% .1 264);
--color-gray: #767676;
--color-prettylights-syntax-entity: oklch(40% .24 300);
--color-prettylights-syntax-markup-heading: oklch(45% .2 264);
--tw-border-style: solid;
--color-prettylights-syntax-invalid-illegal-text: white;
--color-popup: white;
--color-border: #00000014;
--color-prettylights-syntax-markup-italic: #2e2e2e;
--color-prettylights-syntax-carriage-return-text: white;
--color-prettylights-syntax-markup-list: oklch(50% .22 31);
--color-neutral-950: oklch(14.5% 0 0);
--color-black: black;
--color-foreground: #2e2e2e;
--color-neutral-400: oklch(70.8% 0 0);
--color-prettylights-syntax-markup-changed-bg: transparent;
--color-neutral-800: oklch(26.9% 0 0);
--color-line-highlight: #ebf7ff;
--color-prettylights-syntax-carriage-return-bg: oklch(50% .22 31);
--color-prettylights-syntax-constant-other-reference-link: oklch(31% .1 264);
```

### Spacing

```css
--space-16: 1rem;
--space-4: .25rem;
--space-40: 2.5rem;
--space-8: .5rem;
--space-32: 2rem;
--font-size-14: .875rem;
--font-size-34: 2.125rem;
--font-size-24: 1.5rem;
--font-size-15: .9375rem;
--font-size-21: 1.3125rem;
--font-size-42: 2.625rem;
--space-24: 1.5rem;
--font-size-18: 1.125rem;
--spacing: .25rem;
--font-size-13: .8125rem;
--font-size-16: 1rem;
--space-20: 1.25rem;
--space-12: .75rem;
--tw-space-y-reverse: 0;
--space-48: 3rem;
--space-28: 1.75rem;
```

### Typography

```css
--text-2xl: 1.5rem;
--text-base--line-height: calc(1.5 / 1);
--font-mono: "Paper Mono",monospace;
--font-weight-400: 400;
--font-sans: "die grotesk a",system-ui,sans-serif;
--font-weight-bold: 700;
--default-font-family: "die grotesk a",system-ui,sans-serif;
--text-xs--line-height: calc(1 / .75);
--text-xl: 1.25rem;
--font-weight-700: 700;
--text-2xl--line-height: calc(2 / 1.5);
--text-xl--line-height: calc(1.75 / 1.25);
--text-sm: .875rem;
--text-sm--line-height: calc(1.25 / .875);
--text-xs: .75rem;
--font-weight-normal: 400;
--font-serif: Georgia,"Times New Roman",Times,"Noto Serif","DejaVu Serif",serif;
--font-sans-b: "die grotesk b",system-ui,sans-serif;
--text-base: 1rem;
--default-mono-font-family: "Paper Mono",monospace;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--shadow-3: 0 1px 1px 0 #0000000a,0 2px 6px -1px #0000000a,0 6px 12px -3px #0000000a,0 8px 16px -4px #0000000a;
--shadow-5: 0 10px 32px #0000003d,0 1px 1px #0000000a,0 4px 6px #00000014,0 1px 1px #00000014,0 24px 68px #00000029;
--shadow-1: 0 1px 1px 0 #0000000a,0 2px 1px -1px #0000000a,0 1px 3px 0 #0000000a;
--shadow-2: 0 1px 1px 0 #0000000a,0 1px 3px -1px #0000000a,0 4px 8px -2px #0000000a;
--shadow-4: 0 1px 1px 0 #0000000a,0 2px 4px -1px #0000000a,0 4px 8px -2px #0000000a,0 12px 32px -6px #0000001f,0 20px 48px -10px #0000000a;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius-3: .1875rem;
--radius-pill: 9999px;
--radius-4: .25rem;
--radius-6: .375rem;
--radius-circle: 50%;
--radius-16: 1rem;
--radius-8: .5rem;
--radius-12: .75rem;
--radius-2: .125rem;
```

### Other

```css
--container-md: 28rem;
--scroll-area-overflow-x-end: 0px;
--header-height: 4rem;
--blue-t1: #0079fa;
--indigo-t2: #0d2558;
--grape-t1: #993cd7;
--tw-mask-conic: linear-gradient(#fff,#fff);
--tw-outline-style: solid;
--gray-c3: #e0e0e0;
--gray-t2: #2e2e2e;
--indigo-t1: #2660df;
--gray-p1: #8c8c8c;
--gray-c2: #f0f0f0;
--gray-c1: #f3f3f3;
--blackA-2: #00000014;
--blackA-1: #0000000a;
--ease-in-slow: cubic-bezier(.375,.015,.545,.455);
--scroll-area-overflow-y-start: 0px;
--green-t1: #0e8656;
--tw-scale-z: 1;
--tw-mask-linear-from-position: 0;
--orange-t1: #fa4812;
--gray-t1: #767676;
--whiteA-4: #ffffff29;
--default-transition-duration: .15s;
--gray-s2: #f9f9f9;
--container-xs: 20rem;
--scroll-area-overflow-x-start: 0px;
--indigo-p1: #036ffc;
--ease-in-out: cubic-bezier(.4,0,.2,1);
--indigo-c2: #def1ff;
--whiteA-2: #ffffff14;
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-mask-linear-to-position: 100%;
--indigo-s1: #f9fcff;
--indigo-p2: #0586f0;
--indigo-c3: #d9eeff;
--tw-translate-z: 0;
--tw-scale-y: 1;
--ease-out-fast: cubic-bezier(.45,1.005,0,1.005);
--poppy-t1: #e43411;
--tw-mask-radial: linear-gradient(#fff,#fff);
--tw-translate-y: 0;
--whiteA-6: #ffffffa3;
--ease-out: cubic-bezier(0,0,.2,1);
--animate-spin: spin 1s linear infinite;
--gray-p2: #828282;
--blackA-3: #0000001f;
--tw-content: "";
--tw-mask-linear-position: 0deg;
--indigo-c1: #e6f5ff;
--tw-divide-y-reverse: 0;
--tw-translate-x: 0;
--scroll-area-overflow-y-end: 0px;
--breakpoint-max-layout-width: 89rem;
--indigo-s2: #f2fbff;
--blackA-4: #00000029;
--container-3xs: 16rem;
--tw-scale-x: 1;
--lime-t1: #61a224;
--blackA-5: #0000003d;
--blackA-6: #000000a3;
--whiteA-3: #ffffff1f;
--whiteA-1: #ffffff0a;
--gray-s1: #fcfcfc;
--pink-t1: #eb19b3;
--whiteA-5: #ffffff3d;
--tw-mask-linear: linear-gradient(#fff,#fff);
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Transitions & Animations

**Durations:** `0.1s`, `0.15s`

### Common Transitions

```css
transition: all;
transition: transform 0.1s;
transition: opacity 0.1s;
transition: opacity 0.15s;
transition: transform 0.15s, opacity 0.15s;
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  100% { transform: rotate(1turn); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (9 instances)

```css
.button {
  color: rgb(46, 46, 46);
  font-size: 18px;
  font-weight: 400;
  padding-top: 12px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (1 instances)

```css
.card {
  background-color: rgb(252, 252, 252);
  border-radius: 16px;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 0.5px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px, rgba(0, 0, 0, 0.04) 0px 4px 8px -2px, rgba(0, 0, 0, 0.04) 0px 12px 14px -4px, rgba(0, 0, 0, 0.04) 0px 24px 64px -8px, rgba(0, 0, 0, 0.04) 0px 40px 48px -32px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(46, 46, 46);
  border-color: rgb(46, 46, 46);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (64 instances)

```css
.link {
  color: rgb(46, 46, 46);
  font-size: 15px;
  font-weight: 400;
}
```

### Navigation (9 instances)

```css
.navigatio {
  color: rgb(46, 46, 46);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (4 instances)

```css
.foote {
  background-color: rgb(249, 249, 249);
  color: rgb(140, 140, 140);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 13px;
}
```

### Modals (1 instances)

```css
.modal {
  background-color: rgb(252, 252, 252);
  border-radius: 16px;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 0.5px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 3px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px, rgba(0, 0, 0, 0.04) 0px 4px 8px -2px, rgba(0, 0, 0, 0.04) 0px 12px 14px -4px, rgba(0, 0, 0, 0.04) 0px 24px 64px -8px, rgba(0, 0, 0, 0.04) 0px 40px 48px -32px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (1 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(46, 46, 46);
  padding-top: 8px;
}
```

### Accordions (43 instances)

```css
.accordion {
  color: rgb(46, 46, 46);
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(46, 46, 46);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(46, 46, 46);
  padding: 4px 8px 4px 8px;
  border-radius: 6px;
  border: 0px none rgb(46, 46, 46);
  font-size: 15px;
  font-weight: 400;
```

### Button — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(46, 46, 46);
  padding: 12px 0px 12px 0px;
  border-radius: 0px;
  border: 0px none rgb(46, 46, 46);
  font-size: 18px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(46, 46, 46);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(46, 46, 46);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**12 grid containers** and **146 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1480px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 10x |
| 8-column | 1x |
| 6-column | 1x |

### Grid Templates

```css
grid-template-columns: 106px 106px 106px 106px 106px 106px 106px 106px;
gap: 48px;
grid-template-columns: 106px 106px 106px 106px 106px 106px;
gap: 48px;
grid-template-columns: 260px 260px;
gap: 48px;
grid-template-columns: 260px 260px;
gap: 48px;
grid-template-columns: 260px 260px;
gap: 48px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 12x |
| row/nowrap | 134x |

**Gap values:** `12px`, `16px`, `48px`, `4px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 8 | No | 3337px |
| tablet (768px) | 16px | Yes | 8 | No | 2703px |
| desktop (1280px) | 16px | Yes | 8 | No | 2338px |
| wide (1920px) | 16px | Yes | 8 | No | 2231px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `34px` → `42px`
- Page height: `3337px` → `2703px`

**768px → 1280px** (tablet → desktop):
- Page height: `2703px` → `2338px`

## Interaction States

### Button States

**"Search(Ctrl+k)"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgb(243, 243, 243);
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgb(243, 243, 243);
outline: rgb(46, 46, 46) none 0px → rgb(46, 46, 46) solid 2px;
```

**"What is Base UI?"**
```css
/* Focus */
outline: rgb(46, 46, 46) none 3px → rgb(46, 46, 46) solid 2px;
```

**"Does Base UI work with any sty"**
```css
/* Focus */
outline: rgb(46, 46, 46) none 3px → rgb(46, 46, 46) solid 2px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 92/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 7 !important rules — prefer specificity over overrides
- 1477 duplicate CSS declarations

## SVG Icons

**11 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 2 |
| md | 2 |
| lg | 4 |
| xl | 2 |

**Icon colors:** `currentColor`, `white`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| die grotesk a | self-hosted | 400, 700 | normal |
| die grotesk b | self-hosted | 400, 700 | normal |
| Paper Mono | self-hosted | 400, 700 | normal |

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |

## Component Anatomy

### button — 8 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **search** (1)
- **what** (1)
- **does** (1)
- **which** (1)
- **how** (1)
- **can** (1)
- **is** (1)
- **do** (1)

### Button Copy Patterns

- "search
(ctrl+k)" (1×)
- "what is base ui?" (1×)
- "does base ui work with any styling library?" (1×)
- "which accessibility standards does base ui follow?" (1×)
- "how does base ui differ from radix ui?" (1×)
- "can i use base ui without react?" (1×)
- "is base ui free for commercial use?" (1×)
- "do you offer enterprise slas?" (1×)

### Sample Headings

> Unstyled UI components for building accessible user interfaces
> Made for the makers
> So you know who to blame
> The fine print
> What is Base UI?
> Unstyled UI components for building accessible user interfaces
> Made for the makers
> So you know who to blame
> The fine print
> What is Base UI?

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Unstyled UI components for building accessible web apps and design systems.

## Section Roles

Reading order (top→bottom): nav → nav → testimonial → content → testimonial → content → content → pricing → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | testimonial | Unstyled UI components for building accessible user interfaces | 0.8 |
| 3 | content | Unstyled UI components for building accessible user interfaces | 0.3 |
| 4 | testimonial | — | 0.8 |
| 5 | content | Made for the makers | 0.3 |
| 6 | content | So you know who to blame | 0.3 |
| 7 | pricing | The fine print | 0.4 |
| 8 | footer | — | 0.95 |
| 9 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 16px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 120 × 28 | `screenshots/button-default-0.png` |
| button--default | 1 | 568 × 49 | `screenshots/button-default-1.png` |
| button--default | 2 | 568 × 49 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `die grotesk a` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
