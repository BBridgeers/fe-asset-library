# Design Language: Bolt AI builder: Websites, apps & prototypes

> Extracted from `https://bolt.new` on July 4, 2026
> 622 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#2ba6ff` | rgb(43, 166, 255) | hsl(205, 100%, 58%) | 7 |
| Secondary | `#8b5cf6` | rgb(139, 92, 246) | hsl(258, 90%, 66%) | 1 |
| Accent | `#1488fc` | rgb(20, 136, 252) | hsl(210, 97%, 53%) | 3 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 695 |
| `#e5e7eb` | hsl(220, 13%, 91%) | 571 |
| `#111114` | hsl(240, 8%, 7%) | 48 |
| `#f3f0f5` | hsl(276, 20%, 95%) | 7 |
| `#2c2c30` | hsl(240, 4%, 18%) | 1 |
| `#d4d4dd` | hsl(240, 12%, 85%) | 1 |
| `#000000` | hsl(0, 0%, 0%) | 1 |

### Background Colors

Used on large-area elements: `#171719`, `#111114`, `#1e1e21`, `#000000`

### Text Colors

Text color palette: `#ffffff`, `#fffefe`, `#f3f0f5`, `#2ba6ff`, `#d4d4dd`, `#f5f5f5`

### Gradients

```css
background-image: radial-gradient(circle at 50% 800px, rgba(20, 136, 252, 0.8) 0%, rgba(20, 136, 252, 0.35) 14%, rgba(20, 136, 252, 0.18) 18%, rgba(20, 136, 252, 0.08) 22%, rgba(17, 17, 20, 0.2) 25%);
```

```css
background-image: radial-gradient(43.89% 25.74% at 50.02% 97.24%, rgb(17, 17, 20) 0%, rgb(17, 17, 20) 100%);
```

```css
background-image: linear-gradient(to right bottom in oklch, rgba(255, 255, 255, 0.15) 0%, rgba(0, 0, 0, 0) 50%, rgba(17, 17, 20, 0.9) 100%);
```

```css
background-image: radial-gradient(circle, rgb(255, 255, 255) 0%, rgba(17, 114, 226, 0) 50%);
```

```css
background-image: radial-gradient(circle, rgb(17, 114, 226) 0%, rgba(17, 114, 226, 0) 70%);
```

```css
background-image: radial-gradient(74.14% 99.89% at 50% 0%, rgba(59, 130, 246, 0.25) 0%, rgba(30, 30, 33, 0) 100%);
```

```css
background-image: linear-gradient(90deg, rgb(20, 136, 252) 8.51%, rgba(20, 136, 252, 0) 97.71%);
```

```css
background-image: radial-gradient(50% 50%, rgb(30, 30, 33) 0%, rgba(30, 30, 33, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 695 |
| `#e5e7eb` | border | 571 |
| `#111114` | background | 48 |
| `#f3f0f5` | text, background | 7 |
| `#2ba6ff` | background, text, border | 7 |
| `#1488fc` | background | 3 |
| `#b7d7f6` | border | 2 |
| `#8fc1f2` | border | 2 |
| `#64acf6` | border | 2 |
| `#1172e2` | border | 2 |
| `#53c4ff` | background | 2 |
| `#2c2c30` | border | 1 |
| `#d4d4dd` | text | 1 |
| `#3b82f6` | background | 1 |
| `#84cc16` | background | 1 |
| `#ec4899` | background | 1 |
| `#8b5cf6` | background | 1 |
| `#000000` | background | 1 |

## Typography

### Font Families

- **Inter** — used for all (569 elements)
- **Inter Display** — used for all (52 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 96px | 6rem | 600 | 96px | normal | p |
| 48px | 3rem | 700 | 48px | -1.2px | h1, span, svg, path |
| 36px | 2.25rem | 700 | 40px | -0.9px | div, span, img, h2 |
| 30px | 1.875rem | 500 | 36px | normal | h2, p |
| 24px | 1.5rem | 600 | 32px | normal | a, span, p |
| 22px | 1.375rem | 400 | 33px | normal | a |
| 20px | 1.25rem | 600 | 28px | normal | h3 |
| 18px | 1.125rem | 400 | 27px | normal | a, p, h3 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, script |
| 14px | 0.875rem | 500 | 20px | normal | a, button, div, p |
| 12px | 0.75rem | 500 | 16px | normal | button, span, div, p |

### Heading Scale

```css
h1 { font-size: 48px; font-weight: 700; line-height: 48px; }
h2 { font-size: 36px; font-weight: 700; line-height: 40px; }
h2 { font-size: 30px; font-weight: 500; line-height: 36px; }
h3 { font-size: 20px; font-weight: 600; line-height: 28px; }
h3 { font-size: 18px; font-weight: 400; line-height: 27px; }
h2 { font-size: 16px; font-weight: 400; line-height: 24px; }
h3 { font-size: 14px; font-weight: 500; line-height: 20px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 500; line-height: 20px; }
```

### Font Weights in Use

`400` (480x), `500` (68x), `700` (54x), `600` (20x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-30 | 30px | 1.875rem |
| spacing-48 | 48px | 3rem |
| spacing-64 | 64px | 4rem |
| spacing-76 | 76px | 4.75rem |
| spacing-96 | 96px | 6rem |
| spacing-113 | 113px | 7.0625rem |
| spacing-156 | 156px | 9.75rem |
| spacing-192 | 192px | 12rem |
| spacing-232 | 232px | 14.5rem |
| spacing-256 | 256px | 16rem |
| spacing-280 | 280px | 17.5rem |
| spacing-296 | 296px | 18.5rem |
| spacing-315 | 315px | 19.6875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 8 |
| md | 7px | 4 |
| lg | 12px | 9 |
| lg | 16px | 10 |
| xl | 24px | 4 |
| full | 50px | 10 |
| full | 9999px | 22 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px, rgb(23, 23, 23) 0px 0px 0px 6px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**xl** — blur: 24.8px
```css
box-shadow: rgba(17, 114, 226, 0.6) 0px -15px 24.8px 0px;
```

## CSS Custom Properties

### Colors

```css
--toastify-color-progress-success: rgb(var(--bolt-ds-success));
--toastify-color-progress-error: rgb(var(--bolt-ds-danger));
--shimmer-color: rgba(255, 255, 255, .8);
--cm-backgroundColor: rgb(var(--bolt-ds-bg));
--cm-textColor: rgb(var(--bolt-ds-textPrimary));
--cm-gutter-backgroundColor: var(--cm-backgroundColor);
--cm-gutter-textColor: var(--bolt-ds-textSecondary);
--cm-gutter-activeLineTextColor: var(--cm-gutter-textColor);
--cm-foldGutter-textColor: var(--cm-gutter-textColor);
--cm-foldGutter-textColorHover: var(--cm-gutter-textColor);
--cm-activeLineBackgroundColor: var(--bolt-ds-utilHover);
--cm-cursor-backgroundColor: var(--bolt-ds-textSecondary);
--cm-selection-backgroundColorFocused: rgb(var(--bolt-ds-brand));
--cm-selection-backgroundColorBlured: rgb(var(--bolt-ds-brand));
--cm-panels-borderColor: var(--bolt-ds-borderOutline);
--cm-search-backgroundColor: var(--cm-backgroundColor);
--cm-search-textColor: var(--bolt-ds-textSecondary);
--cm-search-closeButton-backgroundColor: transparent;
--cm-search-closeButton-backgroundColorHover: var(--bolt-ds-utilHover);
--cm-search-closeButton-textColor: rgb(var(--bolt-ds-neutralHighlight));
--cm-search-closeButton-textColorHover: rgb(var(--bolt-ds-inverseBg));
--cm-search-button-backgroundColor: rgb(var(--bolt-ds-bgSecondary));
--cm-search-button-backgroundColorHover: var(--bolt-ds-utilHover);
--cm-search-button-textColor: var(--bolt-ds-textSecondary);
--cm-search-button-textColorHover: rgb(var(--bolt-ds-textPrimary));
--cm-search-button-borderColor: transparent;
--cm-search-button-borderColorHover: transparent;
--cm-search-button-borderColorFocused: var(--bolt-ds-borderColorActive);
--cm-search-input-backgroundColor: transparent;
--cm-search-input-textColor: rgb(var(--bolt-ds-textPrimary));
--cm-search-input-borderColor: var(--bolt-ds-borderOutline);
--cm-search-input-borderColorFocused: var(--bolt-ds-borderColorActive);
--cm-tooltip-backgroundColor: var(--cm-backgroundColor);
--cm-tooltip-textColor: rgb(var(--bolt-ds-textPrimary));
--cm-tooltip-backgroundColorSelected: var(--bolt-ds-brandContainerHover);
--cm-tooltip-textColorSelected: rgb(var(--bolt-ds-textPrimary));
--cm-tooltip-borderColor: var(--bolt-ds-borderOutline);
--cm-searchMatch-backgroundColor: rgb(var(--bolt-ds-warning) / .33);
--un-ring-shadow: 0 0 rgb(0 0 0 / 0);
--bolt-ds-iconSecondary: #ffffff80;
--bolt-ds-borderDivider: #ffffff26;
--bolt-ds-bgAltHover: 30 30 33;
--bolt-ds-bgHover: 23 23 25;
--bolt-ds-textPrimary: 255 254 254;
--chat-prompt-bg: 30 30 33;
--bolt-ds-inverseBg: 255 254 254;
--bolt-ds-bgAlt: 23 23 25;
--bolt-ds-bgTertiaryAlt: 30 30 33;
--bolt-ds-bgTertiaryAltHover: 44 44 48;
--bolt-ds-borderPrimary: #2C2C30;
--un-ring-offset-shadow: 0 0 rgb(0 0 0 / 0);
--un-border-spacing-y: 0;
--bolt-ds-bgSecondaryHover: 30 30 33;
--bolt-terminal-selection-foreground: #eff0eb;
--bolt-ds-textSecondary: #ffffffbf;
--bolt-ds-iconPrimary: 255 254 254;
--un-ring-inset: ;
--bolt-ds-borderSecondary: #1E1E21;
--bolt-ds-onInverseBg: 17 17 20;
--un-ring-offset-color: #fff;
--un-ring-width: 0px;
--bolt-terminal-foreground: #eff0eb;
--bolt-ds-bgTertiary: 30 30 33;
--bolt-ds-bgSecondaryAlt: 17 17 20;
--un-ring-color: rgb(147 197 253 / .5);
--brands-supabase-accent: rgb(12,143,95);
--bolt-ds-borderColorActive: #2ba6ff;
--bolt-ds-bgTertiaryHover: 44 44 48;
--bolt-ds-bg: 17 17 20;
--un-border-spacing-x: 0;
--bolt-ds-bgSecondary: 23 23 25;
--bolt-terminal-cursor-accent: rgb(30 30 33);
--un-ring-offset-width: 0px;
--bolt-ds-inverseBgHover: 249 246 249;
--bolt-ds-bgSecondaryAltHover: 23 23 25;
--bolt-ds-borderOutline: #ffffff1a;
```

### Spacing

```css
--bolt-font-monospace: ui-monospace, "Fira Code", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--chat-padding: 1rem;
--un-numeric-spacing: ;
```

### Typography

```css
--font-variations: "opsz" auto;
--font-settings: "cv01", "ss03";
--bolt-ds-textLink: 20 136 252;
--bolt-ds-textTertiary: #ffffff99;
--bolt-ds-textLinkHover: 43 166 255;
```

### Shadows

```css
--un-shadow: 0 0 rgb(0 0 0 / 0);
--un-drop-shadow: ;
--un-shadow-inset: ;
```

### Radii

```css
--radius: .5rem;
```

### Other

```css
--header-height: 50px;
--panel-header-height: 50px;
--side-menu-width: 35px;
--dashboard-sidebar-width: 300px;
--dashboard-sidebar-collapsed-width: 64px;
--account-selector-width: 282px;
--chat-min-width: 448px;
--dashboard-content-max-width: 1428px;
--chat-max-width: var(--chat-min-width);
--workbench-width: calc(100% - var(--chat-min-width));
--workbench-inner-width: calc(var(--workbench-width) - 1rem);
--workbench-left: calc(100% - var(--workbench-width));
--loading-bar-background: linear-gradient(90deg, #f5f5f5 0%, #2ba6ff 21.5%, #fff 33%, #2ba6ff 65.5%, #f5f5f5 100%);
--cm-cursor-width: 2px;
--cm-matching-bracket: rgb(var(--bolt-ds-brand) / .3);
--cm-selection-backgroundOpacityFocused: .3;
--cm-selection-backgroundOpacityBlured: .3;
--un-slashed-zero: ;
--un-pan-y: ;
--un-pan-x: ;
--bolt-terminal-magenta: #ff6ac1;
--bolt-ds-neutralHighlight: 115 115 123;
--un-backdrop-grayscale: ;
--un-backdrop-brightness: ;
--bolt-ds-onBrand: 238 249 255;
--bolt-terminal-brightRed: #ff5c57;
--un-backdrop-contrast: ;
--un-rotate-y: 0;
--bolt-ds-dangerOutline: #ef44441a;
--bolt-terminal-brightWhite: #f1f1f0;
--bolt-terminal-green: #5af78e;
--bolt-ds-onWarning: 255 250 235;
--un-translate-z: 0;
--un-translate-y: 0;
--bolt-terminal-cyan: #9aedfe;
--un-ordinal: ;
--un-backdrop-blur: ;
--bolt-terminal-white: #f1f1f0;
--bolt-ds-onSuccessContainer: 34 197 94;
--un-scroll-snap-strictness: proximity;
--bolt-ds-brand: 20 136 252;
--brands-supabase-button-background: rgb(12,143,95);
--bolt-ds-warningHighlight: 253 176 34;
--bolt-terminal-yellow: #f3f99d;
--un-scale-x: 1;
--computed-prompt-box-height: 157px;
--un-pinch-zoom: ;
--un-backdrop-invert: ;
--bolt-ds-successContainer: #22c55e1a;
--un-rotate: 0;
--un-hue-rotate: ;
--bolt-terminal-black: #000000;
--brands-netlify-background: #05bdba22;
--un-invert: ;
--un-translate-x: 0;
--bolt-ds-warningContainer: #F790091a;
--bolt-ds-neutralContainerSubtle: #73737B1a;
--un-saturate: ;
--un-numeric-fraction: ;
--bolt-terminal-brightCyan: #9aedfe;
--bolt-ds-dangerContainerSubtle: #ef44441a;
--bolt-terminal-brightMagenta: #ff6ac1;
--bolt-terminal-brightGreen: #5af78e;
--bolt-terminal-background: rgb(30 30 33);
--bolt-ds-brandContainer: #2ba6ff1a;
--un-brightness: ;
--bolt-ds-onSuccess: 240 253 244;
--bolt-ds-dangerContainer: #ef44441a;
--bolt-terminal-brightBlue: #57c7ff;
--un-rotate-x: 0;
--un-skew-y: 0;
--bolt-terminal-brightBlack: #686868;
--bolt-ds-onWarningContainer: 247 144 9;
--un-rotate-z: 0;
--bolt-ds-onDanger: 254 242 242;
--bolt-ds-brandHover: 43 166 255;
--bolt-ds-warningOutline: #F790091a;
--gradient-end: rgba(0, 0, 0, 0);
--bolt-ds-warning: 247 144 9;
--un-backdrop-hue-rotate: ;
--bolt-terminal-selection-background: #97979b33;
--bolt-ds-utilHover: #FFFEFE0a;
--bolt-ds-onNeutralContainer: 164 163 172;
--un-blur: ;
--bolt-ds-dangerHighlight: 248 113 113;
--bolt-ds-brandContainerSubtle: #2ba6ff1a;
--bolt-ds-successHighlight: 34 197 94;
--bolt-terminal-blue: #57c7ff;
--bolt-ds-neutralContainer: #1E1E21;
--un-backdrop-saturate: ;
--un-grayscale: ;
--un-backdrop-sepia: ;
--bolt-terminal-selection-inactive-background: #97979b33;
--bolt-ds-brandContainerHover: #2ba6ff33;
--un-scale-z: 1;
--un-sepia: ;
--bolt-ds-neutralOutline: #ffffff0d;
--bolt-ds-successOutline: #22c55e1a;
--bolt-terminal-brightYellow: #f3f99d;
--sa-uid: '';
--bolt-ds-successContainerSubtle: #22c55e1a;
--bolt-terminal-red: #ff5c57;
--un-skew-x: 0;
--un-backdrop-opacity: ;
--bolt-ds-success: 22 163 74;
--un-numeric-figure: ;
--bolt-ds-danger: 239 68 68;
--bolt-ds-onNeutral: 243 240 245;
--un-contrast: ;
--un-scale-y: 1;
--bolt-ds-warningContainerSubtle: #F790091a;
--bolt-ds-onDangerContainer: 248 113 113;
--bolt-ds-onBrandContainer: 43 166 255;
--bolt-ds-brandOutline: #2ba6ff1a;
--bolt-ds-brandHighlight: 43 166 255;
--bolt-ds-neutral: 60 60 65;
--brands-supabase-button-backgroundHover: rgb(24,177,117);
```

### Dependencies

```css
--chat-max-width: --chat-min-width;
--workbench-width: --chat-min-width;
--workbench-inner-width: --workbench-width;
--workbench-left: --workbench-width;
--toastify-color-progress-success: --bolt-ds-success;
--toastify-color-progress-error: --bolt-ds-danger;
--cm-backgroundColor: --bolt-ds-bg;
--cm-textColor: --bolt-ds-textPrimary;
--cm-gutter-backgroundColor: --cm-backgroundColor;
--cm-gutter-textColor: --bolt-ds-textSecondary;
--cm-gutter-activeLineTextColor: --cm-gutter-textColor;
--cm-foldGutter-textColor: --cm-gutter-textColor;
--cm-foldGutter-textColorHover: --cm-gutter-textColor;
--cm-activeLineBackgroundColor: --bolt-ds-utilHover;
--cm-cursor-backgroundColor: --bolt-ds-textSecondary;
--cm-matching-bracket: --bolt-ds-brand;
--cm-selection-backgroundColorFocused: --bolt-ds-brand;
--cm-selection-backgroundColorBlured: --bolt-ds-brand;
--cm-panels-borderColor: --bolt-ds-borderOutline;
--cm-search-backgroundColor: --cm-backgroundColor;
--cm-search-textColor: --bolt-ds-textSecondary;
--cm-search-closeButton-backgroundColorHover: --bolt-ds-utilHover;
--cm-search-closeButton-textColor: --bolt-ds-neutralHighlight;
--cm-search-closeButton-textColorHover: --bolt-ds-inverseBg;
--cm-search-button-backgroundColor: --bolt-ds-bgSecondary;
--cm-search-button-backgroundColorHover: --bolt-ds-utilHover;
--cm-search-button-textColor: --bolt-ds-textSecondary;
--cm-search-button-textColorHover: --bolt-ds-textPrimary;
--cm-search-button-borderColorFocused: --bolt-ds-borderColorActive;
--cm-search-input-textColor: --bolt-ds-textPrimary;
--cm-search-input-borderColor: --bolt-ds-borderOutline;
--cm-search-input-borderColorFocused: --bolt-ds-borderColorActive;
--cm-tooltip-backgroundColor: --cm-backgroundColor;
--cm-tooltip-textColor: --bolt-ds-textPrimary;
--cm-tooltip-backgroundColorSelected: --bolt-ds-brandContainerHover;
--cm-tooltip-textColorSelected: --bolt-ds-textPrimary;
--cm-tooltip-borderColor: --bolt-ds-borderOutline;
--cm-searchMatch-backgroundColor: --bolt-ds-warning;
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
| sm | 640px | max-width |
| md | 768px | min-width |
| lg | 1024px | min-width |
| 1130px | 1130px | min-width |
| xl | 1280px | min-width |
| 2xl | 1536px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.25s`, `0.2s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.25s linear;
transition: opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), color 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**swipe-out-left**
```css
@keyframes swipe-out-left {
  0% { transform: var(--y) translate(var(--swipe-amount-x)); opacity: 1; }
  100% { transform: var(--y) translate(calc(var(--swipe-amount-x) - 100%)); opacity: 0; }
}
```

**swipe-out-right**
```css
@keyframes swipe-out-right {
  0% { transform: var(--y) translate(var(--swipe-amount-x)); opacity: 1; }
  100% { transform: var(--y) translate(calc(var(--swipe-amount-x) + 100%)); opacity: 0; }
}
```

**swipe-out-up**
```css
@keyframes swipe-out-up {
  0% { transform: var(--y) translateY(var(--swipe-amount-y)); opacity: 1; }
  100% { transform: var(--y) translateY(calc(var(--swipe-amount-y) - 100%)); opacity: 0; }
}
```

**swipe-out-down**
```css
@keyframes swipe-out-down {
  0% { transform: var(--y) translateY(var(--swipe-amount-y)); opacity: 1; }
  100% { transform: var(--y) translateY(calc(var(--swipe-amount-y) + 100%)); opacity: 0; }
}
```

**sonner-fade-in**
```css
@keyframes sonner-fade-in {
  0% { opacity: 0; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1); }
}
```

**sonner-fade-out**
```css
@keyframes sonner-fade-out {
  0% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.8); }
}
```

**sonner-spin**
```css
@keyframes sonner-spin {
  0% { opacity: 1; }
  100% { opacity: 0.15; }
}
```

**shadcn-down**
```css
@keyframes shadcn-down {
  0% { height: 0px; }
  100% { height: var(--radix-accordion-content-height); }
}
```

**shadcn-up**
```css
@keyframes shadcn-up {
  0% { height: var(--radix-accordion-content-height); }
  100% { height: 0px; }
}
```

**shadcn-collapsible-down**
```css
@keyframes shadcn-collapsible-down {
  0% { height: 0px; }
  100% { height: var(--radix-collapsible-content-height); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (22 instances)

```css
.button {
  background-color: rgb(20, 136, 252);
  color: rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 9999px;
}
```

### Cards (16 instances)

```css
.card {
  background-color: rgb(23, 23, 25);
  border-radius: 16px;
  box-shadow: rgba(17, 114, 226, 0.6) 0px -15px 24.8px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(255, 255, 255);
  border-color: rgb(229, 231, 235);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (23 instances)

```css
.link {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (3 instances)

```css
.navigatio {
  color: rgb(255, 255, 255);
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
  background-color: rgb(17, 17, 20);
  color: rgb(255, 255, 255);
  padding-top: 32px;
  padding-bottom: 32px;
  font-size: 14px;
}
```

### Dropdowns (1 instances)

```css
.dropdown {
  background-color: rgb(17, 17, 20);
  border-radius: 0px;
  border-color: rgb(229, 231, 235);
  padding-top: 0px;
}
```

### Badges (1 instances)

```css
.badge {
  background-color: rgba(255, 255, 255, 0.75);
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(255, 255, 255, 0.75);
  padding: 0px 10px 0px 10px;
  border-radius: 8px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (1 instance)

```css
  background: rgb(20, 136, 252);
  color: rgb(243, 240, 245);
  padding: 0px 10px 0px 10px;
  border-radius: 6px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 12px;
  font-weight: 500;
```

### Button — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 254, 254);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 14px;
  font-weight: 500;
```

### Button — 7 instances, 2 variants

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(255, 255, 255, 0.6);
  padding: 0px 10px 0px 10px;
  border-radius: 9999px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 12px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(20, 136, 252);
  color: rgb(243, 240, 245);
  padding: 0px 16px 0px 16px;
  border-radius: 6px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 14px;
  font-weight: 500;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(255, 255, 255, 0.6);
  color: rgba(255, 255, 255, 0.6);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 12px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 16px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 16px;
  font-weight: 400;
```

### Card — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgb(23, 23, 25);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 16px;
  border: 0px solid rgb(229, 231, 235);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**7 grid containers** and **165 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 650px | 16px |
| 100% | 0px |
| 896px | 16px |
| 1152px | 24px |
| 540px | 0px |
| 1280px | 24px |
| 1040px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 2x |
| 1-column | 2x |
| 12-column | 1x |
| 6-column | 1x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 198.656px 198.656px 198.672px 198.656px 198.672px 198.672px;
gap: 8px;
grid-template-columns: 548px 548px;
gap: 8px;
grid-template-columns: 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px 95.3281px;
gap: 8px;
grid-template-columns: 240px 768px;
gap: 32px;
grid-template-columns: 229.328px 229.328px 229.328px 0px 0px;
gap: 40px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 114x |
| column/nowrap | 46x |
| row/wrap | 3x |
| column-reverse/nowrap | 2x |

**Gap values:** `12px`, `16px`, `16px normal`, `24px`, `32px`, `36px`, `40px`, `48px`, `4px`, `6px`, `76px`, `8px`, `8px 48px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 2 | Yes | 812px |
| tablet (768px) | 16px | No | 12 | Yes | 1024px |
| desktop (1280px) | 16px | Yes | 12 | Yes | 800px |
| wide (1920px) | 16px | Yes | 12 | Yes | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Max grid columns: `2` → `12`
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Nav visibility: `hidden` → `visible`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Interaction States

### Button States

**"Resources"**
```css
/* Hover */
color: rgba(255, 255, 255, 0.75) → rgb(255, 254, 254);
outline: rgba(255, 255, 255, 0.75) none 3px → rgb(255, 254, 254) none 3px;
```
```css
/* Focus */
color: rgba(255, 255, 255, 0.75) → rgb(255, 254, 254);
box-shadow: none → rgb(255, 255, 255) 0px 0px 0px 0px, rgb(43, 166, 255) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
outline: rgba(255, 255, 255, 0.75) none 3px → rgba(0, 0, 0, 0) solid 2px;
```

**"Sign in"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgba(23, 23, 25, 0.992);
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgb(23, 23, 25);
outline: rgb(255, 254, 254) none 3px → rgb(43, 166, 255) auto 2px;
```

**"Get started"**
```css
/* Hover */
background-color: rgb(20, 136, 252) → rgb(42, 165, 255);
```
```css
/* Focus */
background-color: rgb(20, 136, 252) → rgb(43, 166, 255);
outline: rgb(243, 240, 245) none 3px → rgb(43, 166, 255) auto 2px;
```

### Link Hover

```css
color: rgba(255, 255, 255, 0.75) → rgb(255, 254, 254);
outline: rgba(255, 255, 255, 0.75) none 3px → rgb(255, 254, 254) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 1 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#fffefe` | `#111114` | 18.72:1 | AAA |

## Design System Score

**Overall: 88/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 90/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 49 !important rules — prefer specificity over overrides
- 83% of CSS is unused — consider purging
- 5281 duplicate CSS declarations

## Gradients

**8 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | circle at 50% 800px | 5 | complex |
| radial | — | 3 | bold |
| linear | to right bottom in oklch | 3 | bold |
| radial | circle | 2 | brand |
| radial | circle | 2 | brand |
| radial | — | 3 | bold |
| linear | 90deg | 2 | brand |
| radial | — | 3 | bold |

```css
background: radial-gradient(circle at 50% 800px, rgba(20, 136, 252, 0.8) 0%, rgba(20, 136, 252, 0.35) 14%, rgba(20, 136, 252, 0.18) 18%, rgba(20, 136, 252, 0.08) 22%, rgba(17, 17, 20, 0.2) 25%);
background: radial-gradient(43.89% 25.74% at 50.02% 97.24%, rgb(17, 17, 20) 0%, rgb(17, 17, 20) 100%);
background: linear-gradient(to right bottom in oklch, rgba(255, 255, 255, 0.15) 0%, rgba(0, 0, 0, 0) 50%, rgba(17, 17, 20, 0.9) 100%);
background: radial-gradient(circle, rgb(255, 255, 255) 0%, rgba(17, 114, 226, 0) 50%);
background: radial-gradient(circle, rgb(17, 114, 226) 0%, rgba(17, 114, 226, 0) 70%);
```

## Z-Index Map

**16 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9989,9999 | div.g.o.2.4.1.7.2.4.9.4.6.4. .g.o.6.1.3.3.0.5.1.5.5, div.g.o.2.4.1.7.2.4.9.4.6.4. .g.o.4.7.1.5.8.3.5.0.6, div.g.o.2.4.1.7.2.4.9.4.6.4. .g.o.3.9.2.1.3.6.6.3.9.3 |
| dropdown | 998,998 | div.z.-.l.o.g.o |
| sticky | 10,91 | div.a.b.s.o.l.u.t.e. .l.e.f.t.-.1./.2. .t.o.p.-.[.1.0.0.p.x.]. .l.g.:.t.o.p.-.[.1.2.5.p.x.]. .x.l.:.t.o.p.-.[.1.5.0.p.x.]. .f.l.e.x. .w.-.f.u.l.l. .m.a.x.-.w.-.[.6.4.0.p.x.]. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.c.e.n.t.e.r. .g.a.p.-.6. .p.x.-.4. .z.-.1.0, div.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .f.l.e.x.-.c.o.l. .g.a.p.-.2. .i.t.e.m.s.-.c.e.n.t.e.r. .m.b.-.8, div.f.l.e.x. .f.l.e.x.-.c.o.l. .g.a.p.-.2. .i.t.e.m.s.-.c.e.n.t.e.r. .m.t.-.4.0. .r.e.l.a.t.i.v.e. .z.-.1.0 |
| base | -1,9 | div.g.o.1.6.3.2.9.4.9.0.4.9, div.a.b.s.o.l.u.t.e. .t.o.p.-.0. .l.e.f.t.-.0. .w.-.[.2.3.0.0.p.x.]. .h.-.[.2.3.0.0.p.x.]. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .-.t.r.a.n.s.l.a.t.e.-.x.-.1./.2. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2. .z.-.0, div.a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .z.-.0 |

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 1 |
| xl | 1 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter Display | self-hosted | 600, 700 | normal |
| Inter | google-fonts | 400, 500, 600, 700 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 14 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 8 | objectFit: fill, borderRadius: 0px, shape: square |
| hero | 2 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (11x), 4:3 (3x), 3:4 (2x), 21:9 (2x), 0.26:1 (1x), 3.04:1 (1x), 2.86:1 (1x), 3.19:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |

### Easing Families

- **custom** (45 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **linear** (2 uses) — `linear`
- **ease-out** (2 uses) — `cubic-bezier(0, 0, 0.2, 1)`

## Component Anatomy

### button — 23 instances

**Slots:** label
**Variants:** outline
**Sizes:** sm · medium · xs

| variant | count | sample label |
|---|---|---|
| default | 13 | Plan |
| outline | 10 | Resources |

### card — 5 instances

**Slots:** description
**Sizes:** xl

## Brand Voice

**Tone:** neutral · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **standard** (2)
- **plan** (2)
- **build** (2)
- **resources** (1)
- **sign** (1)
- **get** (1)
- **figma** (1)
- **github** (1)

### Button Copy Patterns

- "standard" (2×)
- "plan" (2×)
- "build now" (2×)
- "resources" (1×)
- "sign in" (1×)
- "get started" (1×)
- "figma" (1×)
- "github" (1×)
- "porsche

porsche design system" (1×)
- "material ui

material design" (1×)

### Sample Headings

> Empowering product builders
with the most powerful coding agents
> The best model, every time
> Build big without breaking
> Everything you need to scale
Built in.
> Unlimited databases
> Enterprise-grade
> User Management & Authentication
> SEO optimization so your project ranks from day one.
> Bolt gives you superpowers
> Product managers

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Build and scale high-performing websites & apps using your words. Join millions and start building today.

## Section Roles

Reading order (top→bottom): content → content → content → cta → nav → hero → footer → nav → pricing → content → content → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | cta | — | 0.75 |
| 1 | nav | — | 0.9 |
| 2 | content | Empowering product builders
with the most powerful coding agents | 0.3 |
| 3 | content | Everything you need to scale
Built in. | 0.3 |
| 4 | content | Bolt gives you superpowers | 0.3 |
| 5 | hero | Ready to build something amazing? | 0.85 |
| 6 | footer | Resources | 0.95 |
| 7 | nav | Resources | 0.9 |
| 8 | pricing | Resources | 0.4 |
| 9 | content | Company | 0.3 |
| 10 | content | Social | 0.3 |
| 11 | content | — | 0.3 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.439 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 8 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.2)
**Counts:** total 25, svg 11, icon 9, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.77)

Evidence:
- tailwind-like class density 74%

## Component Screenshots

14 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--sm | 0 | 110 × 45 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 92 × 32 | `screenshots/button-outline-sm-1.png` |
| button--outline--sm | 2 | 92 × 32 | `screenshots/button-outline-sm-2.png` |
| button--outline--medium | 0 | 60 × 32 | `screenshots/button-outline-medium-0.png` |
| button--outline--medium | 1 | 83 × 32 | `screenshots/button-outline-medium-1.png` |
| button--outline--medium | 2 | 32 × 32 | `screenshots/button-outline-medium-2.png` |
| button--default--xs | 0 | 69 × 36 | `screenshots/button-default-xs-0.png` |
| button--default--xs | 1 | 83 × 28 | `screenshots/button-default-xs-1.png` |
| button--default--xs | 2 | 87 × 28 | `screenshots/button-default-xs-2.png` |
| button--default--sm | 0 | 122 × 36 | `screenshots/button-default-sm-0.png` |
| button--default--sm | 1 | 122 × 36 | `screenshots/button-default-sm-1.png` |
| button--default | 0 | 350 × 387 | `screenshots/button-default-0.png` |
| button--default | 1 | 298 × 329 | `screenshots/button-default-1.png` |
| button--default | 2 | 298 × 329 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
