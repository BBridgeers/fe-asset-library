# Design Language: Flim | The search engine for creative people

> Extracted from `https://flim.ai/` on July 5, 2026
> 3432 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#fecc33` | rgb(254, 204, 51) | hsl(45, 99%, 60%) | 20 |
| Secondary | `#fe3600` | rgb(254, 54, 0) | hsl(13, 100%, 50%) | 3 |
| Accent | `#ff8400` | rgb(255, 132, 0) | hsl(31, 100%, 50%) | 3 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#141414` | hsl(0, 0%, 8%) | 5947 |
| `#ffffff` | hsl(0, 0%, 100%) | 774 |
| `#000000` | hsl(0, 0%, 0%) | 75 |
| `#212121` | hsl(0, 0%, 13%) | 46 |
| `#f5f5f5` | hsl(0, 0%, 96%) | 31 |
| `#e9e9e9` | hsl(0, 0%, 91%) | 16 |
| `#4e4b66` | hsl(247, 15%, 35%) | 4 |
| `#d9d9d9` | hsl(0, 0%, 85%) | 2 |

### Background Colors

Used on large-area elements: `#ffffff`, `#f5f5f5`, `#d9d9d9`, `#141414`, `#30a81d`, `#ff8400`

### Text Colors

Text color palette: `#000000`, `#141414`, `#212121`, `#fe3600`, `#ffffff`, `#00754e`, `#14142a`, `#4e4b66`, `#0000ee`, `#21935b`

### Gradients

```css
background-image: linear-gradient(0deg, rgba(20, 20, 20, 0.1) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(90deg, rgba(20, 20, 20, 0.1) 1px, rgba(0, 0, 0, 0) 1px);
```

```css
background-image: linear-gradient(rgba(20, 20, 20, 0.1), rgba(20, 20, 20, 0.1));
```

```css
background-image: linear-gradient(rgba(20, 20, 20, 0.1), rgba(20, 20, 20, 0.1)), linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#141414` | text, border, background | 5947 |
| `#ffffff` | background, text, border | 774 |
| `#000000` | text, border, background | 75 |
| `#212121` | text, border | 46 |
| `#21935b` | background, text, border | 41 |
| `#f5f5f5` | border, background | 31 |
| `#fecc33` | background, text, border | 20 |
| `#e9e9e9` | background | 16 |
| `#30a81d` | background, text, border | 14 |
| `#0000ee` | text, border | 8 |
| `#00754e` | text, border | 5 |
| `#4e4b66` | text, border | 4 |
| `#fe3600` | text, background, border | 3 |
| `#ff8400` | background | 3 |
| `#14142a` | text, border | 2 |
| `#d9d9d9` | background | 2 |

## Typography

### Font Families

- **Arial** — used for all (2436 elements)
- **Swizzy** — used for all (502 elements)
- **PP Neue Montreal Mono** — used for all (460 elements)
- **Times New Roman** — used for body (4 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 113.569px | 7.0981rem | 500 | 97.669px | -2.27137px | div, h2, span, svg |
| 43.6px | 2.725rem | 500 | 47.96px | -0.872px | div, span, svg, circle |
| 38px | 2.375rem | 700 | 44px | normal | h1 |
| 32px | 2rem | 700 | 36px | normal | h2 |
| 25.6px | 1.6rem | 500 | 25.6px | -0.512px | div, br, span |
| 19.6px | 1.225rem | 500 | 21.56px | -0.392px | div, p |
| 18px | 1.125rem | 700 | 24px | normal | p, span |
| 16px | 1rem | 400 | normal | normal | html, head, style, meta |
| 14px | 0.875rem | 400 | 24px | normal | div, p, button, input |
| 13px | 0.8125rem | 400 | 20px | normal | div |
| 12px | 0.75rem | 400 | 20px | normal | p, span, div, h2 |
| 9px | 0.5625rem | 400 | 9px | 0.54px | div |

### Heading Scale

```css
h2 { font-size: 113.569px; font-weight: 500; line-height: 97.669px; }
h1 { font-size: 38px; font-weight: 700; line-height: 44px; }
h2 { font-size: 32px; font-weight: 700; line-height: 36px; }
h2 { font-size: 12px; font-weight: 400; line-height: 20px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (2589x), `500` (836x), `700` (7x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-30 | 30px | 1.875rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-58 | 58px | 3.625rem |
| spacing-64 | 64px | 4rem |
| spacing-68 | 68px | 4.25rem |
| spacing-72 | 72px | 4.5rem |
| spacing-77 | 77px | 4.8125rem |
| spacing-90 | 90px | 5.625rem |
| spacing-98 | 98px | 6.125rem |
| spacing-112 | 112px | 7rem |
| spacing-120 | 120px | 7.5rem |
| spacing-160 | 160px | 10rem |
| spacing-170 | 170px | 10.625rem |
| spacing-180 | 180px | 11.25rem |
| spacing-210 | 210px | 13.125rem |
| spacing-220 | 220px | 13.75rem |
| spacing-246 | 246px | 15.375rem |
| spacing-320 | 320px | 20rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 4 |
| md | 6px | 4 |
| lg | 16px | 47 |
| xl | 23px | 2 |
| full | 32px | 1 |
| full | 50px | 29 |
| full | 64px | 5 |
| full | 100px | 27 |
| full | 160px | 12 |

## Box Shadows

**md** — blur: 10px
```css
box-shadow: rgba(172, 171, 171, 0.3) 0px -1px 10px 0px;
```

**xl** — blur: 68px
```css
box-shadow: rgba(0, 0, 0, 0.3) 0px 32px 68px 0px;
```

## CSS Custom Properties

### Colors

```css
--_theme---foreground: var(--primary--black);
--_theme---foreground-inverse: var(--primary--white);
--blue-accent-background: #eff6ff;
--blue-accent-foreground: #2563eb;
--_theme---nav-primary: var(--primary--white);
--_theme---nav-secondary: var(--primary--black);
--primary--white-transparent-10: #ffffff1a;
--primary--black-transparent-10: #1414141a;
--_theme---accent-section-background: var(--primary--black);
--_theme---accent-section-foreground: var(--primary--white);
--primary--white: white;
--_theme---tag-foreground: var(--primary--white);
--primary--black: #141414;
--_theme---pattern-foreground: var(--primary--black-transparent-10);
```

### Spacing

```css
--_typography---heading--jumbo--font-size: min(380px,max(164px,calc(164px + 216*( (min(100vw,100vh*(16/9)) - 320px)/1600 ))));
--_typography---heading--jumbo--letter-spacing: -.02em;
--_typography---heading--h1--font-size: min(160px,max(49px,calc(49px + 111*( (min(100vw,100vh*(16/9)) - 390px)/1530 ))));
--_typography---heading--h1--letter-spacing: -.02em;
--_typography---body--l--font-size: min(58px,max(22px,calc(22px + 36*( (min(100vw,100vh*(16/9)) - 320px)/1600 ))));
--_typography---body--l--letter-spacing: -.02em;
--_typography---body--m--font-size: min(32px,max(16px,calc(16px + 16*( (min(100vw,100vh*(16/9)) - 320px)/1600 ))));
--_typography---body--m--letter-spacing: -.02em;
--_typography---body--s--font-size: min(24px,max(13px,calc(13px + 11*( (min(100vw,100vh*(16/9)) - 320px)/1600 ))));
--_typography---body--s--letter-spacing: -.02em;
--_typography---ui--mono--s--font-size: .75rem;
--_typography---ui--mono--s--letter-spacing: .06em;
--_typography---ui--mono--xs--font-size: .5625rem;
--_typography---ui--mono--xs--letter-spacing: .06em;
--_typography---ui--sans--s--font-size: min(18px,max(13px,calc(13px + 5*( (min(100vw,100vh*(16/9)) - 320px)/1600 ))));
--_typography---ui--sans--s--letter-spacing: -.02em;
--_typography---ui--sans--xs--font-size: .875rem;
--_typography---ui--mono--m--font-size: min(16px,max(11px,calc(11px + 5*( (min(100vw,100vh*(16/9)) - 320px)/1600 ))));
--_typography---ui--mono--m--letter-spacing: .06em;
--_typography---heading--h2--font-size: min(120px,max(36px,calc(36px + 84*( (min(100vw,100vh*(16/9)) - 390px)/1530 ))));
--_typography---heading--h2--letter-spacing: -.02em;
--_typography---ui--sans--xs--letter-spacing: 0em;
```

### Typography

```css
--_typography---heading--jumbo--font-family: Swizzy,Arial,sans-serif;
--_typography---heading--jumbo--line-height: 86%;
--_typography---heading--jumbo--font-weight: 500;
--_typography---heading--h1--font-family: Swizzy,Arial,sans-serif;
--_typography---heading--h1--line-height: 86%;
--_typography---heading--h1--font-weight: 500;
--_typography---body--l--font-family: Swizzy,Arial,sans-serif;
--_typography---body--l--line-height: 110%;
--_typography---body--l--font-weight: 500;
--_typography---body--m--font-family: Swizzy,Arial,sans-serif;
--_typography---body--m--line-height: 100%;
--_typography---body--m--font-weight: 500;
--_typography---body--s--font-family: Swizzy,Arial,sans-serif;
--_typography---body--s--line-height: 110%;
--_typography---body--s--font-weight: 500;
--_typography---ui--mono--s--font-family: "PP Neue Montreal Mono",Arial,sans-serif;
--_typography---ui--mono--s--line-height: 100%;
--_typography---ui--sans--xs--font-weight: 500;
--_typography---ui--mono--xs--font-family: "PP Neue Montreal Mono",Arial,sans-serif;
--_typography---ui--mono--xs--line-height: 100%;
--_typography---ui--mono--xs--font-weight: 400;
--_typography---ui--sans--s--font-family: Swizzy,Arial,sans-serif;
--_typography---ui--sans--s--line-height: 110%;
--_typography---ui--sans--s--font-weight: 500;
--_typography---ui--sans--xs--font-family: Swizzy,Arial,sans-serif;
--_typography---ui--sans--xs--line-height: 100%;
--_typography---ui--mono--m--font-family: "PP Neue Montreal Mono",Arial,sans-serif;
--_typography---ui--mono--m--line-height: 100%;
--_typography---ui--mono--m--font-weight: 400;
--_typography---ui--mono--s--font-weight: 400;
--_typography---heading--h2--font-family: Swizzy,Arial,sans-serif;
--_typography---heading--h2--line-height: 86%;
--_typography---heading--h2--font-weight: 500;
```

### Other

```css
--_theme---background: var(--primary--white);
--_theme---neutral-2: var(--grey--75);
--_theme---neutral-3: var(--grey--75);
--_theme---brand-4: var(--samba--yellow);
--_theme---neutral-4: var(--grey--150);
--_theme---brand-1: var(--samba--green);
--_theme---dark: var(--primary--black);
--grey--150-transparent-10: #d9d9d91a;
--_theme---brand-2: var(--samba--light-green);
--_theme---brand-3: var(--samba--orange);
--_theme---pattern-background: var(--grey--50);
--_theme---neutral-1: var(--grey--50);
--giallo--blue: #0d70f7;
--_theme---tag-background: var(--noir--grey-500);
--noir--grey-500: #737373;
--noir--grey-300: ;
--_variables---number: 0;
--grey--50: whitesmoke;
--grey--75: #e9e9e9;
--grey--150: #d9d9d9;
--_theme---inline-lottie-background: var(--primary--white);
--samba--green: #21935b;
--samba--light-green: #30a81d;
--samba--orange: #ff8400;
--samba--yellow: #fecc33;
--noir--grey-100: #ebebeb;
--noir--grey-800: #2d2d2d;
--psychological--yellow: #feffb5;
--psychological--darker-blue: #060317;
--psychological--dark-blue: #200736;
--psychological--blue: #656bff;
--psychological--red: #a30805;
--psychological--blue-50: #f2f0f9;
--psychological--blue-300: #9d98b3;
--psychological--blue-700: #3d3663;
--giallo--dark-red: #540019;
--giallo--light-pink: #f7a1e7;
--giallo--pink: #ec24c8;
--giallo--red: #af0035;
--giallo--dark-blue: #00002f;
--giallo--red-50: #ffebf1;
--giallo--red-300: #d9a6b5;
--giallo--red-400: #ca8297;
--giallo--red-700: #73263d;
--sci-fi--light-teal: #a0f9ec;
--sci-fi--teal: #0ec0b1;
--sci-fi--red: #b21c1e;
--sci-fi--brown: #461e1b;
--sci-fi--gold: #e7ab3c;
--sci-fi--teal-50: #e2fdf9;
--sci-fi--teal-100: #cafcf4;
--sci-fi--teal-300: #85e0d3;
--vh: 8px;
```

### Dependencies

```css
--_theme---background: --primary--white;
--_theme---foreground: --primary--black;
--_theme---neutral-2: --grey--75;
--_theme---foreground-inverse: --primary--white;
--_theme---neutral-3: --grey--75;
--_theme---brand-4: --samba--yellow;
--_theme---nav-primary: --primary--white;
--_theme---nav-secondary: --primary--black;
--_theme---neutral-4: --grey--150;
--_theme---brand-1: --samba--green;
--_theme---dark: --primary--black;
--_theme---accent-section-background: --primary--black;
--_theme---accent-section-foreground: --primary--white;
--_theme---brand-2: --samba--light-green;
--_theme---brand-3: --samba--orange;
--_theme---pattern-background: --grey--50;
--_theme---neutral-1: --grey--50;
--_theme---tag-background: --noir--grey-500;
--_theme---tag-foreground: --primary--white;
--_theme---pattern-foreground: --primary--black-transparent-10;
--_theme---inline-lottie-background: --primary--white;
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
| xs | 352px | max-width |
| sm | 425px | max-width |
| sm | 440px | max-width |
| sm | 479px | max-width |
| sm | 576px | max-width |
| md | 767px | max-width |
| md | 768px | max-width |
| 845px | 845px | max-width |
| lg | 991px | max-width |
| lg | 992px | min-width |
| 1440px | 1440px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.2s`, `0.3s`, `0.5s`, `1s`, `0.4s`, `0.33s`

### Common Transitions

```css
transition: all;
transition: opacity 0.2s ease-in-out;
transition: transform 0.2s ease-in-out;
transition: color 0.3s linear, background-color 0.3s linear;
transition: color 0.3s linear;
transition: transform 0.2s ease-in-out, opacity 0.2s ease-in-out;
transition: filter 0.5s linear;
transition: transform 1s ease-out;
transition: transform 0.5s ease-out;
transition: background-color 0.4s ease-out;
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**flicker**
```css
@keyframes flicker {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**shake**
```css
@keyframes shake {
  0% { transform: translateX(0px); }
  25% { transform: translateX(calc(-1 * var(--shake-amount,5%))); }
  75% { transform: translateX(var(--shake-amount,5%)); }
  100% { transform: translateX(0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (40 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
  padding-top: 12px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (2 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 6px;
  box-shadow: rgba(172, 171, 171, 0.3) 0px -1px 10px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (4 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(20, 20, 20);
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (24 instances)

```css
.link {
  color: rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (42 instances)

```css
.navigatio {
  background-color: rgba(217, 217, 217, 0.1);
  color: rgb(20, 20, 20);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (14 instances)

```css
.foote {
  background-color: rgb(20, 20, 20);
  color: rgb(20, 20, 20);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (3 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 6px;
  box-shadow: rgba(0, 0, 0, 0.3) 0px 32px 68px 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 100%;
}
```

### Dropdowns (4 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(20, 20, 20);
  padding-top: 0px;
}
```

### Switches (66 instances)

```css
.switche {
  background-color: rgb(33, 147, 91);
  border-radius: 0px;
  border-color: rgb(20, 20, 20);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(255, 255, 255, 0);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

### Button — 3 instances, 3 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(254, 54, 0);
  padding: 6px 0px 6px 0px;
  border-radius: 2px;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 8px 8px 8px 8px;
  border-radius: 2px;
  border: 1px solid rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

**Variant 3** (1 instance)

```css
  background: rgb(254, 54, 0);
  color: rgb(255, 255, 255);
  padding: 8px 8px 8px 8px;
  border-radius: 2px;
  border: 1px solid rgb(254, 54, 0);
  font-size: 14px;
  font-weight: 500;
```

### Button — 10 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 12px 0px 12px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 12px 0px 12px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

### Button — 6 instances, 3 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 6px 6px 6px 6px;
  border-radius: 4px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(20, 20, 20);
  padding: 6px 6px 6px 6px;
  border-radius: 4px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

**Variant 3** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 238);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 238);
  font-size: 16px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 5px 5px 5px 5px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(20, 20, 20);
  color: rgb(255, 255, 255);
  padding: 8px 20px 8px 8px;
  border-radius: 8px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

### Button — 9 instances, 4 variants

**Variant 1** (1 instance)

```css
  background: rgb(254, 204, 51);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 4px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (4 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 64px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

**Variant 3** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 8px 20px 8px 20px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

**Variant 4** (1 instance)

```css
  background: rgb(20, 20, 20);
  color: rgb(255, 255, 255);
  padding: 8px 24px 8px 24px;
  border-radius: 8px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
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
  font-size: 16px;
  font-weight: 400;
```

### Input — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 14px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(20, 20, 20);
  padding: 22.7137px 0px 22.7137px 0px;
  border-radius: 22.7137px;
  border: 0px none rgb(20, 20, 20);
  font-size: 113.569px;
  font-weight: 500;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 20, 20);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 20, 20);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**18 grid containers** and **98 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1920px | 24px |
| 1280px | 0px |
| 40% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 9x |
| 3-column | 5x |
| 5-column | 2x |
| 1-column | 2x |

### Grid Templates

```css
grid-template-columns: 80.6562px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px;
gap: 0px 24px;
grid-template-columns: 80.6562px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px;
gap: 24px;
grid-template-columns: 80.6562px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px;
gap: 24px;
grid-template-columns: 80.6562px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px;
gap: 24px;
grid-template-columns: 80.6562px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px 80.6719px 80.6719px 80.6562px;
gap: 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/wrap | 2x |
| column/nowrap | 20x |
| row/nowrap | 76x |

**Gap values:** `0px 24px`, `10px`, `11px`, `12px`, `16px`, `24px`, `32px`, `4px`, `52px`, `64px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 5 | Yes | 10435px |
| tablet (768px) | 16px | Yes | 5 | Yes | 15808px |
| desktop (1280px) | 16px | Yes | 12 | Yes | 10642px |
| wide (1920px) | 16px | Yes | 12 | Yes | 13334px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `10435px` → `15808px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `5` → `12`
- Page height: `15808px` → `10642px`

**1280px → 1920px** (desktop → wide):
- Page height: `10642px` → `13334px`

## Interaction States

### Button States

**""**
```css
/* Hover */
background-color: rgba(255, 255, 255, 0) → rgba(0, 0, 0, 0);
```
```css
/* Focus */
background-color: rgba(255, 255, 255, 0) → rgba(0, 0, 0, 0);
outline: rgb(20, 20, 20) none 3px → rgb(24, 99, 220) solid 2px;
```

**"Do Not Sell or Share My Person"**
```css
/* Hover */
opacity: 1 → 0.8;
```
```css
/* Focus */
opacity: 1 → 0.8;
outline: rgb(254, 54, 0) none 3px → rgb(24, 99, 220) solid 2px;
```

### Link Hover

```css
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 255) none 0px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 50%** — 1 passing, 1 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#ffffff` | `#fe3600` | 3.66:1 | FAIL | button (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |

## Design System Score

**Overall: 76/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 50/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 1 WCAG contrast failures
- 45 !important rules — prefer specificity over overrides
- 59% of CSS is unused — consider purging
- 1714 duplicate CSS declarations

## Gradients

**4 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 0deg | 2 | brand |
| linear | 90deg | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |

```css
background: linear-gradient(0deg, rgba(20, 20, 20, 0.1) 1px, rgba(0, 0, 0, 0) 1px);
background: linear-gradient(90deg, rgba(20, 20, 20, 0.1) 1px, rgba(0, 0, 0, 0) 1px);
background: linear-gradient(rgba(20, 20, 20, 0.1), rgba(20, 20, 20, 0.1));
background: linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1));
```

## Z-Index Map

**12 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999999,999999999 | div.c.k.y.-.c.o.n.s.e.n.t.-.c.o.n.t.a.i.n.e.r. .c.k.y.-.b.o.x.-.b.o.t.t.o.m.-.l.e.f.t, div.c.k.y.-.h.i.d.e. .c.k.y.-.o.v.e.r.l.a.y, div.c.k.y.-.m.o.d.a.l |
| sticky | 10,40 | div.n.a.v.b.a.r, div.n.a.v.b.a.r. .n.a.v.b.a.r.-.d.i.f.f.e.r.e.n.c.e, div.n.a.v.b.a.r. .n.a.v.b.a.r.-.n.o.r.m.a.l |
| base | -100,5 | video, video, div.m.a.d.e.-.f.o.r.-.t.e.x.t |

**Issues:**
- [object Object]

## SVG Icons

**10 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| md | 1 |
| xl | 7 |

**Icon colors:** `currentColor`, `rgb(0,0,0)`, `rgb(232,231,232)`, `rgb(255,255,255)`, `rgb(0, 0, 0)`, `rgb(35,35,35)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| webflow-icons | self-hosted | 400 | normal |
| Swizzy | self-hosted | 500 | normal |
| PP Neue Montreal Mono | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 89 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 4 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 2 | objectFit: fill, borderRadius: 0px 0px 16px 16px, shape: square |

**Aspect ratios:** 1:1 (12x), 4:3 (7x), 3.34:1 (6x), 16:9 (6x), 3:2 (5x), 2.75:1 (4x), 3.37:1 (2x), 4.37:1 (2x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |

### Easing Families

- **ease-in-out** (54 uses) — `ease`
- **linear** (5 uses) — `linear`

## Component Anatomy

### button — 48 instances

**Slots:** label, icon
**Variants:** secondary
**Sizes:** small

| variant | count | sample label |
|---|---|---|
| default | 39 | Do Not Sell or Share My Personal Informa |
| secondary | 9 | SEARCH ⌘/ |

### input — 3 instances


## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **search** (10)
- **sign** (4)
- **subscribe** (4)
- **log** (3)
- **learn** (3)
- **create** (3)
- **samba** (2)
- **noir** (2)

### Button Copy Patterns

- "search ⌘/" (10×)
- "subscribe" (4×)
- "learn about pricing" (3×)
- "create a magic board" (3×)
- "samba" (2×)
- "noir" (2×)
- "psychological" (2×)
- "giallo" (2×)
- "sci-fi" (2×)
- "log-in" (2×)

### Sample Headings

> Flim
> TRUSTED BY THE BRANDS SHAPING CULTURE
> Find your influences
> Search 

Beautifully.

 Create
Purposefully.
> Tools to Unlock Creativity.
> Generate

 & Edit
> Shape Ideas Together
> Save 

Collaborate

 & Share

## Page Intent

**Type:** `landing` (confidence 0.59)
**Description:** Movie & Video Database — Flim is the leading image research website, delivering handpicked HD stills and Video Cuts. AI search engine helps you to quickly find the ideal visual for your creative needs

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): nav → hero → content → pricing → content → hero → content → hero → footer → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | hero | Flim | 0.85 |
| 4 | content | TRUSTED BY THE BRANDS SHAPING CULTURE | 0.3 |
| 5 | pricing | Find your influences | 0.4 |
| 6 | content | Tools to Unlock Creativity. | 0.3 |
| 7 | hero | Generate

 & Edit | 0.85 |
| 8 | content | Shape Ideas Together | 0.3 |
| 9 | hero | Save 

Collaborate

 & Share | 0.85 |
| 10 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.449 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 160px |
| backdrop-filter in use | no |
| Gradients | 4 |

## Imagery Style

**Label:** `photography` (confidence 0.037)
**Counts:** total 95, svg 6, icon 16, screenshot-like 0, photo-like 7
**Dominant aspect:** ultra-wide
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| pricing | https://flim.ai/old-pricing | ok |

## Component Screenshots

11 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 24 × 24 | `screenshots/button-default-0.png` |
| button--default | 1 | 390 × 36 | `screenshots/button-default-1.png` |
| button--default | 2 | 135 × 24 | `screenshots/button-default-2.png` |
| button--default--small | 0 | 58 × 24 | `screenshots/button-default-small-0.png` |
| button--default--small | 1 | 66 × 24 | `screenshots/button-default-small-1.png` |
| input--default | 0 | 258 × 56 | `screenshots/input-default-0.png` |
| input--default | 1 | 482 × 56 | `screenshots/input-default-1.png` |
| input--default | 2 | 253 × 40 | `screenshots/input-default-2.png` |
| button--secondary | 0 | 126 × 56 | `screenshots/button-secondary-0.png` |
| button--secondary | 1 | 86 × 14 | `screenshots/button-secondary-1.png` |
| button--secondary | 2 | 126 × 56 | `screenshots/button-secondary-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Arial` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
