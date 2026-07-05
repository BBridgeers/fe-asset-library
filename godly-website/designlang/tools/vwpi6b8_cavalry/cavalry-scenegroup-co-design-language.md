# Design Language: Free 2D animation & motion graphics software for Mac and Windows | Cavalry

> Extracted from `https://cavalry.scenegroup.co` on July 4, 2026
> 794 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#6437ff` | rgb(100, 55, 255) | hsl(253, 100%, 61%) | 145 |
| Secondary | `#ffff00` | rgb(255, 255, 0) | hsl(60, 100%, 50%) | 3 |
| Accent | `#3860be` | rgb(56, 96, 190) | hsl(222, 54%, 48%) | 12 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 1054 |
| `#000000` | hsl(0, 0%, 0%) | 325 |
| `#696969` | hsl(0, 0%, 41%) | 59 |
| `#555555` | hsl(0, 0%, 33%) | 27 |
| `#aaaaaa` | hsl(0, 0%, 67%) | 2 |
| `#c8c8c8` | hsl(0, 0%, 78%) | 2 |
| `#d8d8d8` | hsl(0, 0%, 85%) | 2 |
| `#111111` | hsl(0, 0%, 7%) | 1 |
| `#808080` | hsl(0, 0%, 50%) | 1 |
| `#2d2d2d` | hsl(0, 0%, 18%) | 1 |
| `#bbbbbb` | hsl(0, 0%, 73%) | 1 |
| `#f4f4f4` | hsl(0, 0%, 96%) | 1 |

### Background Colors

Used on large-area elements: `#6437ff`, `#ffffff`, `#111111`, `#000000`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#6437ff`, `#808080`, `#3860be`, `#555555`, `#696969`, `#656565`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 1054 |
| `#000000` | text, border, background | 325 |
| `#6437ff` | background, text, border | 145 |
| `#696969` | text, border | 59 |
| `#555555` | text, border | 27 |
| `#3860be` | text, border, background | 12 |
| `#27455c` | background | 4 |
| `#ffff00` | background | 3 |
| `#aaaaaa` | background | 2 |
| `#c8c8c8` | background, border | 2 |
| `#d8d8d8` | border | 2 |
| `#111111` | background | 1 |
| `#808080` | text | 1 |
| `#2d2d2d` | background | 1 |
| `#32ae88` | border | 1 |
| `#a7f175` | background | 1 |
| `#bbbbbb` | border | 1 |
| `#f4f4f4` | background | 1 |
| `#6aaae4` | background | 1 |

## Typography

### Font Families

- **Canva Sans-65f8d9fc23ecf321** — used for all (623 elements)
- **Canva Sans** — used for all (141 elements)
- **Arial** — used for all (30 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 64px | 4rem | 400 | 70.4px | normal | h1 |
| 32px | 2rem | 400 | 40px | normal | div, h2, h3 |
| 24px | 1.5rem | 400 | 26.4px | normal | span, p, div |
| 21px | 1.3125rem | 400 | 31.5px | normal | div, p |
| 19.2px | 1.2rem | 600 | 24.96px | normal | h2 |
| 18px | 1.125rem | 600 | 24px | normal | nav, div, link-query-forward, a |
| 16px | 1rem | 400 | 24px | normal | div, p, a, img |
| 14.4px | 0.9rem | 400 | 38px | 0.144px | button, svg, title, g |
| 14px | 0.875rem | 400 | 22px | normal | body, svg, symbol, g |
| 13.6px | 0.85rem | 400 | normal | normal | span |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, path, use |
| 13.008px | 0.813rem | 400 | 19.512px | normal | div, a, button |
| 12.992px | 0.812rem | 400 | 19.488px | normal | div, br, a, p |
| 12.8px | 0.8rem | 400 | normal | normal | input |
| 12px | 0.75rem | 400 | normal | normal | span, button, a, img |

### Heading Scale

```css
h1 { font-size: 64px; font-weight: 400; line-height: 70.4px; }
h2 { font-size: 32px; font-weight: 400; line-height: 40px; }
h2 { font-size: 19.2px; font-weight: 600; line-height: 24.96px; }
h2 { font-size: 16px; font-weight: 400; line-height: 24px; }
h4 { font-size: 14px; font-weight: 400; line-height: 22px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 22px; }
```

### Font Weights in Use

`400` (667x), `600` (98x), `700` (25x), `500` (4x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-20 | 20px | 1.25rem |
| spacing-23 | 23px | 1.4375rem |
| spacing-30 | 30px | 1.875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-62 | 62px | 3.875rem |
| spacing-80 | 80px | 5rem |
| spacing-100 | 100px | 6.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 4 |
| lg | 14px | 9 |
| xl | 20px | 1 |
| xl | 24px | 2 |
| full | 29px | 3 |
| full | 39px | 1 |
| full | 44px | 1 |
| full | 48px | 3 |
| full | 100px | 2 |

## Box Shadows

**md** — blur: 5px
```css
box-shadow: rgb(199, 197, 199) -3px -3px 5px -2px;
```

**md** — blur: 10px
```css
box-shadow: rgb(153, 153, 153) 0px 2px 10px -3px;
```

**md** — blur: 12px
```css
box-shadow: rgb(199, 197, 199) 0px 0px 12px 2px;
```

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 8px 0px;
```

**lg** — blur: 18px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 18px 0px;
```

**xl** — blur: 102px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px -3px 102px 28px;
```

## CSS Custom Properties

### Colors

```css
--color-grey: #c8c8c8;
--color-dark-grey: #2d2d2d;
--color-white: #fff;
--color-black: #000;
--color-black-20a: rgba(0,0,0,.2);
--color-black-60a: rgba(0,0,0,.6);
--color-green: #4ffd7a;
--color-yellow: #ff0;
--color-pink: #ff24e0;
--color-purple: #6437ff;
```

### Spacing

```css
--spacing-xs: 8px;
--spacing-sm: 16px;
--spacing-md: 24px;
--spacing-lg: 40px;
--font-size-display-lg: 3.6rem;
--font-size-title-lg: 2.4rem;
--font-size-title-md: 2.1rem;
--font-size-title-sm: 1.6rem;
--font-size-xl: 1.8rem;
--font-size-lg: 1.6rem;
--font-size-md: 1.4rem;
--font-size-sm: 1.2rem;
--font-size-xs: 1.1rem;
```

### Typography

```css
--font-canva-sans: "Canva Sans-65f8d9fc23ecf321","Canva Sans-65f8d9fc23ecf321 fallback: Arial",system-ui,-apple-system,sans-serif;
--font-weight-display: 400;
--line-height-display: 110%;
--line-height-title-lg: 125%;
--line-height-title-md: 125%;
--line-height-title-sm: 2.4rem;
--font-weight: 400;
--font-weight-bold: 600;
--font-weight-title: 600;
--font-weight-xs: 600;
--font-weight-xs-bold: 700;
--line-height-xl: 150%;
--line-height-lg: 2.4rem;
--line-height-md: 2.2rem;
--line-height-sm: 2rem;
--line-height-xs: 1.6rem;
```

### Other

```css
--max-section-width: 1280px;
--top-navigation-height: 100px;
--z-index-default: 1;
--z-index-header: 2;
--z-index-base: 0;
--z-index-behind-content: -1;
--z-index-background: -2;
--motion-duration: .68s;
--motion-easing: cubic-bezier(.22,1,.36,1);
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
| 400px | 400px | min-width |
| sm | 425px | min-width |
| sm | 426px | min-width |
| sm | 500px | max-width |
| sm | 530px | max-width |
| 550px | 550px | max-width |
| sm | 600px | max-width |
| md | 768px | min-width |
| md | 769px | min-width |
| 890px | 890px | min-width |
| 896px | 896px | max-width |
| 897px | 897px | min-width |
| 899px | 899px | max-width |
| 900px | 900px | min-width |
| lg | 1023px | max-width |
| lg | 1024px | min-width |
| xl | 1280px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.2s`, `0.3s`, `0.68s`, `0.09s`, `0.18s`, `0.25s`, `0.1s`, `0.6s`

### Common Transitions

```css
transition: all;
transition: background-color 0.2s;
transition: opacity 0.2s;
transition: opacity 0.3s ease-in;
transition: opacity 0.68s cubic-bezier(0.22, 1, 0.36, 1), transform 0.68s cubic-bezier(0.22, 1, 0.36, 1);
transition: opacity 0.68s cubic-bezier(0.22, 1, 0.36, 1) 0.09s, transform 0.68s cubic-bezier(0.22, 1, 0.36, 1) 0.09s;
transition: opacity 0.68s cubic-bezier(0.22, 1, 0.36, 1) 0.18s, transform 0.68s cubic-bezier(0.22, 1, 0.36, 1) 0.18s;
transition: opacity 0.68s cubic-bezier(0.22, 1, 0.36, 1), transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), overlay 0.68s cubic-bezier(0.22, 1, 0.36, 1) allow-discrete, display 0.68s cubic-bezier(0.22, 1, 0.36, 1) allow-discrete;
transition: opacity 0.2s, background-color 0.2s;
transition: transform 0.3s;
```

### Keyframe Animations

**heroMediaFollowPath**
```css
@keyframes heroMediaFollowPath {
  0% { offset-distance: 0px; }
  10% { offset-distance: 0px; }
  22% { offset-distance: 13%; }
  34% { offset-distance: 25%; }
  46% { offset-distance: 39%; }
  58% { offset-distance: 60%; }
  70% { offset-distance: 85%; }
  80% { offset-distance: 100%; }
  100% { offset-distance: 100%; }
}
```

**heroMediaFadeInOut**
```css
@keyframes heroMediaFadeInOut {
  0% { opacity: 0; }
  15% { opacity: 0; }
  17% { opacity: 1; }
  78% { opacity: 1; }
  80% { opacity: 0; }
  100% { opacity: 0; }
}
```

**heroMediaScaleUp**
```css
@keyframes heroMediaScaleUp {
  0% { transform: scale(0); }
  10% { transform: scale(0); }
  15% { border-radius: 48px; transform: scale(0.5); }
  30% { border-radius: 48px; transform: scale(0.5); }
  45% { border-radius: 36px; transform: scale(0.75); }
  60% { border-radius: 36px; transform: scale(0.75); }
  75% { border-radius: 36px; transform: scale(0.75); }
  80% { border-radius: 48px; transform: scale(0.5); }
  100% { border-radius: 48px; transform: scale(0.5); }
}
```

**onetrust-fade-in**
```css
@keyframes onetrust-fade-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**slide-down-custom**
```css
@keyframes slide-down-custom {
  0% {  }
  100% { bottom: 0px; }
}
```

**slide-down-custom**
```css
@keyframes slide-down-custom {
  0% {  }
  100% { bottom: 0px; }
}
```

**otFloatingBtnIntro**
```css
@keyframes otFloatingBtnIntro {
  0% { opacity: 0; left: -75px; }
  100% { opacity: 1; left: 1%; }
}
```

**otFloatingBtnImageIntro**
```css
@keyframes otFloatingBtnImageIntro {
  0% { opacity: 0; transform: scale(0) rotate(-270deg); }
  100% { opacity: 1; transform: scale(0.95) rotate(0deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (41 instances)

```css
.button {
  background-color: rgb(100, 55, 255);
  color: rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
  padding-top: 10px;
  padding-right: 20px;
  border-radius: 22px;
}
```

### Cards (74 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 4px 8px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (6 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 13.3333px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (45 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
}
```

### Navigation (19 instances)

```css
.navigatio {
  background-color: rgb(100, 55, 255);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0.2) 0px -3px 102px 28px;
}
```

### Footer (63 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Modals (3 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 100%;
}
```

### Dropdowns (11 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Accordions (10 instances)

```css
.accordion {
  color: rgb(0, 0, 0);
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(0, 0, 0);
}
```

### Switches (3 instances)

```css
.switche {
  background-color: rgb(167, 241, 117);
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 7 instances, 3 variants

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 0);
  color: rgb(0, 0, 0);
  padding: 10px 20px 10px 20px;
  border-radius: 22px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 18px;
  font-weight: 600;
```

**Variant 2** (4 instances)

```css
  background: rgb(100, 55, 255);
  color: rgb(255, 255, 255);
  padding: 10px 20px 10px 20px;
  border-radius: 22px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
```

**Variant 3** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 10px 20px 10px 20px;
  border-radius: 22px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
```

### Button — 7 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 600;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
```

### Card — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Button — 6 instances, 4 variants

**Variant 1** (2 instances)

```css
  background: rgb(100, 55, 255);
  color: rgb(255, 255, 255);
  padding: 8px 16px 8px 16px;
  border-radius: 22px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 600;
```

**Variant 2** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

**Variant 3** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(100, 55, 255);
  padding: 12px 10px 12px 10px;
  border-radius: 22px;
  border: 1px solid rgb(100, 55, 255);
  font-size: 13.008px;
  font-weight: 600;
```

**Variant 4** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(85, 85, 85);
  padding: 0px 0px 0px 0px;
  border-radius: 22px;
  border: 0px none rgb(85, 85, 85);
  font-size: 14.4px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 24px 24px 24px 24px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 11 instances, 2 variants

**Variant 1** (10 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(100, 55, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(100, 55, 255);
  font-size: 32px;
  font-weight: 600;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 32px;
  font-weight: 600;
```

### Card — 11 instances, 2 variants

**Variant 1** (10 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 21px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 21px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 14px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 24px 24px 24px 24px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 24px 24px 24px 24px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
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
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(100, 55, 255);
  color: rgb(255, 255, 255);
  padding: 24px 24px 24px 24px;
  border-radius: 16px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 24px 24px 24px 24px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 14px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(100, 55, 255);
  padding: 10px 20px 10px 20px;
  border-radius: 22px;
  border: 1px solid rgb(100, 55, 255);
  font-size: 18px;
  font-weight: 600;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(100, 55, 255);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px none rgb(255, 255, 255);
  font-size: 13.3333px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 24px 24px 24px 24px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 10px 20px 10px 20px;
  border-radius: 22px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
```

### Other — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 600;
```

## Layout System

**5 grid containers** and **141 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1280px | 40px |
| 40% | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 48-column | 2x |
| 10-column | 1x |
| 3-column | 1x |
| 6-column | 1x |

### Grid Templates

```css
grid-template-columns: 383.984px 383.984px 383.984px 383.984px 383.984px 383.984px;
gap: 24px;
grid-template-columns: 384px 384px 384px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px;
gap: 24px;
grid-template-columns: 588px 588px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px 0px;
gap: 24px;
grid-template-columns: 330px 330px 330px;
gap: 40px;
grid-template-columns: 120px 120px 120px 120px 120px 120px 120px 120px 120px 120px;
gap: 40px 0px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 36x |
| row/nowrap | 104x |
| row/wrap | 1x |

**Gap values:** `10px`, `16px`, `24px`, `34px`, `40px`, `40px 0px`, `5px`, `6px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 14px | Yes | 6 | Yes | 6494px |
| tablet (768px) | 14px | Yes | 6 | Yes | 6010px |
| desktop (1280px) | 14px | Yes | 48 | No | 5096px |
| wide (1920px) | 14px | Yes | 48 | No | 5096px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `48px`
- Page height: `6494px` → `6010px`

**768px → 1280px** (tablet → desktop):
- H1 size: `48px` → `64px`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `6` → `48`
- Page height: `6010px` → `5096px`

## Interaction States

### Button States

**"Reduce motion"**
```css
/* Hover */
background-color: rgb(100, 55, 255) → oklab(0.55339 0.0637168 -0.249879);
```
```css
/* Focus */
background-color: rgb(100, 55, 255) → oklab(0.568467 0.0673223 -0.240331);
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 0) solid 2px;
```

**""**
```css
/* Focus */
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 0) solid 2px;
```

**""**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(255, 255, 0) solid 2px;
```

### Link Hover

```css
opacity: 1 → 0.858912;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 24 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#6437ff` | 5.95:1 | AAA |
| `#6437ff` | `#ffffff` | 5.95:1 | AAA |
| `#000000` | `#ffff00` | 19.56:1 | AAA |
| `#ffffff` | `#000000` | 21:1 | AAA |

## Design System Score

**Overall: 88/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 328 duplicate CSS declarations

## Z-Index Map

**8 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 2147483645,2147483647 | div.o.t.F.l.a.t. .b.o.t.t.o.m. .v.e.r.t.i.c.a.l.-.a.l.i.g.n.-.c.o.n.t.e.n.t, div.o.n.e.t.r.u.s.t.-.p.c.-.d.a.r.k.-.f.i.l.t.e.r. .o.t.-.h.i.d.e. .o.t.-.f.a.d.e.-.i.n, div |
| base | -1,3 | div.h.e.r.o.-.m.e.d.i.a, div.h.e.r.o.-.m.e.d.i.a.-.p.a.t.h, div.h.e.r.o.-.m.e.d.i.a.-.p.a.t.h |

**Issues:**
- [object Object]

## SVG Icons

**24 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 2 |
| md | 12 |
| lg | 1 |
| xl | 8 |

**Icon colors:** `rgb(0, 0, 0)`, `rgb(255, 255, 255)`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Canva Sans-65f8d9fc23ecf321 | self-hosted | 400, 600, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 15 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 6 | objectFit: fill, borderRadius: 14px, shape: rounded |

**Aspect ratios:** 16:9 (7x), 4.73:1 (2x), 2.58:1 (1x), 3.31:1 (1x), 4.16:1 (1x), 3:2 (1x), 2.97:1 (1x), 4.97:1 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `90ms` | 90 |
| `sm` | `180ms` | 180 |
| `md` | `300ms` | 300 |
| `lg` | `600ms` | 600 |

### Easing Families

- **ease-in-out** (11 uses) — `ease`
- **ease-out** (10 uses) — `cubic-bezier(0.22, 1, 0.36, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `heroMediaFollowPath` | custom | offset-distance | 8 |
| `heroMediaFadeInOut` | fade | opacity | 8 |
| `heroMediaScaleUp` | scale | transform, border-radius | 8 |
| `onetrust-fade-in` | fade | opacity | 2 |
| `otFloatingBtnIntro` | fade | opacity, left | 1 |

## Component Anatomy

### card — 62 instances


### button — 36 instances

**Slots:** label, icon
**Sizes:** small

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **watch** (10)
- **get** (5)
- **download** (2)
- **contact** (2)
- **view** (2)
- **reduce** (1)
- **english** (1)
- **manage** (1)

### Button Copy Patterns

- "watch series" (10×)
- "contact sales" (2×)
- "view documentation" (2×)
- "get cavalry" (1×)
- "download for free" (1×)
- "get for enterprise" (1×)
- "reduce motion" (1×)
- "get for macos
get for windows" (1×)
- "get for macos" (1×)
- "get for windows" (1×)

### Sample Headings

> Motion design reinvented
> Move faster. Scale further.
> Change it once, watch it ripple
> Design in real-time
> Your data, in motion
> Motion design reinvented
> Move faster. Scale further.
> Change it once, watch it ripple
> Design in real-time
> Your data, in motion

## Page Intent

**Type:** `landing` (confidence 0.57)
**Description:** Download Cavalry free on Mac or Windows. Real-time 2D animation, motion design, and data-driven workflows - built for animators and motion designers.

Alternates: docs (0.45), legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): faq → hero → testimonials → logo-wall → feature-grid → cta → feature-grid → nav → faq → nav → content → content → content → content → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | faq | Motion design reinvented | 0.85 |
| 2 | hero | Motion design reinvented | 0.85 |
| 3 | testimonials | Move faster. Scale further. | 0.4 |
| 4 | logo-wall | Trusted by some of the world’s biggest brands | 0.85 |
| 5 | feature-grid | Professional 2D animation software, built for depth | 0.8 |
| 6 | cta | Download Cavalry today | 0.75 |
| 7 | feature-grid | Learn motion design with Cavalry | 0.8 |
| 8 | nav | Learn motion design with Cavalry | 0.4 |
| 9 | faq | Frequently asked questions | 0.85 |
| 10 | footer | — | 0.95 |
| 11 | nav | — | 0.9 |
| 12 | content | — | 0.3 |
| 13 | content | Learn More | 0.3 |
| 14 | content | — | 0.3 |
| 15 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.254 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 100px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `mixed` (confidence 0.048)
**Counts:** total 21, svg 1, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** ultra-wide
**Radius profile on images:** square

## Component Screenshots

7 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 169 × 46 | `screenshots/button-default-0.png` |
| button--default | 1 | 226 × 46 | `screenshots/button-default-1.png` |
| button--default | 2 | 224 × 46 | `screenshots/button-default-2.png` |
| card--default | 0 | 350 × 377 | `screenshots/card-default-0.png` |
| card--default | 1 | 350 × 377 | `screenshots/card-default-1.png` |
| card--default | 2 | 350 × 377 | `screenshots/card-default-2.png` |
| button--default--small | 0 | 135 × 40 | `screenshots/button-default-small-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Canva Sans-65f8d9fc23ecf321` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
