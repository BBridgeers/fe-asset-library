# Design Language: The Foundation for your Design System - shadcn/ui

> Extracted from `https://ui.shadcn.com` on July 4, 2026
> 3201 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ffc5c5` | rgb(255, 197, 197) | hsl(0, 100%, 89%) | 2 |
| Secondary | `#ff7e2b` | rgb(255, 126, 43) | hsl(23, 100%, 58%) | 1 |
| Accent | `#ffedd2` | rgb(255, 237, 210) | hsl(36, 100%, 91%) | 2 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 629 |
| `#2c2c2c` | hsl(0, 0%, 17%) | 96 |
| `#e9e9e9` | hsl(0, 0%, 91%) | 26 |
| `#c8c8c8` | hsl(0, 0%, 78%) | 22 |
| `#0d0d0d` | hsl(0, 0%, 5%) | 13 |
| `#161616` | hsl(0, 0%, 9%) | 10 |
| `#100101` | hsl(0, 88%, 3%) | 5 |
| `#a8a8a8` | hsl(0, 0%, 66%) | 4 |
| `#020517` | hsl(231, 84%, 5%) | 4 |
| `#f7f7f7` | hsl(0, 0%, 97%) | 3 |
| `#5f5f5f` | hsl(0, 0%, 37%) | 3 |
| `#c5cedb` | hsl(215, 23%, 82%) | 2 |

### Background Colors

Used on large-area elements: `#e9e9e9`

### Text Colors

Text color palette: `#000000`, `#010101`

### Gradients

```css
background-image: linear-gradient(lab(100 0 0) 0%, lab(96.52 -0.0000298023 0.0000119209) 50%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, lab(100 0 0) 0%, oklab(0.969998 -0.00000959635 0.0000227094 / 0.8) 50%, rgba(0, 0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 629 |
| `#2c2c2c` | background | 96 |
| `#e9e9e9` | background | 26 |
| `#c8c8c8` | border, background | 22 |
| `#0d0d0d` | background | 13 |
| `#161616` | background | 10 |
| `#deebf8` | background | 5 |
| `#360403` | background | 5 |
| `#100101` | background | 5 |
| `#a8a8a8` | background | 4 |
| `#4f0303` | background | 4 |
| `#020517` | background | 4 |
| `#f7f7f7` | background | 3 |
| `#5f5f5f` | background | 3 |
| `#7e0403` | background | 3 |
| `#0d1e02` | background | 3 |
| `#011d2e` | background | 3 |
| `#c5cedb` | background | 2 |
| `#202c40` | background | 2 |
| `#101826` | background | 2 |
| `#d8e6dc` | background | 2 |
| `#f8e4e4` | background | 2 |
| `#ffc5c5` | background | 2 |
| `#bc0405` | background | 2 |
| `#ffedd2` | background | 2 |
| `#fce38e` | background | 2 |
| `#dbfae4` | background | 2 |
| `#011607` | background | 2 |
| `#021d1a` | background | 2 |
| `#b5d0f9` | background | 2 |

## Typography

### Font Families

- **Geist** — used for all (2915 elements)
- **Geist Mono** — used for body (286 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 48px | 3rem | 600 | 52.8px | -2.4px | h1 |
| 36px | 2.25rem | 500 | 40px | normal | div |
| 30px | 1.875rem | 600 | 36px | normal | span |
| 24px | 1.5rem | 600 | 32px | normal | span |
| 18px | 1.125rem | 500 | 18px | normal | span, p, div, h2 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, link |
| 14px | 0.875rem | 500 | 20px | normal | button, div, span, a |
| 12.8px | 0.8rem | 500 | 19.2px | normal | a, svg, path |
| 12px | 0.75rem | 500 | 16px | normal | span, a, svg, path |
| 11.2px | 0.7rem | 500 | 14.9333px | normal | kbd, svg, polyline, path |

### Heading Scale

```css
h1 { font-size: 48px; font-weight: 600; line-height: 52.8px; }
h2 { font-size: 18px; font-weight: 500; line-height: 18px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 500; line-height: 16px; }
```

### Font Weights in Use

`400` (1950x), `500` (1241x), `600` (10x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-4 | 4px | 0.25rem |
| spacing-8 | 8px | 0.5rem |
| spacing-10 | 10px | 0.625rem |
| spacing-12 | 12px | 0.75rem |
| spacing-14 | 14px | 0.875rem |
| spacing-16 | 16px | 1rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-44 | 44px | 2.75rem |
| spacing-48 | 48px | 3rem |
| spacing-80 | 80px | 5rem |
| spacing-85 | 85px | 5.3125rem |
| spacing-91 | 91px | 5.6875rem |
| spacing-204 | 204px | 12.75rem |
| spacing-211 | 211px | 13.1875rem |
| spacing-245 | 245px | 15.3125rem |
| spacing-256 | 256px | 16rem |
| spacing-258 | 258px | 16.125rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 17 |
| md | 8px | 618 |
| lg | 14px | 28 |
| xl | 18px | 58 |
| xl | 22px | 6 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, lab(2.75381 0 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.921998 -0.00000908971 0.0000215769 / 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px;
```

## CSS Custom Properties

### Colors

```css
--foreground: #000;
--card: #fff;
--card-foreground: #000;
--popover: #fff;
--popover-foreground: #000;
--primary: #000;
--primary-foreground: #fafafa;
--secondary: #f5f5f5;
--secondary-foreground: #171717;
--muted: #f5f5f5;
--muted-foreground: #737373;
--accent: #f5f5f5;
--accent-foreground: #171717;
--destructive: #e40014;
--destructive-foreground: #fcf3f3;
--border: #e5e5e5;
--ring: #a1a1a1;
--chart-1: var(--color-blue-300);
--chart-2: var(--color-blue-500);
--chart-3: var(--color-blue-600);
--chart-4: var(--color-blue-700);
--chart-5: var(--color-blue-800);
--sidebar-foreground: #000;
--sidebar-primary: #171717;
--sidebar-primary-foreground: #fafafa;
--sidebar-accent: #f5f5f5;
--sidebar-accent-foreground: #171717;
--sidebar-border: #e5e5e5;
--sidebar-ring: #a1a1a1;
--surface-foreground: var(--foreground);
--code-foreground: var(--surface-foreground);
--selection-foreground: #fff;
--color-zinc-100: lab(96.1634% .0993311 -.364041);
--color-zinc-200: lab(90.6853% .399232 -1.45452);
--color-slate-200: lab(91.7353% -.998765 -4.76968);
--color-sky-500: lab(63.3038% -18.433 -51.0407);
--color-pink-500: lab(56.9303% 76.8162 -8.07021);
--color-orange-600: lab(57.1026% 64.2584 89.8886);
--color-violet-600: lab(41.088% 68.9966 -91.995);
--color-red-900: lab(28.5139% 44.5539 29.0463);
--color-neutral-600: lab(34.924% 0 0);
--color-orange-800: lab(37.1566% 46.6433 50.5562);
--color-teal-400: lab(76.0109% -53.3483 -2.27906);
--color-blue-700: lab(36.9089% 35.0961 -85.6872);
--color-neutral-300: lab(84.92% 0 -.0000119209);
--color-slate-500: lab(48.0876% -2.03595 -16.5814);
--color-purple-800: lab(30.6017% 56.7637 -64.4751);
--color-orange-900: lab(30.2951% 36.0434 37.671);
--tw-inset-ring-shadow: 0 0 #0000;
--color-orange-50: lab(97.7008% 1.53735 5.90649);
--color-blue-300: lab(77.5052% -6.4629 -36.42);
--color-neutral-200: lab(90.952% 0 -.0000119209);
--color-card-foreground: lab(0% 0 0);
--color-yellow-400: lab(83.2664% 8.65132 106.895);
--color-amber-300: lab(86.4156% 6.13147 78.3961);
--color-gray-500: lab(47.7841% -.393182 -10.0268);
--color-primary-foreground: lab(98.26% 0 0);
--color-zinc-50: lab(98.26% 0 0);
--color-sidebar: lab(98.26% 0 0);
--color-green-500: lab(70.5521% -66.5147 45.8073);
--color-sidebar-border: lab(90.952% 0 -.0000119209);
--color-white: #fff;
--color-sky-600: lab(51.7754% -11.4712 -49.8349);
--color-gray-400: lab(65.9269% -.832707 -8.17473);
--color-accent: lab(96.52% -.0000298023 .0000119209);
--color-blue-400: lab(65.0361% -1.42065 -56.9802);
--color-slate-400: lab(65.5349% -2.25151 -14.5072);
--color-stone-900: lab(9.03835% 1.15298 1.92955);
--color-popover: lab(100% 0 0);
--color-yellow-300: lab(89.7033% -.480294 84.4917);
--color-zinc-950: lab(2.51107% .242703 -.886115);
--color-gray-100: lab(96.1596% -.0823438 -1.13575);
--color-input: lab(90.952% 0 -.0000119209);
--color-purple-600: lab(43.0295% 75.21 -86.5669);
--color-teal-900: lab(29.506% -21.4706 -3.59886);
--color-violet-800: lab(29.3188% 57.7986 -76.1493);
--color-neutral-700: lab(27.036% 0 0);
--color-violet-500: lab(49.9355% 55.1776 -81.8963);
--color-sky-50: lab(97.3623% -2.33802 -4.13098);
--color-green-900: lab(30.797% -29.6927 17.382);
--color-blue-800: lab(30.2514% 27.7853 -70.2699);
--color-neutral-900: lab(7.78201% -.0000149012 0);
--color-chart-1: lab(77.5052% -6.4629 -36.42);
--color-neutral-100: lab(96.52% -.0000298023 .0000119209);
--color-blue-100: lab(92.0301% -2.24757 -11.6453);
--color-green-600: lab(59.0978% -58.6621 41.2579);
--color-green-950: lab(15.6845% -20.4225 11.7249);
--color-violet-300: lab(76.7419% 18.3911 -37.0706);
--color-zinc-900: lab(8.30603% .618205 -2.16572);
--color-red-300: lab(76.5514% 36.422 15.5335);
--color-sky-300: lab(80.3307% -20.2945 -31.385);
--color-orange-500: lab(64.272% 57.1788 90.3583);
--color-code-highlight: lab(95.36% 0 0);
--color-slate-800: lab(16.132% -.318035 -14.6672);
--color-emerald-900: lab(28.8637% -26.9249 5.45986);
--color-sidebar-primary-foreground: lab(98.26% 0 0);
--color-pink-600: lab(49.5493% 79.8381 2.31768);
--color-secondary: lab(96.52% -.0000298023 .0000119209);
--color-stone-600: lab(35.5168% 1.08604 4.07829);
--color-rose-900: lab(29.7104% 51.514 12.6253);
--color-green-400: lab(78.503% -64.9265 39.7492);
--color-emerald-500: lab(66.9756% -58.27 19.5419);
--color-accent-foreground: lab(7.78201% -.0000149012 0);
--color-yellow-50: lab(98.6846% -1.79055 9.7766);
--color-popover-foreground: lab(0% 0 0);
--color-gray-950: lab(1.90334% .278696 -5.48866);
--color-rose-700: lab(41.1651% 71.6251 30.3087);
--color-amber-700: lab(47.2709% 42.9082 69.2966);
--color-amber-900: lab(31.2288% 30.2627 40.0378);
--color-orange-100: lab(94.7127% 3.58394 14.3151);
--color-purple-400: lab(63.6946% 47.6127 -59.2066);
--color-blue-600: lab(44.0605% 29.0279 -86.0352);
--color-ring: lab(66.128% -.0000298023 .0000119209);
--tw-border-style: solid;
--color-cyan-900: lab(30.372% -13.1853 -18.7887);
--color-red-600: lab(48.4493% 77.4328 61.5452);
--color-border: lab(90.952% 0 -.0000119209);
--color-blue-50: lab(96.492% -1.14644 -5.11479);
--color-stone-700: lab(27.3812% 1.32917 3.57789);
--color-neutral-950: lab(2.75381% 0 0);
--color-black: #000;
--color-chart-3: lab(44.0605% 29.0279 -86.0352);
--color-foreground: lab(0% 0 0);
--color-neutral-400: lab(66.128% -.0000298023 .0000119209);
--color-sidebar-ring: lab(66.128% -.0000298023 .0000119209);
--color-chart-4: lab(36.9089% 35.0961 -85.6872);
--color-sidebar-primary: lab(7.78201% -.0000149012 0);
--color-stone-800: lab(15.0353% 1.96067 1.53427);
--color-violet-50: lab(96.2416% 2.28849 -5.51657);
--color-muted-foreground: lab(48.496% 0 0);
--color-amber-400: lab(80.1641% 16.6016 99.2089);
--tw-ring-shadow: 0 0 #0000;
--color-purple-500: lab(52.0183% 66.11 -78.2316);
--color-yellow-600: lab(62.7799% 22.4197 86.1544);
--color-neutral-500: lab(48.496% 0 0);
--color-amber-600: lab(60.3514% 40.5624 87.1228);
--color-yellow-800: lab(38.7484% 23.5833 51.4916);
--color-pink-400: lab(64.5597% 64.3615 -12.7988);
--color-slate-900: lab(7.78673% 1.82345 -15.0537);
--color-stone-400: lab(66.2166% 1.88044 3.20326);
--color-green-100: lab(96.1861% -13.8464 6.52365);
--color-teal-50: lab(98.3189% -4.74921 -.111711);
--color-code-foreground: lab(0% 0 0);
--color-purple-900: lab(24.9401% 45.2703 -51.2728);
--color-violet-900: lab(24.3783% 45.7525 -61.4902);
--color-teal-800: lab(35.5975% -26.6648 -4.34487);
--color-emerald-600: lab(55.0481% -49.9246 15.93);
--color-gray-50: lab(98.2596% -.247031 -.706708);
--color-violet-400: lab(62.8239% 34.9159 -60.0512);
--color-lime-600: lab(61.1055% -41.0235 73.1483);
--tw-ring-offset-color: #fff;
--color-stone-950: lab(2.86037% .455312 .568903);
--color-red-400: lab(63.7053% 60.745 31.3109);
--color-teal-600: lab(55.0223% -41.0774 -3.90277);
--color-emerald-100: lab(94.9004% -17.0769 5.63836);
--color-red-800: lab(33.7174% 55.8993 41.0293);
--color-red-500: lab(55.4814% 75.0732 48.8528);
--color-background: lab(100% 0 0);
--color-rose-400: lab(64.4125% 63.0291 19.2068);
--tw-ring-offset-width: 0px;
--color-purple-950: lab(14.8253% 38.9005 -44.5861);
--color-rose-800: lab(34.6481% 60.802 20.1957);
--color-amber-800: lab(37.8822% 37.1699 52.2718);
--color-neutral-50: lab(98.26% 0 0);
--color-lime-500: lab(75.3197% -46.6547 86.1778);
--color-sky-700: lab(41.6013% -9.10804 -42.5647);
--color-slate-50: lab(98.1434% -.369519 -1.05966);
--color-orange-300: lab(80.8059% 21.7313 50.4455);
--color-secondary-foreground: lab(7.78201% -.0000149012 0);
--color-violet-700: lab(35.2783% 67.9912 -88.793);
--tw-ring-offset-shadow: 0 0 #0000;
--color-gray-800: lab(16.1051% -1.18239 -11.7533);
--color-chart-2: lab(54.1736% 13.3369 -74.6839);
--color-destructive-foreground: lab(96.4152% 3.22586 1.14673);
--color-zinc-500: lab(47.8878% 1.65477 -5.77283);
--color-stone-100: lab(96.5286% -.0991821 .364268);
--color-destructive: lab(48.4493% 77.4328 61.5452);
--color-orange-700: lab(46.4615% 57.7275 70.8507);
--color-green-50: lab(98.1563% -5.60117 2.75915);
--color-teal-700: lab(44.4134% -33.1436 -4.22149);
--color-zinc-800: lab(15.7305% .613764 -2.16959);
--color-lime-900: lab(31.9931% -20.7654 33.7379);
--color-stone-500: lab(48.1164% 2.35701 4.26852);
--color-lime-50: lab(98.7039% -5.32573 10.2149);
--color-rose-50: lab(96.2369% 4.94155 1.28011);
--color-amber-500: lab(72.7183% 31.8672 97.9407);
--color-orange-400: lab(70.0429% 42.5156 75.8207);
--color-sidebar-foreground: lab(0% 0 0);
--color-sidebar-accent-foreground: lab(7.78201% -.0000149012 0);
--color-yellow-700: lab(47.8202% 25.2426 66.5015);
--color-rose-300: lab(76.6339% 38.3549 9.68835);
--color-slate-950: lab(1.76974% 1.32743 -9.28855);
--color-green-800: lab(37.4616% -36.7971 22.9692);
--color-rose-500: lab(56.101% 79.4328 31.4532);
--color-red-700: lab(40.4273% 67.2623 53.7441);
--color-slate-100: lab(96.286% -.852436 -2.46847);
--color-rose-600: lab(49.1882% 81.577 36.0311);
--color-sidebar-accent: lab(96.52% -.0000298023 .0000119209);
--color-blue-500: lab(54.1736% 13.3369 -74.6839);
--color-gray-900: lab(8.11897% .811279 -12.254);
--color-sky-950: lab(17.8299% -5.31271 -21.1584);
--color-zinc-400: lab(65.6464% 1.53497 -5.42429);
--color-muted: lab(96.52% -.0000298023 .0000119209);
--color-blue-900: lab(26.1542% 15.7545 -51.5504);
--color-yellow-900: lab(32.3865% 21.1273 38.5959);
--color-gray-700: lab(27.1134% -.956401 -12.3224);
--color-purple-50: lab(97.1627% 2.99937 -4.13398);
--color-code: lab(97.68% -.0000298023 .0000119209);
--color-red-100: lab(92.243% 10.2865 3.83865);
--color-code-number: lab(48.96% 0 0);
--color-teal-300: lab(84.8977% -48.1516 -1.3321);
--color-amber-950: lab(15.8111% 20.9107 23.3752);
--color-stone-200: lab(91.055% .663072 .865579);
--color-red-50: lab(96.5005% 4.18508 1.52328);
--color-green-300: lab(86.9953% -47.2691 25.0054);
--color-blue-200: lab(86.15% -4.04379 -21.0797);
--color-primary: lab(0% 0 0);
--color-lime-400: lab(83.7876% -45.0447 88.4738);
--color-gray-200: lab(91.6229% -.159115 -2.26791);
--color-red-950: lab(13.003% 29.04 16.7519);
--color-emerald-400: lab(75.0771% -60.7313 19.4147);
--color-green-700: lab(47.0329% -47.0239 31.4788);
--color-purple-700: lab(36.1758% 69.8525 -80.0381);
--color-card: lab(100% 0 0);
--color-neutral-800: lab(15.204% 0 -.00000596046);
--color-teal-500: lab(67.3859% -49.0983 -2.63511);
--color-yellow-500: lab(76.3898% 14.5258 98.4589);
--color-amber-50: lab(98.6252% -.635922 8.42309);
--color-blue-950: lab(15.6723% 8.86232 -32.2945);
--color-stone-50: lab(98.2686% -.0991821 .364304);
--color-stone-300: lab(84.7909% .928015 1.59738);
--color-amber-200: lab(91.7203% -.505269 49.9084);
--color-chart-5: lab(30.2514% 27.7853 -70.2699);
--color-purple-300: lab(78.3298% 26.2195 -34.9499);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--text-base--line-height: calc(1.5 / 1);
--tracking-wider: .05em;
--font-mono: "Geist Mono", "Geist Mono Fallback";
--font-weight-bold: 700;
--text-xs--line-height: calc(1 / .75);
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-2xl--line-height: calc(2 / 1.5);
--text-xl--line-height: calc(1.75 / 1.25);
--text-sm: .875rem;
--leading-tight: 1.25;
--font-ar: "Noto Sans Arabic", "Noto Sans Arabic Fallback";
--text-4xl--line-height: calc(2.5 / 2.25);
--tracking-tight: -.025em;
--text-2xl: 1.5rem;
--text-7xl: 4.5rem;
--text-lg: 1.125rem;
--text-5xl--line-height: 1;
--leading-normal: 1.5;
--font-he: "Noto Sans Hebrew", "Noto Sans Hebrew Fallback";
--text-lg--line-height: calc(1.75 / 1.125);
--font-sans: "Geist", "Geist Fallback";
--default-font-family: "Geist", "Geist Fallback";
--font-weight-light: 300;
--text-7xl--line-height: 1;
--font-heading: "Geist", "Geist Fallback";
--tracking-tighter: -.05em;
--tracking-wide: .025em;
--font-weight-semibold: 600;
--text-4xl: 2.25rem;
--font-weight-extrabold: 800;
--tracking-normal: 0em;
--text-sm--line-height: calc(1.25 / .875);
--text-3xl--line-height: calc(2.25 / 1.875);
--text-5xl: 3rem;
--text-3xl: 1.875rem;
--text-xs: .75rem;
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-serif: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
--leading-loose: 2;
--text-base: 1rem;
--default-mono-font-family: "Geist Mono", "Geist Mono Fallback";
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--shadow-xl: 0 20px 25px -5px #0000001a, 0 8px 10px -6px #0000001a;
--tw-drop-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius: .625rem;
--radius-4xl: calc(.625rem * 2.6);
--radius-sm: calc(.625rem * .6);
--radius-2xl: calc(.625rem * 1.8);
--radius-md: calc(.625rem * .8);
--radius-lg: .625rem;
--radius-3xl: calc(.625rem * 2.2);
--radius-xs: .125rem;
--radius-xl: calc(.625rem * 1.4);
```

### Other

```css
--background: #fff;
--input: #e5e5e5;
--sidebar: #fafafa;
--surface: #f8f8f8;
--code: var(--surface);
--code-highlight: #f2f2f2;
--code-number: #747474;
--selection: #000;
--container-md: 28rem;
--aspect-video: 16 / 9;
--tw-animation-delay: 0s;
--tw-outline-style: solid;
--tw-enter-scale: 1;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--container-xs: 20rem;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--shimmer-angle: 20deg;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--container-6xl: 72rem;
--tw-exit-translate-x: 0;
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--tw-content: "";
--scroll-fade-s: 0px;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--tw-enter-blur: 0;
--container-xl: 36rem;
--scroll-fade-t: 0px;
--tw-scrollbar-track: rgba(0, 0, 0, 0);
--tw-animation-direction: normal;
--scroll-fade-b: 0px;
--blur-xl: 24px;
--tw-divide-x-reverse: 0;
--scroll-fade-e: 0px;
--breakpoint-2xl: 96rem;
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--container-sm: 24rem;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--tw-animation-fill-mode: none;
--container-5xl: 64rem;
--tw-exit-blur: 0;
--animate-spin: spin 1s linear infinite;
--tw-enter-translate-x: 0;
--container-4xl: 56rem;
--tw-divide-y-reverse: 0;
--tw-exit-scale: 1;
--container-2xl: 42rem;
--tw-scrollbar-thumb: rgba(0, 0, 0, 0);
--tw-scale-x: 1;
--tw-enter-translate-y: 0;
--tw-enter-opacity: 1;
--blur-sm: 8px;
```

### Dependencies

```css
--chart-1: --color-blue-300;
--chart-2: --color-blue-500;
--chart-3: --color-blue-600;
--chart-4: --color-blue-700;
--chart-5: --color-blue-800;
--surface-foreground: --foreground;
--code: --surface;
--code-foreground: --surface-foreground;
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
| sm | 600px | max-width |
| lg | 1024px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.1s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.1s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: margin 0.2s linear, opacity 0.2s linear;
transition: width 0.2s cubic-bezier(0.4, 0, 0.2, 1), height 0.2s cubic-bezier(0.4, 0, 0.2, 1), padding 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  100% { transform: rotate(360deg); }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

**enter**
```css
@keyframes enter {
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0)); filter: blur(var(--tw-enter-blur,0)); }
}
```

**exit**
```css
@keyframes exit {
  100% { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0)scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1))rotate(var(--tw-exit-rotate,0)); filter: blur(var(--tw-exit-blur,0)); }
}
```

**accordion-down**
```css
@keyframes accordion-down {
  0% { height: 0px; }
  100% { height: var(--radix-accordion-content-height,var(--accordion-panel-height,auto)); }
}
```

**accordion-up**
```css
@keyframes accordion-up {
  0% { height: var(--radix-accordion-content-height,var(--accordion-panel-height,auto)); }
  100% { height: 0px; }
}
```

**caret-blink**
```css
@keyframes caret-blink {
  0%, 70%, 100% { opacity: 1; }
  20%, 50% { opacity: 0; }
}
```

**scroll-fade-reveal-t**
```css
@keyframes scroll-fade-reveal-t {
  0% { --scroll-fade-t: 0px; }
  100% { --scroll-fade-t: var(--_scroll-fade-size-t,var(--scroll-fade-size,min(12%, calc(var(--spacing) * 10)))); }
}
```

**scroll-fade-reveal-b**
```css
@keyframes scroll-fade-reveal-b {
  0% { --scroll-fade-b: var(--_scroll-fade-size-b,var(--scroll-fade-size,min(12%, calc(var(--spacing) * 10)))); }
  100% { --scroll-fade-b: 0px; }
}
```

**scroll-fade-reveal-s**
```css
@keyframes scroll-fade-reveal-s {
  0% { --scroll-fade-s: 0px; }
  100% { --scroll-fade-s: var(--_scroll-fade-size-s,var(--scroll-fade-size,min(12%, calc(var(--spacing) * 10)))); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (49 instances)

```css
.button {
  background-color: lab(100 0 0);
  color: lab(2.75381 0 0);
  font-size: 14px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 10px;
  border-radius: 19.6px;
}
```

### Cards (137 instances)

```css
.card {
  background-color: lab(100 0 0);
  border-radius: 24px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
  padding-top: 0px;
  padding-right: 20px;
}
```

### Inputs (20 instances)

```css
.input {
  background-color: oklab(0.921998 -0.00000908971 0.0000215769 / 0.5);
  color: lab(2.75381 0 0);
  border-color: lab(2.75381 0 0);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (22 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 500;
}
```

### Navigation (38 instances)

```css
.navigatio {
  color: lab(2.75381 0 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 20px;
  padding-right: 20px;
  position: static;
}
```

### Footer (3 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (26 instances)

```css
.modal {
  background-color: lab(100 0 0);
  border-radius: 18px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
  padding-top: 0px;
  padding-right: 12px;
  max-width: 512px;
}
```

### Dropdowns (44 instances)

```css
.dropdown {
  background-color: oklab(0.921998 -0.00000908971 0.0000215769 / 0.5);
  border-radius: 0px;
  border-color: lab(90.952 0 -0.0000119209);
  padding-top: 0px;
}
```

### Badges (3 instances)

```css
.badge {
  background-color: lab(7.78201 -0.0000149012 0);
  color: lab(98.26 0 0);
  font-size: 12px;
  font-weight: 500;
  padding-top: 2px;
  padding-right: 8px;
  border-radius: 18px;
}
```

### ProgressBars (3 instances)

```css
.progressBar {
  color: lab(2.75381 0 0);
  border-radius: 0px;
  font-size: 14px;
}
```

### Switches (5 instances)

```css
.switche {
  background-color: lab(7.78201 -0.0000149012 0);
  border-radius: 18px;
  border-color: lab(90.952 0 -0.0000119209);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: lab(96.52 -0.0000298023 0.0000119209);
  color: lab(0 0 0);
  padding: 8px 16px 8px 12px;
  border-radius: 10px;
  border: 0px none lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 500;
```

### Button — 3 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (2 instances)

```css
  background: lab(7.78201 -0.0000149012 0);
  color: lab(98.26 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: lab(0 0 0);
  color: lab(98.26 0 0);
  padding: 0px 10px 0px 10px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 12.8px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 8px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 16px;
  font-weight: 400;
```

### Card — 14 instances, 1 variant

**Variant 1** (14 instances)

```css
  background: lab(100 0 0);
  color: lab(2.75381 0 0);
  padding: 20px 0px 20px 0px;
  border-radius: 24px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 20px 0px 20px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Button — 25 instances, 1 variant

**Variant 1** (25 instances)

```css
  background: lab(7.78201 -0.0000149012 0);
  color: lab(98.26 0 0);
  padding: 0px 10px 0px 12px;
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: lab(96.52 -0.0000298023 0.0000119209);
  color: lab(7.78201 -0.0000149012 0);
  padding: 0px 12px 0px 12px;
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(48.496 0 0);
  padding: 6px 8px 6px 0px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 500;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: oklab(0.921998 -0.00000908971 0.0000215769 / 0.5);
  color: lab(2.75381 0 0);
  padding: 8px 10px 8px 10px;
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: lab(100 0 0);
  color: lab(2.75381 0 0);
  padding: 20px 0px 20px 0px;
  border-radius: 24px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 20px 0px 20px;
  border-radius: 24px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 20px 0px 20px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 20px 0px 20px;
  border-radius: 24px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 20px 0px 20px;
  border-radius: 0px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(2.75381 0 0);
  padding: 0px 20px 0px 20px;
  border-radius: 24px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: lab(0 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid lab(90.952 0 -0.0000119209);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**45 grid containers** and **886 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1400px | 24px |
| 1600px | 0px |
| 384px | 0px |
| 512px | 8px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 12x |
| 3-column | 7x |
| 1-column | 6x |

### Grid Templates

```css
grid-template-columns: 394.656px 394.672px 394.656px;
gap: 24px;
grid-template-columns: 496px;
gap: 16px;
grid-template-columns: 185.328px 185.328px;
gap: 24px;
grid-template-columns: 354.672px;
gap: 6px;
grid-template-columns: 171.328px 171.344px;
gap: 12px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 229x |
| row/nowrap | 639x |
| row/wrap | 13x |
| column/wrap | 5x |

**Gap values:** `10px`, `12px`, `14px`, `16px`, `20px`, `24px`, `2px`, `4px`, `6px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 3 | No | 996px |
| tablet (768px) | 16px | No | 3 | No | 1805px |
| desktop (1280px) | 16px | Yes | 3 | No | 1888px |
| wide (1920px) | 16px | Yes | 5 | No | 1920px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `996px` → `1805px`

**768px → 1280px** (tablet → desktop):
- H1 size: `30px` → `48px`
- Nav visibility: `hidden` → `visible`

**1280px → 1920px** (desktop → wide):
- Max grid columns: `3` → `5`

## Interaction States

### Button States

**"Search documentation...Search."**
```css
/* Hover */
color: lab(0 0 0) → oklab(0.198598 -0.0000020138 0.00000463391);
background-color: lab(96.52 -0.0000298023 0.0000119209) → oklab(0.969998 -0.00000959635 0.0000227094 / 0.515613);
```
```css
/* Focus */
color: lab(0 0 0) → lab(7.78201 -0.0000149012 0);
background-color: lab(96.52 -0.0000298023 0.0000119209) → oklab(0.969998 -0.00000959635 0.0000227094 / 0.5);
border-color: lab(90.952 0 -0.0000119209) → oklab(0.724871 -0.00000727784 0.0000170198);
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

**"Toggle theme"**
```css
/* Hover */
color: rgb(0, 0, 0) → oklab(0.198617 -0.00000201399 0.00000463434);
background-color: rgba(0, 0, 0, 0) → oklab(0.969998 -0.00000959635 0.0000227094 / 0.968865);
```
```css
/* Focus */
color: rgb(0, 0, 0) → lab(7.78201 -0.0000149012 0);
background-color: rgba(0, 0, 0, 0) → lab(96.52 -0.0000298023 0.0000119209);
border-color: lab(90.952 0 -0.0000119209) → oklab(0.724952 -0.00000727859 0.0000170216);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.707999 -0.00000712276 0.0000166297 / 0.460388) 0px 0px 0px 2.76233px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

**"Button"**
```css
/* Hover */
background-color: lab(7.78201 -0.0000149012 0) → oklab(0.205 -0.00000207871 0.00000478327 / 0.806264);
```
```css
/* Focus */
background-color: lab(7.78201 -0.0000149012 0) → oklab(0.205 -0.00000207871 0.00000478327 / 0.8);
border-color: rgba(0, 0, 0, 0) → oklab(0.707999 -0.00000712276 0.0000166297 / 0.836916);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.707999 -0.00000712276 0.0000166297 / 0.251075) 0px 0px 0px 2.51075px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

### Link Hover

```css
color: rgb(0, 0, 0) → oklab(0.188799 -0.00000191444 0.00000440526);
background-color: rgba(0, 0, 0, 0) → oklab(0.969998 -0.00000959635 0.0000227094 / 0.920973);
```

### Input Focus

```css
border-color: rgba(0, 0, 0, 0) → lab(66.128 -0.0000298023 0.0000119209);
box-shadow: none → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.707999 -0.00000712276 0.0000166297 / 0.193864) 0px 0px 0px 1.93864px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 3px → oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) none 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 80/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 35/100 |
| Typography Consistency | 92/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 172 unique colors detected — consider consolidating to a tighter palette
- 165 !important rules — prefer specificity over overrides
- 5114 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 3 | bold |
| linear | to top | 3 | bold |

```css
background: linear-gradient(lab(100 0 0) 0%, lab(96.52 -0.0000298023 0.0000119209) 50%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(to top, lab(100 0 0) 0%, oklab(0.969998 -0.00000959635 0.0000227094 / 0.8) 50%, rgba(0, 0, 0, 0) 100%);
```

## Z-Index Map

**4 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.g.r.o.u.p./.l.a.y.o.u.t. .r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .m.i.n.-.h.-.s.v.h. .f.l.e.x.-.c.o.l. .b.g.-.b.a.c.k.g.r.o.u.n.d. .h.a.s.-.d.a.t.a.-.[.s.l.o.t.=.d.e.s.i.g.n.e.r.].:.h.-.s.v.h. .h.a.s.-.d.a.t.a.-.[.s.l.o.t.=.d.e.s.i.g.n.e.r.].:.o.v.e.r.f.l.o.w.-.h.i.d.d.e.n, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.x.-.0. .t.o.p.-.1.2. .z.-.1.0. .h.i.d.d.e.n. .m.i.n.-.[.2.2.0.0.p.x.].:.b.l.o.c.k. .[.&._.[.d.a.t.a.-.s.l.o.t.=.s.k.e.l.e.t.o.n.].:.n.t.h.-.c.h.i.l.d.(.e.v.e.n.).].:.h.i.d.d.e.n, div.r.e.l.a.t.i.v.e. .z.-.1.0. .m.x.-.a.u.t.o. .g.r.i.d. .g.a.p.-.(.-.-.g.a.p.). .*.*.:.d.a.t.a.-.[.s.l.o.t.=.c.a.r.d.].:.w.-.f.u.l.l. .m.i.n.-.[.1.4.0.0.p.x.].:.g.r.i.d.-.c.o.l.s.-.4.!. .m.i.n.-.[.1.9.0.0.p.x.].:.g.r.i.d.-.c.o.l.s.-.5.!. .m.d.:.m.a.x.-.w.-.3.x.l. .m.d.:.g.r.i.d.-.c.o.l.s.-.2. .l.g.:.m.a.x.-.w.-.n.o.n.e. .l.g.:.g.r.i.d.-.c.o.l.s.-.3. .x.l.:.m.a.x.-.w.-.[.1.6.0.0.p.x.]. .2.x.l.:.m.a.x.-.w.-.[.1.9.0.0.p.x.] |
| base | 1,1 | div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.x.-.0. .t.o.p.-.0. .z.-.1. .h.-.1.2.0. .b.g.-.l.i.n.e.a.r.-.t.o.-.b. .f.r.o.m.-.b.a.c.k.g.r.o.u.n.d. .v.i.a.-.m.u.t.e.d. .t.o.-.t.r.a.n.s.p.a.r.e.n.t. .d.a.r.k.:.h.i.d.d.e.n |

## SVG Icons

**50 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 5 |
| sm | 43 |
| md | 1 |
| xl | 1 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `white`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Geist | self-hosted | 100 900 | normal |
| Geist Mono | self-hosted | 400 | normal |
| Noto Sans Arabic | self-hosted | 100 900 | normal |
| Noto Sans Hebrew | self-hosted | 100 900 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 13 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (9x), 3:1 (4x), 16:9 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |

### Easing Families

- **custom** (102 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **linear** (4 uses) — `linear`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `pulse` | fade | opacity | 304 |

## Component Anatomy

### button — 39 instances

**Slots:** label
**Variants:** outline
**Sizes:** sm · md · medium · xl

| variant | count | sample label |
|---|---|---|
| outline | 37 | Search documentation... |
| default | 2 | Build Your Own |

### card — 32 instances

**Slots:** media, footer
**Sizes:** md · sm

### input — 2 instances

**Variants:** outline
**Sizes:** md

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (balanced)

### Top CTA Verbs

- **button** (3)
- **build** (2)
- **search** (1)
- **toggle** (1)
- **new** (1)
- **secondary** (1)
- **outline** (1)
- **alert** (1)

### Button Copy Patterns

- "build your own" (2×)
- "button group" (2×)
- "search documentation..." (1×)
- "toggle theme" (1×)
- "new" (1×)
- "button" (1×)
- "secondary" (1×)
- "outline" (1×)
- "alert dialog" (1×)
- "analytics" (1×)

### Sample Headings

> The Foundation for your Design System
> The Foundation for your Design System

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** A set of beautifully designed components that you can customize, extend, and build on. Start here then make it your own. Open Source. Open Code.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): nav → content → nav → pricing-table → hero → pricing-table → nav → footer → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | pricing-table | The Foundation for your Design System | 0.9 |
| 3 | hero | The Foundation for your Design System | 0.85 |
| 4 | content | — | 0.3 |
| 5 | pricing-table | — | 0.9 |
| 6 | nav | — | 0.9 |
| 7 | footer | — | 0.95 |
| 8 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.65 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 22px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.131)
**Counts:** total 14, svg 9, icon 8, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwindcss (0.3)

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| docs | https://ui.shadcn.com/docs/installation | ok |

## Component Screenshots

21 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--sm | 0 | 256 × 32 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 143 × 31 | `screenshots/button-outline-sm-1.png` |
| button--outline--sm | 2 | 90 × 32 | `screenshots/button-outline-sm-2.png` |
| button--outline--md | 0 | 32 × 32 | `screenshots/button-outline-md-0.png` |
| button--outline--medium | 0 | 68 × 31 | `screenshots/button-outline-medium-0.png` |
| button--outline--medium | 1 | 32 × 32 | `screenshots/button-outline-medium-1.png` |
| button--outline--medium | 2 | 32 × 32 | `screenshots/button-outline-medium-2.png` |
| button--default | 0 | 1216 × 39 | `screenshots/button-default-0.png` |
| card--default--md | 0 | 1232 × 1358 | `screenshots/card-default-md-0.png` |
| card--default--sm | 0 | 395 × 316 | `screenshots/card-default-sm-0.png` |
| card--default--sm | 1 | 185 × 224 | `screenshots/card-default-sm-1.png` |
| card--default--sm | 2 | 185 × 224 | `screenshots/card-default-sm-2.png` |
| card--default | 0 | 395 × 276 | `screenshots/card-default-0.png` |
| card--default | 1 | 395 × 70 | `screenshots/card-default-1.png` |
| card--default | 2 | 395 × 308 | `screenshots/card-default-2.png` |
| button--default--sm | 0 | 24 × 28 | `screenshots/button-default-sm-0.png` |
| input--outline--md | 0 | 355 × 64 | `screenshots/input-outline-md-0.png` |
| button--outline | 0 | 147 × 32 | `screenshots/button-outline-0.png` |
| button--outline--xl | 0 | 169 × 32 | `screenshots/button-outline-xl-0.png` |
| button--outline--xl | 1 | 169 × 32 | `screenshots/button-outline-xl-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Geist` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
