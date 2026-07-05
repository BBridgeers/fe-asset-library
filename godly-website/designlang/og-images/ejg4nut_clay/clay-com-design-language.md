# Design Language: Clay | Build systems to grow revenue

> Extracted from `https://www.clay.com/` on July 5, 2026
> 4182 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f4f3f0` | rgb(244, 243, 240) | hsl(45, 15%, 95%) | 276 |
| Secondary | `#808000` | rgb(128, 128, 0) | hsl(60, 100%, 25%) | 4 |
| Accent | `#f0f8ff` | rgb(240, 248, 255) | hsl(208, 100%, 97%) | 10 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 6443 |
| `#ffffff` | hsl(0, 0%, 100%) | 748 |
| `#7b7974` | hsl(43, 3%, 47%) | 413 |
| `#1b1a18` | hsl(40, 6%, 10%) | 186 |
| `#55534e` | hsl(43, 4%, 32%) | 122 |
| `#d1cdc7` | hsl(36, 10%, 80%) | 46 |
| `#fff0fa` | hsl(320, 100%, 97%) | 8 |
| `#374151` | hsl(217, 19%, 27%) | 3 |
| `#bfc4cd` | hsl(219, 12%, 78%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#035d44`, `#f4f3f0`, `#3bd3fd`, `#cbd810`, `#a17bf9`, `#ff7714`, `#bedffe`, `#fb4450`, `#ff70d2`, `#f0f8ff`, `#fff3ed`, `#fcfee2`, `#fff0fa`, `#f5f3ff`, `#fcbabe`, `#000000`

### Text Colors

Text color palette: `#000000`, `#fefdfb`, `#3859f9`, `#ffffff`, `#79756d`, `#eef773`, `#efeeec`, `#7b7974`, `#1b1a18`, `#001433`

### Gradients

```css
background-image: linear-gradient(rgb(244, 243, 240), rgb(244, 243, 240));
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 14%, rgba(0, 0, 0, 0.45) 77%);
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(255, 255, 255));
```

```css
background-image: linear-gradient(270deg, rgb(244, 243, 240), rgba(244, 243, 240, 0));
```

```css
background-image: linear-gradient(270deg, rgba(244, 243, 240, 0), rgb(244, 243, 240));
```

```css
background-image: linear-gradient(270deg, rgb(255, 255, 255), rgba(255, 255, 255, 0));
```

```css
background-image: linear-gradient(270deg, rgba(255, 255, 255, 0), rgb(255, 255, 255));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(59, 211, 253));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(203, 216, 16));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(161, 123, 249));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(255, 119, 20));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(66, 158, 255));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(251, 68, 80));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0), rgb(255, 112, 210));
```

```css
background-image: linear-gradient(90deg, rgba(255, 255, 255, 0), rgb(255, 255, 255));
```

```css
background-image: linear-gradient(90deg, rgb(255, 255, 255), rgba(255, 255, 255, 0));
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.4));
```

```css
background-image: linear-gradient(rgb(0, 0, 0), rgb(0, 0, 0));
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.6));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0) 35%, rgb(255, 255, 255));
```

```css
background-image: linear-gradient(rgba(27, 26, 24, 0) 25%, rgba(27, 26, 24, 0.5));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 6443 |
| `#ffffff` | background, text, border | 748 |
| `#7b7974` | text, border | 413 |
| `#f4f3f0` | border, background, text | 276 |
| `#1b1a18` | text, border, background | 186 |
| `#55534e` | text, border | 122 |
| `#001433` | text, border | 68 |
| `#381005` | text, border | 66 |
| `#102b03` | text, border | 66 |
| `#46022f` | text, border | 62 |
| `#d1cdc7` | border, background, text | 46 |
| `#429eff` | text, border, background | 20 |
| `#cbd810` | background, text, border | 17 |
| `#ff7714` | background, text, border | 16 |
| `#ff70d2` | background, text, border | 16 |
| `#f0f8ff` | background, border | 10 |
| `#eef773` | background, text, border | 9 |
| `#fcfee2` | background, border | 8 |
| `#fff0fa` | background, border | 8 |
| `#bedffe` | background | 7 |
| `#395afa` | text, border, background | 6 |
| `#a17bf9` | background, text, border | 6 |
| `#fcc9ab` | background | 6 |
| `#f8b9e4` | background | 6 |
| `#008bad` | text, border, background | 5 |
| `#b53d0a` | background, text, border | 4 |
| `#808000` | background, text, border | 4 |
| `#cc089e` | background, text, border | 4 |
| `#374151` | text | 3 |
| `#fb4450` | background | 2 |

## Typography

### Font Families

- **Roobertvf** — used for all (4062 elements)
- **Phosphor** — used for body (19 elements)
- **Inter** — used for body (3 elements)
- **Times New Roman** — used for body (1 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 88px | 5.5rem | 575 | 88px | -3.52px | h1 |
| 72px | 4.5rem | 500 | 72px | -2.16px | h2 |
| 60px | 3.75rem | 600 | 60px | -2.4px | h2 |
| 48px | 3rem | 500 | 48px | -1.92px | h3, span |
| 24px | 1.5rem | 400 | 31.2px | normal | p, div, h3 |
| 23.2px | 1.45rem | 500 | 29px | normal | div |
| 20px | 1.25rem | 400 | 25px | normal | div, a, span, p |
| 18px | 1.125rem | 500 | 27px | -0.18px | a, div |
| 16px | 1rem | 400 | normal | normal | html, head, style, iframe |
| 14px | 0.875rem | 500 | 21px | normal | p, div, strong, br |
| 13.92px | 0.87rem | 500 | 20.88px | -0.1392px | a, div, svg, g |
| 12.8px | 0.8rem | 400 | 19.2px | normal | div, button, a, svg |
| 12px | 0.75rem | 600 | 14.4px | 1.08px | div, br, span, p |
| 10px | 0.625rem | 600 | 12px | 0.8px | p |
| 9.6px | 0.6rem | 500 | 9.6px | normal | div, br |

### Heading Scale

```css
h1 { font-size: 88px; font-weight: 575; line-height: 88px; }
h2 { font-size: 72px; font-weight: 500; line-height: 72px; }
h2 { font-size: 60px; font-weight: 600; line-height: 60px; }
h3 { font-size: 48px; font-weight: 500; line-height: 48px; }
h3 { font-size: 24px; font-weight: 400; line-height: 31.2px; }
h3 { font-size: 12px; font-weight: 600; line-height: 14.4px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (3389x), `500` (567x), `550` (128x), `600` (82x), `700` (15x), `575` (1x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-120 | 120px | 7.5rem |
| spacing-161 | 161px | 10.0625rem |
| spacing-173 | 173px | 10.8125rem |
| spacing-208 | 208px | 13rem |
| spacing-244 | 244px | 15.25rem |
| spacing-264 | 264px | 16.5rem |
| spacing-288 | 288px | 18rem |
| spacing-307 | 307px | 19.1875rem |
| spacing-316 | 316px | 19.75rem |
| spacing-328 | 328px | 20.5rem |
| spacing-392 | 392px | 24.5rem |
| spacing-398 | 398px | 24.875rem |
| spacing-446 | 446px | 27.875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 2 |
| md | 8px | 119 |
| lg | 12px | 65 |
| lg | 16px | 18 |
| xl | 20px | 1 |
| xl | 23px | 2 |
| full | 32px | 3 |
| full | 46px | 14 |
| full | 100px | 9 |
| full | 1600px | 16 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 100px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(240, 248, 255) 0px 0px 0px 2px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 243, 237) 0px 0px 0px 2px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(252, 254, 226) 0px 0px 0px 2px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 240, 250) 0px 0px 0px 2px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(244, 243, 240) 0px 0px 0px 2px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(255, 255, 255, 0.03) 0px 0px 0px 1px inset;
```

**md** — blur: 8px
```css
box-shadow: rgba(0, 0, 0, 0.15) 0px 4px 8px 0px;
```

**xl (inset)** — blur: 24px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 12px 24px -12px, rgba(209, 205, 199, 0.6) 0px 0px 0px 1px inset;
```

**xl** — blur: 64px
```css
box-shadow: rgb(255, 255, 255) 0px 20px 64px 24px;
```

**xl** — blur: 64px
```css
box-shadow: rgb(255, 255, 255) 0px 24px 64px 24px;
```

## CSS Custom Properties

### Colors

```css
--loam---web-library_color---neutral--black<deleted|variable-c36ac7e1-8fbe-02c8-b299-0725f37835b2>: #1d1c1a;
--loam---web-library_components---card--border-radius: 0rem;
--loam---web-library_components---button--border-radius: .5rem;
--loam---web-library---colors--primary-action: var(--loam---web-library_swatches---neutrals--black);
--loam---web-library_color---neutral--white<deleted|variable-60877714-a487-5b45-6934-ca3dedc18d43>: white;
--loam---web-library---colors--text: var(--loam---web-library_swatches---neutrals--black);
--loam---web-library_color---secondary--yellow<deleted|variable-9968a3b0-2914-6749-6f13-da8b7daee1ee>: #f8d47a;
--loam---web-library_color---secondary--blue<deleted|variable-79ac7cfe-5399-ceee-c3b8-67b92fc66a66>: #0073e6;
--loam---web-library---colors--border<deleted|variable-153c7f1c-5103-5586-e137-6fbaee48816e>: #302f2c;
--loam---web-library_components---card--padding: clamp(var(--loam---web-library_components---card--padding-min-rem)*1rem,((var(--loam---web-library_components---card--padding-min-rem) - ((var(--loam---web-library_components---card--padding-max-rem) - var(--loam---web-library_components---card--padding-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_components---card--padding-max-rem) - var(--loam---web-library_components---card--padding-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_components---card--padding-max-rem)*1rem);
--loam---web-library_color---neutral--dark-gray<deleted|variable-de016915-e214-0c44-8dc6-99c5e63efd24>: #302f2c;
--loam---web-library---colors--background: var(--loam---web-library_swatches---neutrals--white);
--color--blue-500<deleted|variable-ebe93488-89c6-a5cd-d5e1-dded8473b4b5>: #038ff7;
--_swatches---color--black: #000;
--_swatches---color--oat-700: #85817a;
--color--clay-black<deleted|variable-26800bf5>: var(--_swatches---color--black);
--_swatches---color--white: white;
--_swatches---color--oat-600: #9f9b93;
--_swatches---color--oat-800: #55534e;
--_swatches---color--grey-200: #e6e8ec;
--_swatches---color--grey-50: #f7f8f9;
--_swatches---color--grey-700: #525a69;
--_swatches---color--grey-900: #282c35;
--_swatches---color--oat-100: #f9f8f6;
--_swatches---color--oat-200: #f3f2ed;
--_swatches---color--oat-400: #dad4c8;
--_swatches---color--lemon-200: #fef0a4;
--_swatches---color--ube-600: #7934f0;
--_swatches---color--oat-300: #eee9df;
--_theme--terra-card---foreground: var(--loam---web-library_terra-swatches---oat--oat-400);
--_theme--terra-card---button-light: white;
--_theme--terra-card---text-primary: var(--loam---web-library_terra-swatches---oat--oat-500);
--_swatches---color--tangarine-600: #fa6900;
--_swatches---color--ube-500: #8b5cf6;
--_swatches---color--ube-100: #e9e4ff;
--_swatches---color--grey-100: #eff1f3;
--_swatches---color--grey-border<deleted|variable-21448b64-1391-d1a2-0faa-3eb7fb0cf75f>: var(--_swatches---color--grey-200);
--_swatches---color--grey-300: #d6d9df;
--_swatches---color--blueberry-600: #0667d9;
--_swatches---color--blueberry-900: #002f67;
--_swatches---color--matcha-900: #03331d;
--_swatches---color--matcha-700: #02693e;
--_swatches---color--blueberry-100: #d7ebfe;
--_swatches---color--grey-500: #979da9;
--_swatches---color--pomegranate-700: #b21a3f;
--_swatches---color--pomegranate-100: #ffebec;
--_swatches---color--matcha-100: #dbffe0;
--_swatches---color--lemon-100: #fff8d2;
--color--grey-medium<deleted|variable-8c6b4a1d-24b1-aa41-3363-37e53d4709f8>: #a2a8b7;
--_swatches---color--grey-600: #717989;
--fonts--secondary-font-family: "Canela Web",sans-serif;
--_swatches---color--blueberry-200: #bee0ff;
--color--green-600<deleted|variable-1be72259-5255-72a7-9424-f413d6a9c046>: #047e4a;
--_swatches---color--lemon-300: #fadf7c;
--_swatches---color--lemon-600: #fdad15;
--_swatches---color--ube-300: #c1b0ff;
--_swatches---color--ube-200: #d8d0ff;
--_swatches---color--blueberry-500: #0382f7;
--_swatches---color--blueberry-700: #0053b5;
--_swatches---color--oat-50: #fffcfa;
--_swatches---color--lemon-500: #fbbd41;
--_swatches---color--slushie-800: #0089ad;
--_swatches---color--matcha-600: #078a52;
--_swatches---color--oat-500: #c0bbaf;
--_swatches---color--ube-800: #43089f;
--_swatches---color--dragonfruit-500: #ff7ad5;
--_swatches---color--pomegranate-500: #e94d68;
--_swatches---color--matcha-500: #0dac65;
--_swatches---color--grey-400: #bfc4cd;
--_swatches---color--blueberry-800: #01418d;
--_swatches---color--matcha-400: #3ece82;
--_swatches---color--grey-800: #3c414d;
--loam---web-library_typography---fonts--secondary-font: "Roobert mono",Arial,sans-serif;
--_swatches---color--grey-950: #16181f;
--_swatches---color--lemon-700: #d08a11;
--_swatches---color--matcha-300: #84e7a5;
--_swatches---color--dragonfruit-200: #ffd1f1;
--_swatches---color--dragonfruit-400: #ff99df;
--_swatches---color--dragonfruit-700: #f90ba6;
--loam---web-library---colors--primary-accent: var(--loam---web-library_swatches---blueberry--400);
--_swatches---color--dragonfruit-900: #8b045c;
--_swatches---color--dragonfruit-600: #ff52c2;
--_swatches---color--blueberry-950: #001e4b;
--pricing-table--border-color<deleted|variable-7a41ce91-12b5-b407-3972-f65998c8011c>: white;
--_swatches---color--matcha-800: #02492a;
--_theme--pricing-cards---text: var(--_swatches---color--black);
--_swatches---color--pomegranate-600: #dd2c53;
--_swatches---color--ube-400: #a789fe;
--_swatches---color--tangarine-700: #c34e1b;
--_swatches---color--ube-700: #5c15cc;
--_swatches---color--matcha-200: #bcf4ca;
--_swatches---color--slushie-900: #005870;
--_swatches---color--tangarine-500: #fc8936;
--_swatches---color--slushie-300: #a3ebff;
--_swatches---color--slushie-950: #00303d;
--_swatches---color--tangarine-200: #fdd4b7;
--_swatches---color--slushie-600: #2abeea;
--loam---web-library_border-radius---radius-xs: var(--loam---web-library_sizes---0-5rem);
--_layout---card--large: var(--loam---web-library_layout--restart---card--large);
--_theme--terra-card---background-one: var(--loam---web-library_terra-swatches---oat--oat-200);
--_layout---card--regular: var(--loam---web-library_layout--restart---card--regular);
--_theme--terra-card---text-secondary: var(--loam---web-library_terra-swatches---oat--oat-200);
--_theme--terra-card---background-three: white;
--_theme--terra-card---background-two: var(--loam---web-library_terra-swatches---oat--oat-300);
--loam---web-library_layout--restart---card--large: 3rem;
--loam---web-library_layout--restart---card--regular: 1.5rem;
--_layout---card--small: var(--loam---web-library_layout--restart---card--small);
--_theme--cards---foreground<deleted|variable-dbcc7f45-1e7e-bb03-6c6d-4d58277d5af3>: white;
--_theme--cards---border<deleted|variable-392a37ad-dfd7-ea70-fbc4-13492a35e88d>: #ffffff1a;
--_layout---card--medium: var(--loam---web-library_layout--restart---card--medium);
--_theme--terra-card---button-dark: white;
--_typography---fonts--secondary-font: "Roobert mono",Arial,sans-serif;
--loam---web-library_border-radius---radius-sm: var(--loam---web-library_sizes---0-75rem);
--fonts--primary-font-family: Roobertvf,Arial,sans-serif;
--_typography---fonts--primary-font: Roobertvf,Arial,sans-serif;
--_theme--pricing-cards---background: #fff0;
--loam---web-library_border-radius---radius-md: var(--loam---web-library_sizes---1rem);
--loam---web-library_border-radius---radius-lg: var(--loam---web-library_sizes---1-25rem);
--loam---web-library_border-radius---radius-xl: var(--loam---web-library_sizes---1-5rem);
--loam---web-library_border-radius---rounded: 999rem;
--loam---web-library_typography---fonts--primary-font: Roobert,Arial,sans-serif;
--loam---web-library_layout--restart---card--medium: 2rem;
--loam---web-library_layout--restart---card--small: 1rem;
--_theme--terra-card---border: var(--loam---web-library_terra-swatches---oat--oat-200);
--loam---web-library_components---card--padding-min-rem: 1;
--loam---web-library_components---card--padding-max-rem: 1.5;
--loam---web-library_components---input--border-radius: .5rem;
--_swatches---color--ube-50: #f5f3ff;
--_swatches---color--ube-900: #32037d;
--_swatches---color--blueberry-50: #ecf6ff;
--_swatches---color--blueberry-300: #83c4ff;
--_swatches---color--blueberry-400: #4ca8fd;
--_swatches---color--lemon-400: #f8cc65;
--_swatches---color--lemon-800: #9d6a09;
--_swatches---color--lemon-900: #7f500a;
--_swatches---color--lemon-950: #623c02;
--_swatches---color--tangarine-50: #fff3ed;
--_swatches---color--tangarine-100: #ffe9d5;
--_swatches---color--tangarine-300: #ffbe90;
--_swatches---color--tangarine-400: #ffa775;
--_swatches---color--tangarine-800: #9f3e15;
--_swatches---color--tangarine-900: #752b12;
--_swatches---color--tangrine-950: #431407;
--_swatches---color--oat-900: #363430;
--_swatches---color--oat-950: #1b1a18;
--_swatches---color--dragonfruit-50: #fff5fc;
--_swatches---color--dragonfruit-100: #ffe5f7;
--_swatches---color--dragonfruit-300: #ffb8e8;
--_swatches---color--dragonfruit-800: #cc0687;
--_swatches---color--pomegranate-200: #fecdd3;
--_swatches---color--pomegranate-400: #fc7981;
--_swatches---color--slushie-50: #f5fdff;
--_swatches---color--slushie-100: #e0f8ff;
--_swatches---color--slushie-200: #c7f3ff;
--_swatches---color--slushie-400: #7ae3ff;
--_swatches---color--slushie-500: #3bd3fd;
--_swatches---color--slushie-700: #02a8d4;
--loam---web-library_typography-v2---fonts--primary-font-2: Roobert,Arial,sans-serif;
--loam---web-library_typography-v2---fonts--secondary-font-2: "Roobert mono",Arial,sans-serif;
--loam---web-library_typography--restart---fonts--primary-font: Roobert,Arial,sans-serif;
--loam---web-library_typography--restart---fonts--secondary-font: "Roobert mono",Arial,sans-serif;
--loam---web-library_color---neutral--light-gray<deleted|variable-ecceeb49-d453-ebd8-c6f6-56dc67c47ce0>: #dfddd6;
```

### Spacing

```css
--loam---web-library_typography---type-paragraph-lg--font-size-md<deleted|variable-3827e11e-d6de-b750-0856-4c4d5e1bb735>: 1.25rem;
--loam---web-library_typography---type-paragraph-lg--font-size-sm<deleted|variable-9571b88c-f7e6-8499-c3a7-32a45a896135>: 1.1rem;
--loam---web-library_typography---type-paragraph-lg--font-size-xs<deleted|variable-38530925-3ceb-57ba-088c-852cfb39886b>: 1.1rem;
--loam---web-library_typography---type-paragraph-sm--font-size-md<deleted|variable-d3d68428-70a0-977a-0d70-9c457da2b393>: .9rem;
--loam---web-library_typography---type-paragraph-sm--font-size-sm<deleted|variable-72d16686-a186-d070-910a-692704466993>: .9rem;
--loam---web-library_typography---type-paragraph-sm--font-size-xs<deleted|variable-23972735-f258-b87d-6bd1-1d87d97061ab>: .9rem;
--loam---web-library_components---button--vertical-padding: .7em;
--loam---web-library_components---button--horizontal-padding: 1em;
--loam---web-library_components---button--font-size: 1rem;
--loam---web-library_components---button--letter-spacing: 0em;
--loam---web-library_size---2rem: 2rem;
--loam---web-library_size---3rem: 3rem;
--loam---web-library_layout---spacing--margin-md: 2em;
--loam---web-library_layout---grid--gap-main: 40px;
--loam---web-library_layout---spacing--margin-sm: 1em;
--loam---web-library_components---section--padding: clamp(var(--loam---web-library_components---section--padding-min-rem)*1rem,((var(--loam---web-library_components---section--padding-min-rem) - ((var(--loam---web-library_components---section--padding-max-rem) - var(--loam---web-library_components---section--padding-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_components---section--padding-max-rem) - var(--loam---web-library_components---section--padding-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_components---section--padding-max-rem)*1rem);
--loam---web-library_size---1rem<deleted|variable-3c645c3e-b052-b047-6eda-1a769561b8ef>: 1rem;
--loam---web-library_size---1-5rem<deleted|variable-146589cc-aa2e-3bc2-53f5-3d60513477a2>: 1.5rem;
--loam---web-library_size---5rem<deleted|variable-f904182c-04e2-ed66-2493-1ea4d1d21d01>: 5rem;
--loam---web-library_typography---eyebrow--bottom-margin: 1.5em;
--loam---web-library_typography---eyebrow--font-size: clamp(var(--loam---web-library_typography---eyebrow--font-size-min-rem)*1rem,((var(--loam---web-library_typography---eyebrow--font-size-min-rem) - ((var(--loam---web-library_typography---eyebrow--font-size-max-rem) - var(--loam---web-library_typography---eyebrow--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---eyebrow--font-size-max-rem) - var(--loam---web-library_typography---eyebrow--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---eyebrow--font-size-max-rem)*1rem);
--loam---web-library_size---0-75rem<deleted|variable-542c8d19-850e-821d-31d4-748e41fb5473>: .75rem;
--loam---web-library_layout---grid--gap-sm: 8px;
--loam---web-library_layout---grid--gap-md: 24px;
--heading-–-h1--font-size: 3.75rem;
--heading-–-h2--font-size: 2.75rem;
--heading-–-h3--font-size: 2rem;
--heading-–-h4--font-size: 1.5rem;
--_typography---paragraph-regular--font-size: var(--loam---web-library_typography--restart---paragraph-regular--font-size);
--spacing--0-5rem: .5rem;
--spacing--1rem: 1rem;
--_typography---paragraph-medium--font-size: var(--loam---web-library_typography--restart---paragraph-medium--font-size);
--spacing--4rem: 4rem;
--spacing--1-25rem: 1.25rem;
--spacing--3rem: 3rem;
--spacing--2rem: 2rem;
--spacing--1-5rem: 1.5rem;
--spacing--5rem: 5rem;
--spacing--0-25rem: .25rem;
--layout--section-padding-lg: var(--spacing--6rem);
--layout--section-padding-md: var(--spacing--4rem);
--layout--section-padding-sm: var(--spacing--3rem);
--spacing--8rem: 8rem;
--spacing--2-5rem: 2.5rem;
--layout--section-padding-xs: var(--spacing--3rem);
--layout--section-padding-xl: var(--spacing--8rem);
--spacing--6rem: 6rem;
--layout--row-col-gap: 1.5rem;
--form--gap: var(--spacing--1-5rem);
--spacing--0-75rem: .75rem;
--heading-h0--font-size: 4rem;
--spacing--0-875rem: .875rem;
--spacing--4-5rem: 4.5rem;
--loam---web-library_sizes---1-25rem: 1.25rem;
--spacing--7rem: 7rem;
--_typography---h1--font-size: var(--loam---web-library_typography--restart---h1--font-size);
--_typography---h1--letter-spacing: var(--loam---web-library_typography--restart---h1--letter-spacing);
--_typography---paragraph-medium--letter-spacing: var(--loam---web-library_typography--restart---paragraph-medium--letter-spacing);
--_layout---gap--medium: var(--loam---web-library_layout--restart---gap--medium);
--_layout---gap--small: var(--loam---web-library_layout--restart---gap--small);
--_typography---h2--font-size: var(--loam---web-library_typography--restart---h2--font-size);
--_typography---h2--letter-spacing: var(--loam---web-library_typography--restart---h2--letter-spacing);
--_layout---gap--regular: var(--loam---web-library_layout--restart---gap--regular);
--_typography---paragraph-regular--letter-spacing: var(--loam---web-library_typography--restart---paragraph-regular--letter-spacing);
--spacing--1-75rem: 1.75rem;
--_typography---h3--font-size: var(--loam---web-library_typography--restart---h3--font-size);
--_typography---h3--letter-spacing: var(--loam---web-library_typography---h3--letter-spacing);
--_layout---gap--large: var(--loam---web-library_layout--restart---gap--large);
--_typography---paragraph-small--font-size: var(--loam---web-library_typography--restart---paragraph-small--font-size);
--_typography---paragraph-small--letter-spacing: var(--loam---web-library_typography--restart---paragraph-small--letter-spacing);
--loam---web-library_sizes---1-75rem: 1.75rem;
--_typography---paragraph-large--font-size: var(--loam---web-library_typography--restart---paragraph-large--font-size);
--_typography---paragraph-large--letter-spacing: var(--loam---web-library_typography--restart---paragraph-large--letter-spacing);
--loam---web-library_layout--restart---gap--medium: 1.5rem;
--loam---web-library_layout--restart---gap--regular: 1.25rem;
--loam---web-library_layout--restart---gap--small: 1rem;
--loam---web-library_sizes---0-25rem: .25rem;
--loam---web-library_sizes---0-5rem: .5rem;
--loam---web-library_sizes---0-75rem: .75rem;
--loam---web-library_sizes---1rem: 1rem;
--loam---web-library_sizes---1-125rem: 1.125rem;
--loam---web-library_sizes---1-5rem: 1.5rem;
--loam---web-library_sizes---2rem: 2rem;
--loam---web-library_sizes---2-25rem: 2.25rem;
--loam---web-library_sizes---2-5rem: 2.5rem;
--loam---web-library_sizes---3rem: 3rem;
--loam---web-library_sizes---3-5rem: 3.5rem;
--loam---web-library_sizes---4rem: 4rem;
--loam---web-library_layout---grid--gap-button: 16px;
--loam---web-library_layout---spacing--margin-xs: .5em;
--loam---web-library_layout---spacing--margin-lg: 3em;
--loam---web-library_layout--restart---gap--large: 2rem;
--loam---web-library_sizes---5rem: 5rem;
--loam---web-library_sizes---6rem: 6rem;
--loam---web-library_components---section--padding-min-rem: 3;
--loam---web-library_sizes---7rem: 7rem;
--loam---web-library_components---section--padding-max-rem: 6;
--loam---web-library_sizes---8rem: 8rem;
--loam---web-library_sizes---9rem: 9rem;
--loam---web-library_sizes---10rem: 10rem;
--loam---web-library_components---input--font-size: 1rem;
--loam---web-library_components---input--letter-spacing: 0em;
--loam---web-library_components---input--bottom-margin: 1rem;
--loam---web-library_components---input-label--font-size: .9rem;
--loam---web-library_components---input-label--letter-spacing: 0em;
--heading-h0--letter-spacing: 0px;
--heading-–-h1--letter-spacing: 0px;
--loam---web-library_typography---h1--font-size: clamp(var(--loam---web-library_typography---h1--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h1--font-size-min-rem) - ((var(--loam---web-library_typography---h1--font-size-max-rem) - var(--loam---web-library_typography---h1--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h1--font-size-max-rem) - var(--loam---web-library_typography---h1--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h1--font-size-max-rem)*1rem);
--loam---web-library_typography---h1--font-size-min-rem: 2.8;
--loam---web-library_typography---h1--font-size-max-rem: 5.5;
--loam---web-library_typography---h1--letter-spacing: -.04em;
--loam---web-library_typography---h1--bottom-margin: .3em;
--loam---web-library_typography---h2--font-size: clamp(var(--loam---web-library_typography---h2--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h2--font-size-min-rem) - ((var(--loam---web-library_typography---h2--font-size-max-rem) - var(--loam---web-library_typography---h2--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h2--font-size-max-rem) - var(--loam---web-library_typography---h2--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h2--font-size-max-rem)*1rem);
--loam---web-library_typography---h2--font-size-min-rem: 2;
--loam---web-library_typography---h2--font-size-max-rem: 3.8;
--loam---web-library_typography---h2--letter-spacing: -.04em;
--loam---web-library_typography---h2--bottom-margin: .2em;
--loam---web-library_typography---h3--font-size: clamp(var(--loam---web-library_typography---h3--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h3--font-size-min-rem) - ((var(--loam---web-library_typography---h3--font-size-max-rem) - var(--loam---web-library_typography---h3--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h3--font-size-max-rem) - var(--loam---web-library_typography---h3--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h3--font-size-max-rem)*1rem);
--loam---web-library_typography---h3--font-size-min-rem: 1.5;
--loam---web-library_typography---h3--font-size-max-rem: 2.3;
--loam---web-library_typography---h3--letter-spacing: -.04em;
--loam---web-library_typography---h3--bottom-margin: .3em;
--loam---web-library_typography---h4--font-size: clamp(var(--loam---web-library_typography---h4--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h4--font-size-min-rem) - ((var(--loam---web-library_typography---h4--font-size-max-rem) - var(--loam---web-library_typography---h4--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h4--font-size-max-rem) - var(--loam---web-library_typography---h4--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h4--font-size-max-rem)*1rem);
--loam---web-library_typography---h4--font-size-min-rem: 1.3;
--loam---web-library_typography---h4--font-size-max-rem: 1.5;
--loam---web-library_typography---h4--letter-spacing: 0em;
--loam---web-library_typography---h4--bottom-margin: .4em;
--loam---web-library_typography---h5--font-size: clamp(var(--loam---web-library_typography---h5--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h5--font-size-min-rem) - ((var(--loam---web-library_typography---h5--font-size-max-rem) - var(--loam---web-library_typography---h5--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h5--font-size-max-rem) - var(--loam---web-library_typography---h5--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h5--font-size-max-rem)*1rem);
--loam---web-library_typography---h5--font-size-min-rem: 1.1;
--loam---web-library_typography---h5--font-size-max-rem: 1.2;
--loam---web-library_typography---h5--letter-spacing: 0em;
--loam---web-library_typography---h5--bottom-margin: .5em;
--loam---web-library_typography---h6--font-size: clamp(var(--loam---web-library_typography---h6--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h6--font-size-min-rem) - ((var(--loam---web-library_typography---h6--font-size-max-rem) - var(--loam---web-library_typography---h6--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h6--font-size-max-rem) - var(--loam---web-library_typography---h6--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h6--font-size-max-rem)*1rem);
--loam---web-library_typography---h6--font-size-min-rem: .9;
--loam---web-library_typography---h6--font-size-max-rem: 1;
--loam---web-library_typography---h6--letter-spacing: 0em;
--loam---web-library_typography---h6--bottom-margin: .6em;
--loam---web-library_typography---paragraph-xl--font-size: clamp(var(--loam---web-library_typography---paragraph-xl--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-xl--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-xl--font-size-max-rem) - var(--loam---web-library_typography---paragraph-xl--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-xl--font-size-max-rem) - var(--loam---web-library_typography---paragraph-xl--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-xl--font-size-max-rem)*1rem);
--loam---web-library_typography---paragraph-xl--font-size-min-rem: 1.2;
--loam---web-library_typography---paragraph-xl--font-size-max-rem: 1.5;
--loam---web-library_typography---paragraph-xl--letter-spacing: 0em;
--loam---web-library_typography---paragraph-xl--bottom-margin: 1em;
--loam---web-library_typography---paragraph-lg--font-size: clamp(var(--loam---web-library_typography---paragraph-lg--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-lg--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-lg--font-size-max-rem) - var(--loam---web-library_typography---paragraph-lg--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-lg--font-size-max-rem) - var(--loam---web-library_typography---paragraph-lg--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-lg--font-size-max-rem)*1rem);
--loam---web-library_typography---paragraph-lg--font-size-min-rem: 1;
--loam---web-library_typography---paragraph-lg--font-size-max-rem: 1.25;
--loam---web-library_typography---paragraph-lg--letter-spacing: 0em;
--loam---web-library_typography---paragraph-lg--bottom-margin: 1em;
--loam---web-library_typography---paragraph-body--font-size: clamp(var(--loam---web-library_typography---paragraph-body--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-body--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-body--font-size-max-rem) - var(--loam---web-library_typography---paragraph-body--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-body--font-size-max-rem) - var(--loam---web-library_typography---paragraph-body--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-body--font-size-max-rem)*1rem);
--loam---web-library_typography---paragraph-body--font-size-min-rem: .9;
--loam---web-library_typography---paragraph-body--font-size-max-rem: 1;
--loam---web-library_typography---paragraph-body--letter-spacing: 0em;
--loam---web-library_typography---paragraph-body--bottom-margin: 1em;
--loam---web-library_typography---paragraph-sm--font-size: .75rem;
--loam---web-library_typography---paragraph-sm--font-size-min-rem: .75;
--loam---web-library_typography---paragraph-sm--font-size-max-rem: .75;
--loam---web-library_typography---paragraph-sm--letter-spacing: 0em;
--loam---web-library_typography---paragraph-sm--bottom-margin: 1em;
--loam---web-library_typography---eyebrow--font-size-min-rem: .7;
--loam---web-library_typography---eyebrow--font-size-max-rem: .8;
--loam---web-library_typography---eyebrow--letter-spacing: .1em;
--heading-–-h2--letter-spacing: 0px;
--heading-–-h3--letter-spacing: 0px;
--heading-–-h4--letter-spacing: 0px;
--spacing--11rem: 11rem;
--loam---web-library_typography-v2---h1--font-size-2: clamp(var(--loam---web-library_typography---h1--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h1--font-size-min-rem) - ((var(--loam---web-library_typography---h1--font-size-max-rem) - var(--loam---web-library_typography---h1--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h1--font-size-max-rem) - var(--loam---web-library_typography---h1--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h1--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---h1--font-size-min-rem-2: 2.8;
--loam---web-library_typography-v2---h1--font-size-max-rem-2: 5.5;
--loam---web-library_typography-v2---h1--letter-spacing-2: -.04em;
--loam---web-library_typography-v2---h1--bottom-margin-2: .3em;
--loam---web-library_typography-v2---h2--font-size-2: clamp(var(--loam---web-library_typography---h2--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h2--font-size-min-rem) - ((var(--loam---web-library_typography---h2--font-size-max-rem) - var(--loam---web-library_typography---h2--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h2--font-size-max-rem) - var(--loam---web-library_typography---h2--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h2--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---h2--font-size-min-rem-2: 2;
--loam---web-library_typography-v2---h2--font-size-max-rem-2: 3.8;
--loam---web-library_typography-v2---h2--letter-spacing-2: -.04em;
--loam---web-library_typography-v2---h2--bottom-margin-2: .2em;
--loam---web-library_typography-v2---h3--font-size-2: clamp(var(--loam---web-library_typography---h3--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h3--font-size-min-rem) - ((var(--loam---web-library_typography---h3--font-size-max-rem) - var(--loam---web-library_typography---h3--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h3--font-size-max-rem) - var(--loam---web-library_typography---h3--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h3--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---h3--font-size-min-rem-2: 1.5;
--loam---web-library_typography-v2---h3--font-size-max-rem-2: 2.3;
--loam---web-library_typography-v2---h3--letter-spacing-2: -.04em;
--loam---web-library_typography-v2---h3--bottom-margin-2: .3em;
--loam---web-library_typography-v2---h4--font-size-2: clamp(var(--loam---web-library_typography---h4--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h4--font-size-min-rem) - ((var(--loam---web-library_typography---h4--font-size-max-rem) - var(--loam---web-library_typography---h4--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h4--font-size-max-rem) - var(--loam---web-library_typography---h4--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h4--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---h4--font-size-min-rem-2: 1.3;
--loam---web-library_typography-v2---h4--font-size-max-rem-2: 1.5;
--loam---web-library_typography-v2---h4--letter-spacing-2: 0em;
--loam---web-library_typography-v2---h4--bottom-margin-2: .4em;
--loam---web-library_typography-v2---h5--font-size-2: clamp(var(--loam---web-library_typography---h5--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h5--font-size-min-rem) - ((var(--loam---web-library_typography---h5--font-size-max-rem) - var(--loam---web-library_typography---h5--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h5--font-size-max-rem) - var(--loam---web-library_typography---h5--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h5--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---h5--font-size-min-rem-2: 1.1;
--loam---web-library_typography-v2---h5--font-size-max-rem-2: 1.2;
--loam---web-library_typography-v2---h5--letter-spacing-2: 0em;
--loam---web-library_typography-v2---h5--bottom-margin-2: .5em;
--loam---web-library_typography-v2---h6--font-size-2: clamp(var(--loam---web-library_typography---h6--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h6--font-size-min-rem) - ((var(--loam---web-library_typography---h6--font-size-max-rem) - var(--loam---web-library_typography---h6--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h6--font-size-max-rem) - var(--loam---web-library_typography---h6--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h6--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---h6--font-size-min-rem-2: .9;
--loam---web-library_typography-v2---h6--font-size-max-rem-2: 1;
--loam---web-library_typography-v2---h6--letter-spacing-2: 0em;
--loam---web-library_typography-v2---h6--bottom-margin-2: .6em;
--loam---web-library_typography-v2---paragraph-xl--font-size-2: clamp(var(--loam---web-library_typography---paragraph-xl--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-xl--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-xl--font-size-max-rem) - var(--loam---web-library_typography---paragraph-xl--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-xl--font-size-max-rem) - var(--loam---web-library_typography---paragraph-xl--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-xl--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---paragraph-xl--font-size-min-rem-2: 1.2;
--loam---web-library_typography-v2---paragraph-xl--font-size-max-rem-2: 1.5;
--loam---web-library_typography-v2---paragraph-xl--letter-spacing-2: 0em;
--loam---web-library_typography-v2---paragraph-xl--bottom-margin-2: 1em;
--loam---web-library_typography-v2---paragraph-lg--font-size-2: clamp(var(--loam---web-library_typography---paragraph-lg--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-lg--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-lg--font-size-max-rem) - var(--loam---web-library_typography---paragraph-lg--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-lg--font-size-max-rem) - var(--loam---web-library_typography---paragraph-lg--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-lg--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---paragraph-lg--font-size-min-rem-2: 1;
--loam---web-library_typography-v2---paragraph-lg--font-size-max-rem-2: 1.25;
--loam---web-library_typography-v2---paragraph-lg--letter-spacing-2: 0em;
--loam---web-library_typography-v2---paragraph-lg--bottom-margin-2: 1em;
--loam---web-library_typography-v2---paragraph-body--font-size-2: clamp(var(--loam---web-library_typography---paragraph-body--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-body--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-body--font-size-max-rem) - var(--loam---web-library_typography---paragraph-body--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-body--font-size-max-rem) - var(--loam---web-library_typography---paragraph-body--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-body--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---paragraph-body--font-size-min-rem-2: .9;
--loam---web-library_typography-v2---paragraph-body--font-size-max-rem-2: 1;
--loam---web-library_typography-v2---paragraph-body--letter-spacing-2: 0em;
--loam---web-library_typography-v2---paragraph-body--bottom-margin-2: 1em;
--loam---web-library_typography-v2---paragraph-sm--font-size-2: .75rem;
--loam---web-library_typography-v2---paragraph-sm--font-size-min-rem-2: .75;
--loam---web-library_typography-v2---paragraph-sm--font-size-max-rem-2: .75;
--loam---web-library_typography-v2---paragraph-sm--letter-spacing-2: 0em;
--loam---web-library_typography-v2---paragraph-sm--bottom-margin-2: 1em;
--loam---web-library_typography-v2---eyebrow--font-size-2: clamp(var(--loam---web-library_typography---eyebrow--font-size-min-rem)*1rem,((var(--loam---web-library_typography---eyebrow--font-size-min-rem) - ((var(--loam---web-library_typography---eyebrow--font-size-max-rem) - var(--loam---web-library_typography---eyebrow--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---eyebrow--font-size-max-rem) - var(--loam---web-library_typography---eyebrow--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---eyebrow--font-size-max-rem)*1rem);
--loam---web-library_typography-v2---eyebrow--font-size-min-rem-2: .7;
--loam---web-library_typography-v2---eyebrow--font-size-max-rem-2: .8;
--loam---web-library_typography-v2---eyebrow--letter-spacing-2: .1em;
--loam---web-library_typography-v2---eyebrow--bottom-margin-2: 1.5em;
--loam---web-library_typography--restart---h1--font-size: 5.5rem;
--loam---web-library_typography--restart---h1--letter-spacing: -.04em;
--loam---web-library_typography--restart---h2--font-size: 4.5rem;
--loam---web-library_typography--restart---h2--letter-spacing: -.03em;
--loam---web-library_typography--restart---h2--bottom-margin: .2em;
--loam---web-library_typography--restart---h3--font-size: 3rem;
--loam---web-library_typography--restart---h3--letter-spacing-3: -.02em;
--loam---web-library_typography--restart---h4--font-size-3: clamp(var(--loam---web-library_typography---h4--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h4--font-size-min-rem) - ((var(--loam---web-library_typography---h4--font-size-max-rem) - var(--loam---web-library_typography---h4--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h4--font-size-max-rem) - var(--loam---web-library_typography---h4--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h4--font-size-max-rem)*1rem);
--loam---web-library_typography--restart---h4--letter-spacing-3: 0em;
--loam---web-library_typography--restart---h5--font-size-3: clamp(var(--loam---web-library_typography---h5--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h5--font-size-min-rem) - ((var(--loam---web-library_typography---h5--font-size-max-rem) - var(--loam---web-library_typography---h5--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h5--font-size-max-rem) - var(--loam---web-library_typography---h5--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h5--font-size-max-rem)*1rem);
--loam---web-library_typography--restart---h5--letter-spacing-3: 0em;
--loam---web-library_typography--restart---h6--font-size-3: clamp(var(--loam---web-library_typography---h6--font-size-min-rem)*1rem,((var(--loam---web-library_typography---h6--font-size-min-rem) - ((var(--loam---web-library_typography---h6--font-size-max-rem) - var(--loam---web-library_typography---h6--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---h6--font-size-max-rem) - var(--loam---web-library_typography---h6--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---h6--font-size-max-rem)*1rem);
--loam---web-library_typography--restart---h6--letter-spacing-3: 0em;
--loam---web-library_typography--restart---paragraph-xl--font-size-3: clamp(var(--loam---web-library_typography---paragraph-xl--font-size-min-rem)*1rem,((var(--loam---web-library_typography---paragraph-xl--font-size-min-rem) - ((var(--loam---web-library_typography---paragraph-xl--font-size-max-rem) - var(--loam---web-library_typography---paragraph-xl--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---paragraph-xl--font-size-max-rem) - var(--loam---web-library_typography---paragraph-xl--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---paragraph-xl--font-size-max-rem)*1rem);
--loam---web-library_typography--restart---paragraph-xl--letter-spacing-3: 0em;
--loam---web-library_typography--restart---paragraph-large--font-size: 1.5rem;
--loam---web-library_typography--restart---paragraph-large--letter-spacing: 0em;
--loam---web-library_typography--restart---paragraph-medium--font-size: 1.25rem;
--loam---web-library_typography--restart---paragraph-medium--letter-spacing: 0em;
--loam---web-library_typography--restart---paragraph-regular--font-size: 1rem;
--loam---web-library_typography--restart---paragraph-regular--letter-spacing: 0em;
--loam---web-library_typography--restart---paragraph-small--font-size: .875rem;
--loam---web-library_typography--restart---paragraph-small--letter-spacing: 0em;
--loam---web-library_typography--restart---eyebrow--font-size-3: clamp(var(--loam---web-library_typography---eyebrow--font-size-min-rem)*1rem,((var(--loam---web-library_typography---eyebrow--font-size-min-rem) - ((var(--loam---web-library_typography---eyebrow--font-size-max-rem) - var(--loam---web-library_typography---eyebrow--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min))*var(--loam---web-library_layout---fluid--min)))*1rem + ((var(--loam---web-library_typography---eyebrow--font-size-max-rem) - var(--loam---web-library_typography---eyebrow--font-size-min-rem))/(var(--loam---web-library_layout---fluid--max) - var(--loam---web-library_layout---fluid--min)))*100vw),var(--loam---web-library_typography---eyebrow--font-size-max-rem)*1rem);
--loam---web-library_typography--restart---eyebrow--letter-spacing-3: .1em;
--_typography---h4--font-size: 0px;
--_typography---h4--letter-spacing: 0px;
--_typography---h5--font-size: 0px;
--_typography---h5--letter-spacing: 0px;
--_typography---h6--font-size: 0px;
--_typography---h6--letter-spacing: 0px;
```

### Typography

```css
--loam---web-library_components---button--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_components---button--line-height: 1.3em;
--loam---web-library_components---button--font-weight: 400;
--loam---web-library_typography---eyebrow--font: var(--loam---web-library_typography---fonts--secondary-font);
--loam---web-library_typography---eyebrow--line-height: 1.2;
--loam---web-library_typography---eyebrow--font-weight: 500;
--fonts--body-font: var(--fonts--primary-font-family);
--fonts--heading-font: var(--fonts--primary-font-family);
--heading-–-h1--line-height: 1em;
--heading-–-h2--line-height: 1.1em;
--heading-–-h3--line-height: 1.1em;
--heading-–-h4--line-height: 1.2em;
--_theme--chips---text: var(--_swatches---color--white);
--heading-h0--line-height: 1em;
--_typography---h1--font-weight: var(--loam---web-library_typography--restart---h1--font-weight);
--_typography---paragraph-medium--line-height: var(--loam---web-library_typography--restart---paragraph-medium--line-height);
--_typography---h2--line-height: var(--loam---web-library_typography--restart---h2--line-height);
--_typography---h2--font-weight: var(--loam---web-library_typography--restart---h2--font-weight);
--_typography---paragraph-regular--line-height: var(--loam---web-library_typography--restart---paragraph-regular--line-height);
--_typography---h3--font: var(--_typography---fonts--primary-font);
--_typography---h3--line-height: var(--loam---web-library_typography--restart---h3--line-height);
--_typography---h3--font-weight: var(--loam---web-library_typography--restart---h3--font-weight);
--_typography---paragraph-small--line-height: var(--loam---web-library_typography--restart---paragraph-small--line-height);
--_typography---paragraph-large--line-height: var(--loam---web-library_typography--restart---paragraph-large--line-height);
--fonts--body-font-family: Inter,sans-serif;
--_typography---h1--font: var(--_typography---fonts--primary-font);
--_typography---h1--line-height: var(--loam---web-library_typography--restart---h1--line-height);
--loam---web-library_components---input--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_components---input--font-weight: 400;
--loam---web-library_components---input--line-height: 1.5em;
--loam---web-library_components---input-label--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_components---input-label--font-weight: 500;
--loam---web-library_components---input-label--line-height: 1em;
--heading-h0--font-weight: 600px;
--heading-–-h1--font-weight: 0px;
--loam---web-library_typography---h1--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---h1--font-weight: 600;
--loam---web-library_typography---h1--line-height: 1;
--loam---web-library_typography---h2--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---h2--font-weight: 600;
--loam---web-library_typography---h2--line-height: 1.1;
--loam---web-library_typography---h3--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---h3--font-weight: 600;
--loam---web-library_typography---h3--line-height: 1.2;
--loam---web-library_typography---h4--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---h4--font-weight: 600;
--loam---web-library_typography---h4--line-height: 1.4;
--loam---web-library_typography---h5--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---h5--font-weight: 600;
--loam---web-library_typography---h5--line-height: 1.4;
--loam---web-library_typography---h6--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---h6--font-weight: 600;
--loam---web-library_typography---h6--line-height: 1.4;
--loam---web-library_typography---paragraph-xl--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---paragraph-xl--font-weight: 400;
--loam---web-library_typography---paragraph-xl--line-height: 1.4;
--loam---web-library_typography---paragraph-lg--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---paragraph-lg--font-weight: 400;
--loam---web-library_typography---paragraph-lg--line-height: 1.5;
--loam---web-library_typography---paragraph-body--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---paragraph-body--font-weight: 400;
--loam---web-library_typography---paragraph-body--line-height: 1.6;
--loam---web-library_typography---paragraph-sm--font: var(--loam---web-library_typography---fonts--primary-font);
--loam---web-library_typography---paragraph-sm--font-weight: 400;
--loam---web-library_typography---paragraph-sm--line-height: 1.5;
--heading-–-h2--font-weight: 0px;
--heading-–-h3--font-weight: 0px;
--heading-–-h4--font-weight: 0px;
--loam---web-library_typography-v2---h1--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---h1--font-weight-2: 600;
--loam---web-library_typography-v2---h1--line-height-2: 1;
--loam---web-library_typography-v2---h2--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---h2--font-weight-2: 600;
--loam---web-library_typography-v2---h2--line-height-2: 1.1;
--loam---web-library_typography-v2---h3--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---h3--font-weight-2: 600;
--loam---web-library_typography-v2---h3--line-height-2: 1.2;
--loam---web-library_typography-v2---h4--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---h4--font-weight-2: 600;
--loam---web-library_typography-v2---h4--line-height-2: 1.4;
--loam---web-library_typography-v2---h5--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---h5--font-weight-2: 600;
--loam---web-library_typography-v2---h5--line-height-2: 1.4;
--loam---web-library_typography-v2---h6--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---h6--font-weight-2: 600;
--loam---web-library_typography-v2---h6--line-height-2: 1.4;
--loam---web-library_typography-v2---paragraph-xl--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---paragraph-xl--font-weight-2: 400;
--loam---web-library_typography-v2---paragraph-xl--line-height-2: 1.4;
--loam---web-library_typography-v2---paragraph-lg--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---paragraph-lg--font-weight-2: 400;
--loam---web-library_typography-v2---paragraph-lg--line-height-2: 1.5;
--loam---web-library_typography-v2---paragraph-body--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---paragraph-body--font-weight-2: 400;
--loam---web-library_typography-v2---paragraph-body--line-height-2: 1.6;
--loam---web-library_typography-v2---paragraph-sm--font-2: var(--loam---web-library_typography-v2---fonts--primary-font-2);
--loam---web-library_typography-v2---paragraph-sm--font-weight-2: 400;
--loam---web-library_typography-v2---paragraph-sm--line-height-2: 1.5;
--loam---web-library_typography-v2---eyebrow--font-2: var(--loam---web-library_typography-v2---fonts--secondary-font-2);
--loam---web-library_typography-v2---eyebrow--font-weight-2: 500;
--loam---web-library_typography-v2---eyebrow--line-height-2: 1.2;
--loam---web-library_typography--restart---h1--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---h1--font-weight: 575;
--loam---web-library_typography--restart---h1--line-height: 1;
--loam---web-library_typography--restart---h2--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---h2--font-weight: 500;
--loam---web-library_typography--restart---h2--line-height: 1;
--loam---web-library_typography--restart---h3--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---h3--font-weight: 500;
--loam---web-library_typography--restart---h3--line-height: 1;
--loam---web-library_typography--restart---h4--font-3: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---h4--font-weight-3: 600;
--loam---web-library_typography--restart---h4--line-height-3: 1.4;
--loam---web-library_typography--restart---h5--font-3: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---h5--font-weight-3: 600;
--loam---web-library_typography--restart---h5--line-height-3: 1.4;
--loam---web-library_typography--restart---h6--font-3: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---h6--font-weight-3: 600;
--loam---web-library_typography--restart---h6--line-height-3: 1.4;
--loam---web-library_typography--restart---paragraph-xl--font-3: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---paragraph-xl--font-weight-3: 400;
--loam---web-library_typography--restart---paragraph-xl--line-height-3: 1.4;
--loam---web-library_typography--restart---paragraph-large--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---paragraph-large--font-weight: 400;
--loam---web-library_typography--restart---paragraph-large--line-height: 1.3;
--loam---web-library_typography--restart---paragraph-medium--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---paragraph-medium--font-weight: 400;
--loam---web-library_typography--restart---paragraph-medium--line-height: 1.25;
--loam---web-library_typography--restart---paragraph-regular--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---paragraph-regular--font-weight: 400;
--loam---web-library_typography--restart---paragraph-regular--line-height: 1.4;
--loam---web-library_typography--restart---paragraph-small--font: var(--loam---web-library_typography--restart---fonts--primary-font);
--loam---web-library_typography--restart---paragraph-small--font-weight: 400;
--loam---web-library_typography--restart---paragraph-small--line-height: 1.3;
--loam---web-library_typography--restart---eyebrow--font-3: var(--loam---web-library_typography--restart---fonts--secondary-font);
--loam---web-library_typography--restart---eyebrow--font-weight-3: 500;
--loam---web-library_typography--restart---eyebrow--line-height-3: 1.2;
--_typography---h2--font: var(--_typography---fonts--primary-font);
--_typography---h4--font: var(--_typography---fonts--primary-font);
--_typography---h4--font-weight: 0;
--_typography---h4--line-height: 0;
--_typography---h5--font: var(--_typography---fonts--primary-font);
--_typography---h5--font-weight: 0;
--_typography---h5--line-height: 0;
--_typography---h6--font: var(--_typography---fonts--primary-font);
--_typography---h6--font-weight: 0;
--_typography---h6--line-height: 0;
--_typography---paragraph-large--font: var(--_typography---fonts--primary-font);
--_typography---paragraph-large--font-weight: var(--loam---web-library_typography--restart---paragraph-large--font-weight);
--_typography---paragraph-medium--font: var(--_typography---fonts--primary-font);
--_typography---paragraph-medium--font-weight: var(--loam---web-library_typography--restart---paragraph-medium--font-weight);
--_typography---paragraph-regular--font: var(--_typography---fonts--primary-font);
--_typography---paragraph-regular--font-weight: var(--loam---web-library_typography--restart---paragraph-regular--font-weight);
--_typography---paragraph-small--font: var(--_typography---fonts--primary-font);
--_typography---paragraph-small--font-weight: var(--loam---web-library_typography--restart---paragraph-small--font-weight);
```

### Radii

```css
--radius--small: .5rem;
--radius--medium: 1.5rem;
--radius--large: 2.5rem;
--_layout---radius--large: var(--loam---web-library_layout--restart---radius--large);
--_layout---radius--regular: var(--loam---web-library_layout--restart---radius--regular);
--_layout---radius--medium: var(--loam---web-library_layout--restart---radius--medium);
--_layout---radius--small: var(--loam---web-library_layout--restart---radius--small);
--loam---web-library_layout--restart---radius--large: 3rem;
--loam---web-library_layout--restart---radius--medium: 2rem;
--loam---web-library_layout--restart---radius--regular: 1.5rem;
--loam---web-library_layout--restart---radius--small: .75rem;
```

### Other

```css
--loam---web-library_swatches---neutrals--black: var(--loam---web-library_swatches---oat--500);
--loam---web-library_swatches---neutrals--white: var(--loam---web-library_swatches---oat--100);
--loam---web-library_swatches---blueberry--400: #3859f9;
--loam---web-library_swatches---lemon--300: #fcbe11;
--loam---web-library_swatches---dragonfruit--400: #cc089e;
--loam---web-library_components---container--max-width: calc(var(--loam---web-library_layout---fluid--max)*1rem);
--paragraph--default: 1rem;
--archive--medium-purple<deleted|variable-7fcb262b>: #9170e6;
--archive--slate-grey<deleted|variable-1ed44f93>: #676d7e;
--archive--alice-blue<deleted|variable-4b33b3bb>: #f3f7fe;
--white<deleted|variable-d7626ba4>: white;
--archive--dark-grey<deleted|variable-eb42266a>: #a0a0a0;
--_theme--chips---background: var(--_swatches---color--blueberry-900);
--loam---web-library_swatches---lime--300: #cbd810;
--loam---web-library_terra-swatches---lime--lime-200: #eef773;
--loam---web-library_swatches---oat--500: #000;
--paragraph--small: .875rem;
--loam---web-library_swatches---oat--400: #7b7974;
--loam---web-library_swatches---oat--300: #d1cdc7;
--paragraph--large: 1.25rem;
--loam---web-library_swatches---oat--200: #f4f3f0;
--loam---web-library_swatches---lime--200: #eef673;
--loam---web-library_swatches---oat--100: #fefdfb;
--loam---web-library_swatches---ube--400: #6d4cd6;
--_states---off: 0;
--_states---on: 1;
--loam---web-library_swatches---slushie--300: #3bd3fd;
--loam---web-library_terra-swatches---oat--oat-200: #f4f3f0;
--loam---web-library_swatches---ube--200: #c8bbfb;
--loam---web-library_swatches---slushie--500: #002833;
--loam---web-library_swatches---lemon--500: #372100;
--loam---web-library_swatches---dragonfruit--500: #45012e;
--loam---web-library_swatches---blueberry--200: #bedffd;
--loam---web-library_swatches---dragonfruit--200: #f8b9e3;
--loam---web-library_swatches---blueberry--300: #429dff;
--loam---web-library_swatches---blueberry--100: aliceblue;
--loam---web-library_swatches---lemon--200: #fae188;
--loam---web-library_swatches---ube--100: #f5f3ff;
--loam---web-library_swatches---tangerine--300: #ff7614;
--loam---web-library_terra-swatches---oat--oat-400: #7b7974;
--loam---web-library_swatches---slushie--400: #008aad;
--loam---web-library_swatches---pomegranate--500: #390307;
--loam---web-library_terra-swatches---oat--oat-100: #fefdfb;
--loam---web-library_terra-swatches---slushie--slushie-400: #008bad;
--_terra--swatches-remove---oat--oat-200<deleted|variable-e3420190-630a-e3ca-0fbd-a4b37ecb51e1>: #f4f3f0;
--_layout---section-vertical--regular: var(--loam---web-library_layout--restart---section-vertical--regular);
--_layout---section-vertical--small: var(--loam---web-library_layout--restart---section-vertical--small);
--_layout---section-vertical--medium: var(--loam---web-library_layout--restart---section-vertical--medium);
--loam---web-library_terra-swatches---oat--oat-300: #d1cdc7;
--loam---web-library_terra-swatches---oat--oat-500: #1b1a18;
--_terra--swatches-remove---pomegranate--pomegranate-500: #3a0308;
--loam---web-library_swatches---ube--300: #a07bf9;
--loam---web-library_layout--restart---section-vertical--large: 9rem;
--_layout---section-vertical--large: var(--loam---web-library_layout--restart---section-vertical--large);
--loam---web-library_terra-swatches---blueberry--blueberry-500: #001433;
--loam---web-library_layout--restart---section-vertical--medium: 6rem;
--loam---web-library_terra-swatches---blueberry--blueberry-400: #395afa;
--loam---web-library_terra-swatches---blueberry--blueberry-300: #429eff;
--loam---web-library_terra-swatches---blueberry--blueberry-200: #bedffe;
--loam---web-library_terra-swatches---blueberry--blueberry-100: aliceblue;
--loam---web-library_terra-swatches---slushie--slushie-500: #002833;
--loam---web-library_layout--restart---section-vertical--regular: 4rem;
--loam---web-library_terra-swatches---slushie--slushie-300: #3bd3fd;
--loam---web-library_terra-swatches---slushie--slushie-200: #aaebfd;
--loam---web-library_terra-swatches---slushie--slushie-100: #f0fcff;
--loam---web-library_terra-swatches---lime--lime-500: #102b03;
--loam---web-library_layout--restart---section-vertical--small: 3rem;
--loam---web-library_terra-swatches---lime--lime-400: olive;
--loam---web-library_terra-swatches---lime--lime-300: #cbd810;
--loam---web-library_terra-swatches---lime--lime-100: #fcfee2;
--loam---web-library_terra-swatches---lemon--lemon-500: #372201;
--_layout---section-horizontal--large: var(--loam---web-library_layout--restart---section-horizontal--large);
--loam---web-library_terra-swatches---lemon--lemon-400: #9e5802;
--loam---web-library_layout--restart---section-horizontal--large: 6rem;
--_layout---section-horizontal--medium: var(--loam---web-library_layout--restart---section-horizontal--medium);
--loam---web-library_terra-swatches---lemon--lemon-300: #fdbe11;
--loam---web-library_layout--restart---section-horizontal--medium: 4rem;
--_layout---section-horizontal--regular: var(--loam---web-library_layout--restart---section-horizontal--regular);
--loam---web-library_terra-swatches---lemon--lemon-200: #fbe189;
--loam---web-library_layout--restart---section-horizontal--regular: 3rem;
--_layout---section-horizontal--small: var(--loam---web-library_layout--restart---section-vertical--small);
--loam---web-library_terra-swatches---lemon--lemon-100: #fefae8;
--loam---web-library_layout--restart---section-horizontal--small: 2rem;
--loam---web-library_layout---fluid--max: 90;
--loam---web-library_terra-swatches---tangerine--tangerine-500: #381005;
--loam---web-library_terra-swatches---tangerine--tangerine-400: #b53d0a;
--loam---web-library_terra-swatches---tangerine--tangerine-300: #ff7714;
--loam---web-library_terra-swatches---tangerine--tangerine-200: #fcc9ab;
--loam---web-library_terra-swatches---tangerine--tangerine-100: #fff3ed;
--loam---web-library_layout---fluid--min: 20;
--loam---web-library_terra-swatches---pomegranate--pomegranate-500: #3a0308;
--loam---web-library_terra-swatches---pomegranate--pomegranate-400: #c22e3d;
--loam---web-library_terra-swatches---pomegranate--pomegranate-300: #fb4450;
--loam---web-library_terra-swatches---pomegranate--pomegranate-200: #fcbabe;
--loam---web-library_terra-swatches---pomegranate--pomegranate-100: #fff1f2;
--loam---web-library_terra-swatches---dragonfruit--dragonfruit-500: #46022f;
--loam---web-library_terra-swatches---dragonfruit--dragonfruit-400: #cc089e;
--loam---web-library_terra-swatches---dragonfruit--dragonfruit-300: #ff70d2;
--loam---web-library_terra-swatches---dragonfruit--dragonfruit-200: #f8b9e4;
--loam---web-library_terra-swatches---dragonfruit--dragonfruit-100: #fff0fa;
--loam---web-library_terra-swatches---ube--ube-500: #160038;
--loam---web-library_terra-swatches---ube--ube-400: #6d4cd6;
--loam---web-library_terra-swatches---ube--ube-300: #a17bf9;
--loam---web-library_terra-swatches---ube--ube-200: #c8bbfb;
--loam---web-library_terra-swatches---ube--ube-100: #f5f3ff;
--loam---web-library_swatches---blueberry--500: #001433;
--loam---web-library_swatches---dragonfruit--100: #fff0fa;
--loam---web-library_swatches---dragonfruit--300: #ff70d1;
--loam---web-library_swatches---lemon--100: #fefae8;
--loam---web-library_swatches---lemon--400: #9e5801;
--loam---web-library_swatches---lime--100: #fcfee2;
--loam---web-library_swatches---lime--400: #7f7f00;
--loam---web-library_swatches---lime--500: #102b02;
--loam---web-library_swatches---pomegranate--100: #fff1f2;
--loam---web-library_swatches---pomegranate--200: #fcbabe;
--loam---web-library_swatches---pomegranate--300: #fb4450;
--loam---web-library_swatches---pomegranate--400: #c22e3d;
--loam---web-library_swatches---slushie--100: #f0fcff;
--loam---web-library_swatches---slushie--200: #aaeafc;
--loam---web-library_swatches---tangerine--100: #fff3ed;
--loam---web-library_swatches---tangerine--200: #fcc9aa;
--loam---web-library_swatches---tangerine--400: #b53c09;
--loam---web-library_swatches---tangerine--500: #371005;
--loam---web-library_swatches---ube--500: #160038;
--_terra--swatches-remove---blueberry--blueberry-300<deleted|variable-03031faf-6fe2-2dad-f59a-4ef38e7303db>: #429eff;
--_terra--swatches-remove---tangerine--tangerine-300<deleted|variable-7c0326fd-c9f8-2d96-3b99-cfa68e943a61>: #ff7714;
--i: 0;
```

### Dependencies

```css
--loam---web-library_swatches---neutrals--black: --loam---web-library_swatches---oat--500;
--loam---web-library_swatches---neutrals--white: --loam---web-library_swatches---oat--100;
--loam---web-library---colors--primary-action: --loam---web-library_swatches---neutrals--black;
--loam---web-library_components---button--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library---colors--text: --loam---web-library_swatches---neutrals--black;
--loam---web-library_components---card--padding: --loam---web-library_components---card--padding-min-rem,--loam---web-library_components---card--padding-min-rem,--loam---web-library_components---card--padding-max-rem,--loam---web-library_components---card--padding-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_components---card--padding-max-rem,--loam---web-library_components---card--padding-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_components---card--padding-max-rem;
--loam---web-library_components---section--padding: --loam---web-library_components---section--padding-min-rem,--loam---web-library_components---section--padding-min-rem,--loam---web-library_components---section--padding-max-rem,--loam---web-library_components---section--padding-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_components---section--padding-max-rem,--loam---web-library_components---section--padding-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_components---section--padding-max-rem;
--loam---web-library---colors--background: --loam---web-library_swatches---neutrals--white;
--loam---web-library_components---container--max-width: --loam---web-library_layout---fluid--max;
--loam---web-library_typography---eyebrow--font: --loam---web-library_typography---fonts--secondary-font;
--loam---web-library_typography---eyebrow--font-size: --loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_typography---eyebrow--font-size-max-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---eyebrow--font-size-max-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---eyebrow--font-size-max-rem;
--fonts--body-font: --fonts--primary-font-family;
--fonts--heading-font: --fonts--primary-font-family;
--color--clay-black<deleted|variable-26800bf5>: --_swatches---color--black;
--_theme--chips---background: --_swatches---color--blueberry-900;
--_theme--chips---text: --_swatches---color--white;
--_typography---paragraph-regular--font-size: --loam---web-library_typography--restart---paragraph-regular--font-size;
--_theme--terra-card---foreground: --loam---web-library_terra-swatches---oat--oat-400;
--_theme--terra-card---text-primary: --loam---web-library_terra-swatches---oat--oat-500;
--_typography---paragraph-medium--font-size: --loam---web-library_typography--restart---paragraph-medium--font-size;
--_swatches---color--grey-border<deleted|variable-21448b64-1391-d1a2-0faa-3eb7fb0cf75f>: --_swatches---color--grey-200;
--layout--section-padding-lg: --spacing--6rem;
--layout--section-padding-md: --spacing--4rem;
--layout--section-padding-sm: --spacing--3rem;
--layout--section-padding-xs: --spacing--3rem;
--layout--section-padding-xl: --spacing--8rem;
--form--gap: --spacing--1-5rem;
--loam---web-library---colors--primary-accent: --loam---web-library_swatches---blueberry--400;
--_theme--pricing-cards---text: --_swatches---color--black;
--loam---web-library_border-radius---radius-xs: --loam---web-library_sizes---0-5rem;
--_layout---card--large: --loam---web-library_layout--restart---card--large;
--_typography---h1--font-size: --loam---web-library_typography--restart---h1--font-size;
--_typography---h1--font-weight: --loam---web-library_typography--restart---h1--font-weight;
--_typography---h1--letter-spacing: --loam---web-library_typography--restart---h1--letter-spacing;
--_typography---paragraph-medium--line-height: --loam---web-library_typography--restart---paragraph-medium--line-height;
--_typography---paragraph-medium--letter-spacing: --loam---web-library_typography--restart---paragraph-medium--letter-spacing;
--_layout---gap--medium: --loam---web-library_layout--restart---gap--medium;
--_layout---radius--large: --loam---web-library_layout--restart---radius--large;
--_theme--terra-card---background-one: --loam---web-library_terra-swatches---oat--oat-200;
--_layout---card--regular: --loam---web-library_layout--restart---card--regular;
--_layout---radius--regular: --loam---web-library_layout--restart---radius--regular;
--_layout---gap--small: --loam---web-library_layout--restart---gap--small;
--_typography---h2--font-size: --loam---web-library_typography--restart---h2--font-size;
--_typography---h2--line-height: --loam---web-library_typography--restart---h2--line-height;
--_typography---h2--font-weight: --loam---web-library_typography--restart---h2--font-weight;
--_typography---h2--letter-spacing: --loam---web-library_typography--restart---h2--letter-spacing;
--_layout---gap--regular: --loam---web-library_layout--restart---gap--regular;
--_theme--terra-card---text-secondary: --loam---web-library_terra-swatches---oat--oat-200;
--_theme--terra-card---background-two: --loam---web-library_terra-swatches---oat--oat-300;
--_typography---paragraph-regular--line-height: --loam---web-library_typography--restart---paragraph-regular--line-height;
--_typography---paragraph-regular--letter-spacing: --loam---web-library_typography--restart---paragraph-regular--letter-spacing;
--_typography---h3--font: --_typography---fonts--primary-font;
--_typography---h3--font-size: --loam---web-library_typography--restart---h3--font-size;
--_typography---h3--line-height: --loam---web-library_typography--restart---h3--line-height;
--_typography---h3--font-weight: --loam---web-library_typography--restart---h3--font-weight;
--_typography---h3--letter-spacing: --loam---web-library_typography---h3--letter-spacing;
--_layout---section-vertical--regular: --loam---web-library_layout--restart---section-vertical--regular;
--_layout---section-vertical--small: --loam---web-library_layout--restart---section-vertical--small;
--_layout---gap--large: --loam---web-library_layout--restart---gap--large;
--_layout---section-vertical--medium: --loam---web-library_layout--restart---section-vertical--medium;
--_layout---card--small: --loam---web-library_layout--restart---card--small;
--_typography---paragraph-small--font-size: --loam---web-library_typography--restart---paragraph-small--font-size;
--_typography---paragraph-small--line-height: --loam---web-library_typography--restart---paragraph-small--line-height;
--_typography---paragraph-small--letter-spacing: --loam---web-library_typography--restart---paragraph-small--letter-spacing;
--_layout---radius--medium: --loam---web-library_layout--restart---radius--medium;
--_layout---radius--small: --loam---web-library_layout--restart---radius--small;
--_layout---card--medium: --loam---web-library_layout--restart---card--medium;
--_typography---paragraph-large--font-size: --loam---web-library_typography--restart---paragraph-large--font-size;
--_typography---paragraph-large--line-height: --loam---web-library_typography--restart---paragraph-large--line-height;
--_typography---paragraph-large--letter-spacing: --loam---web-library_typography--restart---paragraph-large--letter-spacing;
--loam---web-library_border-radius---radius-sm: --loam---web-library_sizes---0-75rem;
--_typography---h1--font: --_typography---fonts--primary-font;
--_typography---h1--line-height: --loam---web-library_typography--restart---h1--line-height;
--_layout---section-vertical--large: --loam---web-library_layout--restart---section-vertical--large;
--loam---web-library_border-radius---radius-md: --loam---web-library_sizes---1rem;
--loam---web-library_border-radius---radius-lg: --loam---web-library_sizes---1-25rem;
--loam---web-library_border-radius---radius-xl: --loam---web-library_sizes---1-5rem;
--_layout---section-horizontal--large: --loam---web-library_layout--restart---section-horizontal--large;
--_layout---section-horizontal--medium: --loam---web-library_layout--restart---section-horizontal--medium;
--_layout---section-horizontal--regular: --loam---web-library_layout--restart---section-horizontal--regular;
--_layout---section-horizontal--small: --loam---web-library_layout--restart---section-vertical--small;
--_theme--terra-card---border: --loam---web-library_terra-swatches---oat--oat-200;
--loam---web-library_components---input--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_components---input-label--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h1--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h1--font-size: --loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_typography---h1--font-size-max-rem,--loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h1--font-size-max-rem,--loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h1--font-size-max-rem;
--loam---web-library_typography---h2--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h2--font-size: --loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_typography---h2--font-size-max-rem,--loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h2--font-size-max-rem,--loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h2--font-size-max-rem;
--loam---web-library_typography---h3--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h3--font-size: --loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_typography---h3--font-size-max-rem,--loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h3--font-size-max-rem,--loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h3--font-size-max-rem;
--loam---web-library_typography---h4--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h4--font-size: --loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_typography---h4--font-size-max-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h4--font-size-max-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h4--font-size-max-rem;
--loam---web-library_typography---h5--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h5--font-size: --loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_typography---h5--font-size-max-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h5--font-size-max-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h5--font-size-max-rem;
--loam---web-library_typography---h6--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---h6--font-size: --loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_typography---h6--font-size-max-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h6--font-size-max-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h6--font-size-max-rem;
--loam---web-library_typography---paragraph-xl--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---paragraph-xl--font-size: --loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_typography---paragraph-xl--font-size-max-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-xl--font-size-max-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-xl--font-size-max-rem;
--loam---web-library_typography---paragraph-lg--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---paragraph-lg--font-size: --loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_typography---paragraph-lg--font-size-max-rem,--loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-lg--font-size-max-rem,--loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-lg--font-size-max-rem;
--loam---web-library_typography---paragraph-body--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography---paragraph-body--font-size: --loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_typography---paragraph-body--font-size-max-rem,--loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-body--font-size-max-rem,--loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-body--font-size-max-rem;
--loam---web-library_typography---paragraph-sm--font: --loam---web-library_typography---fonts--primary-font;
--loam---web-library_typography-v2---h1--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---h1--font-size-2: --loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_typography---h1--font-size-max-rem,--loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h1--font-size-max-rem,--loam---web-library_typography---h1--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h1--font-size-max-rem;
--loam---web-library_typography-v2---h2--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---h2--font-size-2: --loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_typography---h2--font-size-max-rem,--loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h2--font-size-max-rem,--loam---web-library_typography---h2--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h2--font-size-max-rem;
--loam---web-library_typography-v2---h3--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---h3--font-size-2: --loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_typography---h3--font-size-max-rem,--loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h3--font-size-max-rem,--loam---web-library_typography---h3--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h3--font-size-max-rem;
--loam---web-library_typography-v2---h4--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---h4--font-size-2: --loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_typography---h4--font-size-max-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h4--font-size-max-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h4--font-size-max-rem;
--loam---web-library_typography-v2---h5--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---h5--font-size-2: --loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_typography---h5--font-size-max-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h5--font-size-max-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h5--font-size-max-rem;
--loam---web-library_typography-v2---h6--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---h6--font-size-2: --loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_typography---h6--font-size-max-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h6--font-size-max-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h6--font-size-max-rem;
--loam---web-library_typography-v2---paragraph-xl--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---paragraph-xl--font-size-2: --loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_typography---paragraph-xl--font-size-max-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-xl--font-size-max-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-xl--font-size-max-rem;
--loam---web-library_typography-v2---paragraph-lg--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---paragraph-lg--font-size-2: --loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_typography---paragraph-lg--font-size-max-rem,--loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-lg--font-size-max-rem,--loam---web-library_typography---paragraph-lg--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-lg--font-size-max-rem;
--loam---web-library_typography-v2---paragraph-body--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---paragraph-body--font-size-2: --loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_typography---paragraph-body--font-size-max-rem,--loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-body--font-size-max-rem,--loam---web-library_typography---paragraph-body--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-body--font-size-max-rem;
--loam---web-library_typography-v2---paragraph-sm--font-2: --loam---web-library_typography-v2---fonts--primary-font-2;
--loam---web-library_typography-v2---eyebrow--font-2: --loam---web-library_typography-v2---fonts--secondary-font-2;
--loam---web-library_typography-v2---eyebrow--font-size-2: --loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_typography---eyebrow--font-size-max-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---eyebrow--font-size-max-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---eyebrow--font-size-max-rem;
--loam---web-library_typography--restart---h1--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---h2--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---h3--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---h4--font-3: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---h4--font-size-3: --loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_typography---h4--font-size-max-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h4--font-size-max-rem,--loam---web-library_typography---h4--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h4--font-size-max-rem;
--loam---web-library_typography--restart---h5--font-3: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---h5--font-size-3: --loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_typography---h5--font-size-max-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h5--font-size-max-rem,--loam---web-library_typography---h5--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h5--font-size-max-rem;
--loam---web-library_typography--restart---h6--font-3: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---h6--font-size-3: --loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_typography---h6--font-size-max-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h6--font-size-max-rem,--loam---web-library_typography---h6--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---h6--font-size-max-rem;
--loam---web-library_typography--restart---paragraph-xl--font-3: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---paragraph-xl--font-size-3: --loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_typography---paragraph-xl--font-size-max-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-xl--font-size-max-rem,--loam---web-library_typography---paragraph-xl--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---paragraph-xl--font-size-max-rem;
--loam---web-library_typography--restart---paragraph-large--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---paragraph-medium--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---paragraph-regular--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---paragraph-small--font: --loam---web-library_typography--restart---fonts--primary-font;
--loam---web-library_typography--restart---eyebrow--font-3: --loam---web-library_typography--restart---fonts--secondary-font;
--loam---web-library_typography--restart---eyebrow--font-size-3: --loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_typography---eyebrow--font-size-max-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_layout---fluid--min,--loam---web-library_typography---eyebrow--font-size-max-rem,--loam---web-library_typography---eyebrow--font-size-min-rem,--loam---web-library_layout---fluid--max,--loam---web-library_layout---fluid--min,--loam---web-library_typography---eyebrow--font-size-max-rem;
--_typography---h2--font: --_typography---fonts--primary-font;
--_typography---h4--font: --_typography---fonts--primary-font;
--_typography---h5--font: --_typography---fonts--primary-font;
--_typography---h6--font: --_typography---fonts--primary-font;
--_typography---paragraph-large--font: --_typography---fonts--primary-font;
--_typography---paragraph-large--font-weight: --loam---web-library_typography--restart---paragraph-large--font-weight;
--_typography---paragraph-medium--font: --_typography---fonts--primary-font;
--_typography---paragraph-medium--font-weight: --loam---web-library_typography--restart---paragraph-medium--font-weight;
--_typography---paragraph-regular--font: --_typography---fonts--primary-font;
--_typography---paragraph-regular--font-weight: --loam---web-library_typography--restart---paragraph-regular--font-weight;
--_typography---paragraph-small--font: --_typography---fonts--primary-font;
--_typography---paragraph-small--font-weight: --loam---web-library_typography--restart---paragraph-small--font-weight;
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
| sm | 479px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 990px | max-width |
| lg | 991px | max-width |
| 1150px | 1150px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.1s`, `0.25s`, `0.4s`, `0.5s`, `0.15s`, `0.2s`, `0.55s`

### Common Transitions

```css
transition: all;
transition: box-shadow 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
transition: background-color 0.1s ease-in-out;
transition: border-color 0.25s ease-out, background-color 0.25s ease-out;
transition: background-color 0.3s cubic-bezier(0.075, 0.82, 0.165, 1);
transition: background-color 0.25s cubic-bezier(0.075, 0.82, 0.165, 1);
transition: transform 0.3s ease-out;
transition: transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
transition: opacity 0.3s;
transition: box-shadow 0.5s cubic-bezier(0.19, 1, 0.22, 1);
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**load**
```css
@keyframes load {
  100% { background-position: -100% 0px; }
}
```

**marquee**
```css
@keyframes marquee {
  100% { transform: translateX(-50%); }
}
```

**fadein**
```css
@keyframes fadein {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**marquee-up**
```css
@keyframes marquee-up {
  0% { transform: translateY(0%); }
  100% { transform: translateY(-400%); }
}
```

**marquee-down**
```css
@keyframes marquee-down {
  0% { transform: translateY(0%); }
  100% { transform: translateY(400%); }
}
```

**bouncy**
```css
@keyframes bouncy {
  0% { transform: rotateZ(0deg); }
  50% { transform: rotateZ(-4deg); }
  100% { transform: rotateZ(0deg); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (89 instances)

```css
.button {
  background-color: rgb(244, 243, 240);
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 500;
  padding-top: 10px;
  padding-right: 16px;
  border-radius: 12px;
}
```

### Cards (128 instances)

```css
.card {
  background-color: rgb(254, 253, 251);
  border-radius: 18px;
  box-shadow: rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset;
  padding-top: 16px;
  padding-right: 20px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(27, 26, 24);
  border-color: rgb(209, 205, 199);
  border-radius: 20px;
  font-size: 16px;
  padding-top: 11.2px;
  padding-right: 16px;
}
```

### Links (276 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (1578 instances)

```css
.navigatio {
  background-color: rgb(244, 243, 240);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 100px inset;
}
```

### Footer (113 instances)

```css
.foote {
  background-color: rgb(255, 255, 255);
  color: rgb(85, 83, 78);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Modals (6 instances)

```css
.modal {
  background-color: rgba(0, 0, 0, 0.25);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (28 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

### Badges (36 instances)

```css
.badge {
  background-color: rgb(190, 223, 254);
  color: rgb(121, 117, 109);
  font-size: 12px;
  font-weight: 600;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Avatars (1 instances)

```css
.avatar {
  border-radius: 16px;
}
```

### Tabs (38 instances)

```css
.tab {
  background-color: rgb(244, 243, 240);
  color: rgb(27, 26, 24);
  font-size: 16px;
  font-weight: 500;
  padding-top: 10px;
  padding-right: 16px;
  border-color: rgb(0, 0, 0);
  border-radius: 12px;
}
```

### Tooltips (1 instances)

```css
.tooltip {
  background-color: rgba(208, 208, 208, 0.12);
  color: rgb(254, 253, 251);
  font-size: 16px;
  border-radius: 12px;
  padding-top: 0px;
  padding-right: 10px;
  box-shadow: rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset;
}
```

### ProgressBars (1 instances)

```css
.progressBar {
  background-color: rgb(255, 255, 255);
  color: rgb(254, 253, 251);
  border-radius: 0px;
  font-size: 16px;
}
```

### Switches (4 instances)

```css
.switche {
  background-color: rgb(254, 253, 251);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 6.4px 6.4px 6.4px 6.4px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 12.8px;
  font-weight: 400;
```

### Button — 6 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgb(218, 212, 200);
  color: rgb(0, 0, 0);
  padding: 8px 16px 8px 16px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 13.92px;
  font-weight: 500;
```

**Variant 2** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 8px 16px 8px 16px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 13.92px;
  font-weight: 500;
```

### Link — 7 instances, 2 variants

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 16px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (2 instances)

```css
  background: rgb(245, 243, 255);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

### Button — 5 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(254, 253, 251);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(254, 253, 251);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 20, 51);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 20, 51);
  font-size: 16px;
  font-weight: 400;
```

### Button — 8 instances, 4 variants

**Variant 1** (2 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 9px 18px 9px 18px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 18px;
  font-weight: 500;
```

**Variant 2** (1 instance)

```css
  background: rgb(203, 216, 16);
  color: rgb(0, 0, 0);
  padding: 9px 18px 9px 18px;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 18px;
  font-weight: 500;
```

**Variant 3** (2 instances)

```css
  background: rgb(57, 90, 250);
  color: rgb(255, 255, 255);
  padding: 8px 16px 8px 16px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 500;
```

**Variant 4** (3 instances)

```css
  background: rgb(181, 61, 10);
  color: rgb(255, 255, 255);
  padding: 8px 16px 8px 16px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 500;
```

### Card — 30 instances, 1 variant

**Variant 1** (30 instances)

```css
  background: rgb(254, 253, 251);
  color: rgb(0, 0, 0);
  padding: 16px 20px 16px 20px;
  border-radius: 18px;
  border: 1px 0px solid none rgb(255, 255, 255) rgb(0, 0, 0) rgba(123, 121, 116, 0.15);
  font-size: 16px;
  font-weight: 400;
```

### Card — 30 instances, 1 variant

**Variant 1** (30 instances)

```css
  background: rgb(254, 253, 251);
  color: rgb(0, 0, 0);
  padding: 16px 20px 16px 20px;
  border-radius: 18px;
  border: 1px 0px solid none rgb(255, 255, 255) rgb(0, 0, 0) rgba(123, 121, 116, 0.15);
  font-size: 16px;
  font-weight: 400;
```

### Button — 38 instances, 1 variant

**Variant 1** (38 instances)

```css
  background: rgb(244, 243, 240);
  color: rgb(27, 26, 24);
  padding: 10px 16px 10px 16px;
  border-radius: 12px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 500;
```

### Card — 7 instances, 1 variant

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(27, 26, 24);
  padding: 11.2px 16px 16px 16px;
  border-radius: 20px;
  border: 0px none rgb(209, 205, 199);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(244, 243, 240);
  color: rgb(0, 0, 0);
  padding: 11.2px 11.2px 11.2px 11.2px;
  border-radius: 0px;
  border: 0px none rgb(244, 243, 240) rgb(0, 0, 0) rgba(209, 205, 199, 0.3);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 11.2px 11.2px 11.2px 11.2px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(27, 26, 24);
  color: rgb(254, 253, 251);
  padding: 0px 0px 0px 0px;
  border-radius: 12px;
  border: 0px none rgb(254, 253, 251);
  font-size: 16px;
  font-weight: 400;
```

### Link — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgb(244, 243, 240);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(244, 243, 240);
  color: rgb(254, 253, 251);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px none rgb(254, 253, 251);
  font-size: 16px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 24px 24px 24px 24px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Link — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(252, 186, 190);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 24px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**79 grid containers** and **1114 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1184px | 0px |
| 100% | 0px |
| 1280px | 0px |
| 720px | 0px |
| 640px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 36x |
| 2-column | 19x |
| 3-column | 15x |
| 4-column | 6x |
| 6-column | 1x |
| 9-column | 1x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 120.875px 120.891px 120.891px 120.891px 120.891px 120.891px 120.891px 120.891px 120.875px;
gap: 16px;
grid-template-columns: 608px 608px;
grid-template-columns: 608px 608px;
grid-template-columns: 608px 608px;
grid-template-columns: 608px 608px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 609x |
| column/nowrap | 505x |

**Gap values:** `1.6px`, `10.08px`, `10px`, `12.8px`, `12px`, `14px`, `14px 6.4px`, `16px`, `16px 32px`, `2.4px`, `20px`, `24px`, `24px 40px`, `3.2px`, `32px`, `4.8px`, `48px`, `4px`, `5.6px`, `6.08px`, `6.4px normal`, `6.96px`, `64px`, `80px`, `8px`, `9px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 13.92px | Yes | 0 | No | 11445px |
| tablet (768px) | 16px | Yes | 4 | No | 12377px |
| desktop (1280px) | 16px | Yes | 4 | No | 9639px |
| wide (1920px) | 16px | Yes | 4 | No | 10353px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Body font size: `13.92px` → `16px`
- H1 size: `36.8px` → `64px`
- Max grid columns: `0` → `4`
- Page height: `11445px` → `12377px`

**768px → 1280px** (tablet → desktop):
- H1 size: `64px` → `88px`
- Page height: `12377px` → `9639px`

**1280px → 1920px** (desktop → wide):
- Page height: `9639px` → `10353px`

## Interaction States

### Button States

**"⌘K"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"Get a demo"**
```css
/* Hover */
background-color: rgb(243, 242, 237) → rgb(221, 215, 204);
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) none 0px;
```
```css
/* Focus */
background-color: rgb(243, 242, 237) → rgb(218, 212, 200);
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) dashed 2px;
```

**"Start free trial"**
```css
/* Hover */
background-color: rgb(0, 0, 0) → rgb(35, 38, 46);
outline: rgb(255, 255, 255) none 3px → rgb(255, 255, 255) none 0px;
```
```css
/* Focus */
background-color: rgb(0, 0, 0) → rgb(40, 44, 53);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) dashed 2px;
```

### Link Hover

```css
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) none 0px;
```

### Input Focus

```css
outline: rgb(27, 26, 24) none 3px → rgb(85, 85, 85) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 78/100 (Grade: C)**

| Category | Score |
|----------|-------|
| Color Discipline | 80/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Well-defined spacing scale, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 78 !important rules — prefer specificity over overrides
- 85% of CSS is unused — consider purging
- 14952 duplicate CSS declarations

## Gradients

**21 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | 270deg | 2 | brand |
| linear | 270deg | 2 | brand |
| linear | 270deg | 2 | brand |
| linear | 270deg | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | — | 2 | brand |
| linear | 90deg | 2 | brand |

```css
background: linear-gradient(rgb(244, 243, 240), rgb(244, 243, 240));
background: linear-gradient(rgba(0, 0, 0, 0) 14%, rgba(0, 0, 0, 0.45) 77%);
background: linear-gradient(rgba(255, 255, 255, 0), rgb(255, 255, 255));
background: linear-gradient(270deg, rgb(244, 243, 240), rgba(244, 243, 240, 0));
background: linear-gradient(270deg, rgba(244, 243, 240, 0), rgb(244, 243, 240));
```

## Z-Index Map

**12 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,2147483647 | div.n.a.v.2._.w.r.a.p. .c.l.-.n.a.v.-.f.i.x.e.d, div.n.a.v.-.w.r.a.p, div |
| dropdown | 100,100 | div.l.o.g.o._.c.u.r.s.o.r, div.u.-.h.i.d.e.-.l.i.v.e, div.u.-.h.i.d.e.-.l.i.v.e |
| sticky | 10,99 | div.h.o.m.e.-.h.e.r.o._.i.n.t.r.o, div.v.i.d.e.o.-.b.g._.p.o.s.t.e.r. .c.c.-.h.e.r.o, div.h.o.m.e.-.f.l.o.w._.s.h.a.d.e. .c.c.-.r.i.g.h.t |
| base | 0,5 | section.n.a.v._._.s.e.c.t.i.o.n.-.-.m.a.i.n, section.n.a.v._._.s.e.c.t.i.o.n.-.-.m.a.i.n, section.n.a.v._._.s.e.c.t.i.o.n.-.-.m.a.i.n |

**Issues:**
- [object Object]

## SVG Icons

**13 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 4 |
| sm | 5 |
| md | 4 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| webflow-icons | self-hosted | 400 | normal |
| Canela Web | self-hosted | 300, 400 | normal, italic |
| Roobert | self-hosted | 400, 500, 600 | italic, normal |
| Canela | self-hosted | 100 | italic |
| Roobertvf old | self-hosted | 300 900 | normal |
| Roobertvf | self-hosted | 300 900 | normal, italic |
| Inter | self-hosted | 400, 500, 600, 700 | normal |
| Roobert mono | self-hosted | 300 900 | normal |
| Space Mono | google-fonts | 300, 400, 500, 600, 700 | normal |
| Phosphor | self-hosted | normal | normal |
| Phosphor-Fill | self-hosted | normal | normal |
| Phosphor-Bold | self-hosted | normal | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 122 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 25 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 10 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 4 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (65x), 21:9 (23x), 4:3 (8x), 2.89:1 (6x), 2.58:1 (3x), 3.63:1 (3x), 4.03:1 (3x), 4.39:1 (3x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-out** (39 uses) — `cubic-bezier(0.165, 0.84, 0.44, 1)`, `cubic-bezier(0.075, 0.82, 0.165, 1)`, `cubic-bezier(0.19, 1, 0.22, 1)`
- **ease-in-out** (72 uses) — `ease`
- **linear** (3 uses) — `linear`
- **custom** (1 uses) — `cubic-bezier(0.625, 0.05, 0, 1)`

## Component Anatomy

### card — 74 instances

**Slots:** media

### button — 61 instances

**Slots:** label
**Variants:** secondary
**Sizes:** small · md

| variant | count | sample label |
|---|---|---|
| default | 60 | ⌘
K |
| secondary | 1 | Get a demo |

### link — 11 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **start** (12)
- **automated** (10)
- **launch** (6)
- **crm** (6)
- **get** (5)
- **tam** (5)
- **lead** (5)
- **rep** (5)

### Button Copy Patterns

- "start free trial" (7×)
- "tam sourcing" (5×)
- "automated inbound" (5×)
- "lead scoring" (5×)
- "automated outbound" (5×)
- "crm enrichment" (5×)
- "launch ads" (5×)
- "rep productivity" (5×)
- "get a demo" (3×)
- "⌘
k" (1×)

### Sample Headings

> Build systems to grow revenue
> GTM engineers build on Clay
> What do you want to build?
> Build, test, and scale any GTM play you can imagine.
> Get data from the most complete data marketplace
> Build systems to grow revenue
> GTM engineers build on Clay
> What do you want to build?
> Build, test, and scale any GTM play you can imagine.
> Get data from the most complete data marketplace

## Page Intent

**Type:** `landing` (confidence 0.51)
**Description:** Infrastructure to get any data, run agentic workflows, and launch GTM plays.

Alternates: pricing (0.6), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing-table → hero → nav → nav → nav → nav → nav → nav → nav → nav → nav → nav → nav → testimonials → hero → hero → feature-grid → pricing → pricing → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | pricing-table | Build systems to grow revenue | 0.9 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | nav | — | 0.9 |
| 4 | nav | — | 0.9 |
| 5 | nav | — | 0.9 |
| 6 | nav | — | 0.9 |
| 7 | nav | — | 0.9 |
| 8 | nav | — | 0.9 |
| 9 | nav | — | 0.9 |
| 10 | nav | — | 0.9 |
| 11 | nav | — | 0.9 |
| 12 | hero | Build systems to grow revenue | 0.85 |
| 13 | testimonials | — | 0.4 |
| 14 | hero | GTM engineers build on Clay | 0.4 |
| 15 | hero | What do you want to build? | 0.4 |
| 16 | feature-grid | Build, test, and scale any GTM play you can imagine. | 0.8 |
| 17 | pricing | Build systems that make reps more productive | 0.4 |
| 18 | pricing | Hear from the teams that grow with Clay | 0.4 |
| 19 | content | Learn more about GTM engineering | 0.3 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.498 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 1600px |
| backdrop-filter in use | no |
| Gradients | 21 |

## Imagery Style

**Label:** `photography` (confidence 0.118)
**Counts:** total 161, svg 77, icon 68, screenshot-like 0, photo-like 38
**Dominant aspect:** ultra-wide
**Radius profile on images:** square

## Component Screenshots

11 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 70 × 35 | `screenshots/button-default-0.png` |
| button--default | 1 | 353 × 47 | `screenshots/button-default-1.png` |
| button--default | 2 | 182 × 47 | `screenshots/button-default-2.png` |
| button--default--small | 0 | 112 × 39 | `screenshots/button-default-small-0.png` |
| button--default--small | 1 | 127 × 39 | `screenshots/button-default-small-1.png` |
| card--default | 0 | 294 × 359 | `screenshots/card-default-0.png` |
| card--default | 1 | 294 × 359 | `screenshots/card-default-1.png` |
| card--default | 2 | 294 × 224 | `screenshots/card-default-2.png` |
| input--default | 0 | 624 × 144 | `screenshots/input-default-0.png` |
| button--default--md | 0 | 48 × 40 | `screenshots/button-default-md-0.png` |
| button--secondary | 0 | 145 × 42 | `screenshots/button-secondary-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Roobertvf` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
