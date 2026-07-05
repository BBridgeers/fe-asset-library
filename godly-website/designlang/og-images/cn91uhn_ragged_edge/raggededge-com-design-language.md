# Design Language: Ragged Edge. A global branding agency proudly based in London.

> Extracted from `https://raggededge.com/` on July 5, 2026
> 698 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#dcf2eb` | rgb(220, 242, 235) | hsl(161, 46%, 91%) | 15 |
| Secondary | `#181f1f` | rgb(24, 31, 31) | hsl(180, 13%, 11%) | 858 |
| Accent | `#1f3233` | rgb(31, 50, 51) | hsl(183, 24%, 16%) | 3 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 319 |
| `#000000` | hsl(0, 0%, 0%) | 193 |
| `#374151` | hsl(217, 19%, 27%) | 18 |
| `#d1d5db` | hsl(216, 12%, 84%) | 17 |

### Background Colors

Used on large-area elements: `#ffffff`, `#181f1f`, `#ffc7f5`, `#96ebeb`

### Text Colors

Text color palette: `#000000`, `#181f1f`, `#ffffff`, `#374151`, `#f56565`

### Gradients

```css
background-image: linear-gradient(0deg, rgba(255, 194, 64, 0), rgb(255, 194, 64), rgb(255, 196, 244), rgb(150, 235, 235), rgba(150, 235, 235, 0));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#181f1f` | text, border, background | 858 |
| `#ffffff` | background, text, border | 319 |
| `#000000` | text, border, background | 193 |
| `#374151` | text, border | 18 |
| `#d1d5db` | border | 17 |
| `#96ebeb` | background, border | 16 |
| `#dcf2eb` | background | 15 |
| `#ebf7f3` | background, border | 5 |
| `#1f3233` | background | 3 |
| `#ffc7f5` | background | 1 |
| `#f56565` | text | 1 |
| `#516fea` | border | 1 |

## Typography

### Font Families

- **Grit-Regular** — used for body (539 elements)
- **ABCDiatypeExpanded-Bold** — used for all (67 elements)
- **Times New Roman** — used for body (26 elements)
- **ABCDiatype-Regular** — used for body (10 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 82px | 5.125rem | 400 | 90.2px | -1.64px | h1 |
| 78px | 4.875rem | 400 | 89.7px | -0.78px | h2, h6 |
| 56px | 3.5rem | 400 | 67.2px | normal | div, p |
| 40px | 2.5rem | 400 | 48px | -0.4px | h3 |
| 30px | 1.875rem | 400 | 30px | normal | a, input, button |
| 20px | 1.25rem | 400 | 24px | normal | div, header, a, svg |
| 18px | 1.125rem | 400 | 21.6px | normal | span |
| 16px | 1rem | 400 | 24px | normal | html, head, title, meta |
| 14px | 0.875rem | 500 | 17.5px | normal | label, span, div, input |
| 12px | 0.75rem | 400 | 24px | normal | button, h2, span, div |
| 10px | 0.625rem | 400 | 12px | normal | p, span, br, a |

### Heading Scale

```css
h1 { font-size: 82px; font-weight: 400; line-height: 90.2px; }
h2 { font-size: 78px; font-weight: 400; line-height: 89.7px; }
h3 { font-size: 40px; font-weight: 400; line-height: 48px; }
h2 { font-size: 20px; font-weight: 400; line-height: 24px; }
h2 { font-size: 12px; font-weight: 400; line-height: 24px; }
```

### Body Text

```css
body { font-size: 20px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (695x), `500` (3x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-32 | 32px | 2rem |
| spacing-41 | 41px | 2.5625rem |
| spacing-48 | 48px | 3rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-112 | 112px | 7rem |
| spacing-120 | 120px | 7.5rem |
| spacing-126 | 126px | 7.875rem |
| spacing-157 | 157px | 9.8125rem |
| spacing-180 | 180px | 11.25rem |
| spacing-200 | 200px | 12.5rem |
| spacing-229 | 229px | 14.3125rem |
| spacing-240 | 240px | 15rem |
| spacing-320 | 320px | 20rem |
| spacing-400 | 400px | 25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 1 |
| full | 40px | 9 |
| full | 54px | 7 |
| full | 64px | 17 |
| full | 9999px | 10 |

## CSS Custom Properties

### Colors

```css
--fui-color: #374151;
--fui-primary-color: #516fea;
--fui-primary-color-hover: #2349e5;
--fui-border: 0 solid #d1d5db;
--fui-border-radius: 0.25rem;
--fui-border-color: #d1d5db;
--fui-focus-border-color: #a4cafe;
--fui-loading-border-width: 2px;
--fui-alert-error-bg-color: #fdf2f2;
--fui-alert-error-color: #771d1d;
--fui-alert-success-bg-color: #f3faf7;
--fui-alert-success-color: #03543f;
--fui-btn-border-style: none;
--fui-btn-border: 1px solid transparent;
--fui-submit-btn-color: #fff;
--fui-submit-btn-color-hover: #fff;
--fui-submit-btn-spinner-color: #fff;
--fui-tab-border: 1px solid transparent;
--fui-tab-active-bg-color: #fff;
--fui-tab-active-border-bottom-color: transparent;
--fui-progress-color: #fff;
--fui-label-error-color: #771d1d;
--fui-label-error-border-color: #f8b4b4;
--fui-check-bg-color: #f0f1f4;
--fui-check-label-bg-color: #fff;
--fui-check-check-border-radius: 2px;
--fui-check-check-bg-image: url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath fill='%23fff' d='M6.564.75l-3.59 3.612-1.538-1.55L0 4.26 2.974 7.25 8 2.193z'/%3E%3C/svg%3E");
--fui-check-check-bg-size: 8px auto;
--fui-check-radio-border-radius: 50%;
--fui-check-radio-bg-image: url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3E%3Ccircle r='3' fill='%23fff'/%3E%3C/svg%3E");
--fui-check-radio-bg-size: 8px auto;
--fui-input-background-color: #fff;
--fui-input-error-color: #771d1d;
--fui-input-error-border-color: #f8b4b4;
--fui-repeater-add-btn-bg-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 384 512'%3E%3Cpath fill='currentColor' d='M368 224H224V80c0-8.84-7.16-16-16-16h-32c-8.84 0-16 7.16-16 16v144H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h144v144c0 8.84 7.16 16 16 16h32c8.84 0 16-7.16 16-16V288h144c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z'/%3E%3C/svg%3E");
--fui-repeater-remove-btn-border-radius: 50%;
--fui-repeater-remove-btn-icon-bg-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 512'%3E%3Cpath fill='currentColor' d='m207.6 256 107.72-107.72c6.23-6.23 6.23-16.34 0-22.58l-25.03-25.03c-6.23-6.23-16.34-6.23-22.58 0L160 208.4 52.28 100.68c-6.23-6.23-16.34-6.23-22.58 0L4.68 125.7c-6.23 6.23-6.23 16.34 0 22.58L112.4 256 4.68 363.72c-6.23 6.23-6.23 16.34 0 22.58l25.03 25.03c6.23 6.23 16.34 6.23 22.58 0L160 303.6l107.72 107.72c6.23 6.23 16.34 6.23 22.58 0l25.03-25.03c6.23-6.23 6.23-16.34 0-22.58L207.6 256z'/%3E%3C/svg%3E");
--fui-select-bg-position: right 0.25rem center;
--fui-select-bg-size: 1.5em 1.5em;
--fui-select-bg-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='m7 7 3-3 3 3m0 6-3 3-3-3' stroke='%239fa6b2' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
--fui-table-border-collapse: collapse;
--fui-table-add-btn-bg-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 384 512'%3E%3Cpath fill='currentColor' d='M368 224H224V80c0-8.84-7.16-16-16-16h-32c-8.84 0-16 7.16-16 16v144H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h144v144c0 8.84 7.16 16 16 16h32c8.84 0 16-7.16 16-16V288h144c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16z'/%3E%3C/svg%3E");
--fui-table-remove-btn-border-radius: 50%;
--fui-table-remove-btn-bg-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 512'%3E%3Cpath fill='currentColor' d='m207.6 256 107.72-107.72c6.23-6.23 6.23-16.34 0-22.58l-25.03-25.03c-6.23-6.23-16.34-6.23-22.58 0L160 208.4 52.28 100.68c-6.23-6.23-16.34-6.23-22.58 0L4.68 125.7c-6.23 6.23-6.23 16.34 0 22.58L112.4 256 4.68 363.72c-6.23 6.23-6.23 16.34 0 22.58l25.03 25.03c6.23 6.23 16.34 6.23 22.58 0L160 303.6l107.72 107.72c6.23 6.23 16.34 6.23 22.58 0l25.03-25.03c6.23-6.23 6.23-16.34 0-22.58L207.6 256z'/%3E%3C/svg%3E");
--fui-signature-bg: #f9fafb;
--fui-signature-remove-btn-border-radius: 50%;
--fui-signature-remove-btn-icon-bg-image: url("data:image/svg+xml;charset=utf-8,%3Csvg aria-hidden='true' data-prefix='far' data-icon='times' class='svg-inline--fa fa-times fa-w-10' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 512'%3E%3Cpath fill='currentColor' d='m207.6 256 107.72-107.72c6.23-6.23 6.23-16.34 0-22.58l-25.03-25.03c-6.23-6.23-16.34-6.23-22.58 0L160 208.4 52.28 100.68c-6.23-6.23-16.34-6.23-22.58 0L4.68 125.7c-6.23 6.23-6.23 16.34 0 22.58L112.4 256 4.68 363.72c-6.23 6.23-6.23 16.34 0 22.58l25.03 25.03c6.23 6.23 16.34 6.23 22.58 0L160 303.6l107.72 107.72c6.23 6.23 16.34 6.23 22.58 0l25.03-25.03c6.23-6.23 6.23-16.34 0-22.58L207.6 256z'/%3E%3C/svg%3E");
--tw-ring-shadow: 0 0 #0000;
--tw-border-spacing-x: 0;
--tw-ring-color: rgb(59 130 246 / .5);
--tw-ring-offset-color: #fff;
--tw-ring-offset-width: 0px;
--tw-shadow-colored: 0 0 #0000;
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-inset: ;
--tw-border-spacing-y: 0;
```

### Spacing

```css
--fui-font-size: 16px;
--fui-loading-margin-top: -0.5rem;
--fui-loading-margin-left: -0.5rem;
--fui-alert-padding: 1rem;
--fui-alert-font-size: 0.875rem;
--fui-alert-margin-bottom: 1rem;
--fui-btn-font-size: 0.875rem;
--fui-btn-white-space: nowrap;
--fui-btn-padding: 0.5rem 1rem;
--fui-btn-container-padding: 1rem 0 0 0;
--fui-btn-container-margin: 0 -0.5rem 0 -0.5rem;
--fui-btn-margin: 0 0.5rem 0 0.5rem;
--fui-title-margin: 0 0 1rem;
--fui-title-font-size: 1.4rem;
--fui-page-title-margin: 0 0 1rem;
--fui-page-title-font-size: 1.125rem;
--fui-tabs-margin-bottom: 1rem;
--fui-tabs-font-size: 0.875rem;
--fui-tab-padding: 0.5rem 1rem;
--fui-tab-margin-bottom: -1px;
--fui-progress-font-size: 0.8rem;
--fui-error-font-size: 0.875rem;
--fui-error-margin-top: 0.5rem;
--fui-label-font-size: 0.875rem;
--fui-label-margin: 0.5rem;
--fui-instructions-font-size: 0.875rem;
--fui-instructions-margin: 0.5rem;
--fui-check-font-size: 0.875rem;
--fui-check-margin-bottom: 0.25rem;
--fui-check-margin-right: 1rem;
--fui-check-label-padding-left: 1.8rem;
--fui-group-padding: 1rem;
--fui-input-font-size: 0.875rem;
--fui-input-padding: 0.5rem 0.75rem;
--fui-repeater-row-padding: 1rem;
--fui-repeater-row-margin-bottom: 1rem;
--fui-repeater-add-btn-padding-left: 2rem;
--fui-repeater-remove-btn-padding: 13px;
--fui-select-option-padding: 0.1rem 0.4rem;
--fui-select-padding-right: 2rem;
--fui-table-margin-bottom: 1rem;
--fui-table-row-padding: 0.2rem;
--fui-table-th-font-size: 0.75rem;
--fui-table-add-btn-padding-left: 2rem;
--fui-table-remove-btn-padding: 13px;
--fui-signature-remove-btn-padding: 13px;
--fui-summary-padding: 1rem;
--tw-numeric-spacing: ;
--tw-contain-size: ;
```

### Typography

```css
--fui-font: -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Oxygen,Ubuntu,Cantarell,Fira Sans,Droid Sans,Helvetica Neue,sans-serif;
--fui-alert-line-height: 1.25rem;
--fui-alert-font-weight: 500;
--fui-btn-line-height: 1.5;
--fui-btn-text-align: center;
--fui-btn-text-decoration: none;
--fui-btn-font-weight: 500;
--fui-link-text-decoration: underline;
--fui-title-font-weight: 700;
--fui-page-title-font-weight: 600;
--fui-tab-active-font-weight: 500;
--fui-progress-font-weight: 500;
--fui-label-line-height: 1.25;
--fui-label-font-weight: 500;
--fui-instructions-line-height: 1.25;
--fui-check-line-height: 1.5;
--fui-check-label-line-height: 1.5rem;
--fui-input-line-height: 1.5;
--fui-repeater-remove-btn-text-indent: -9999px;
--fui-table-th-text-align: inherit;
--fui-table-th-font-weight: 600;
--fui-table-remove-btn-text-indent: -9999px;
--fui-signature-remove-btn-text-indent: -9999px;
```

### Shadows

```css
--fui-focus-shadow: 0 0 0 3px rgba(164,202,254,.45);
--fui-input-error-box-shadow-focus: 0 0 0 3px hsla(0,83%,84%,.45);
--tw-drop-shadow: ;
--tw-shadow: 0 0 #0000;
```

### Other

```css
--fui-error: #f56565;
--fui-success: #00ae2a;
--fui-gray-100: #f3f4f6;
--fui-gray-200: #e5e7eb;
--fui-gray-300: #d1d5db;
--fui-gray-400: #9ca3af;
--fui-gray-500: #6b7280;
--fui-gray-600: #4b5563;
--fui-gray-700: #374151;
--fui-gray-800: #1f2937;
--fui-gray-900: #111827;
--fui-field-gutter: 1rem;
--fui-field-min-width-2col: 15rem;
--fui-field-min-width-3col: 12rem;
--fui-field-min-width-4col: 10rem;
--fui-field-min-width-5col: 8rem;
--fui-loading-min-height: 1rem;
--fui-loading-height: 1rem;
--fui-loading-width: 1rem;
--fui-loading-animation: loading 0.5s infinite linear;
--fui-loading-left: 50%;
--fui-loading-top: calc(50% - 1px);
--fui-loading-z-index: 1;
--fui-btn-display: inline-block;
--fui-btn-vertical-align: middle;
--fui-btn-transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;
--fui-btn-transition-timing-function: cubic-bezier(0.4,0,0.2,1);
--fui-btn-transition-duration: 0.15s;
--fui-btn-opacity-disabled: 0.65;
--fui-link-transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;
--fui-link-transition-timing-function: cubic-bezier(0.4,0,0.2,1);
--fui-link-transition-duration: 0.15s;
--fui-progress-height: 1.2rem;
--fui-progress-bar-transition: width 0.3s ease;
--fui-check-label-top: 5px;
--fui-check-label-width: 1rem;
--fui-check-label-height: 1rem;
--fui-check-label-transition: all 0.15s cubic-bezier(0.4,0,0.2,1);
--fui-input-width: 100%;
--fui-input-transition-property: background-color,border-color,color,fill,stroke,opacity,box-shadow,transform;
--fui-input-transition-timing-function: cubic-bezier(0.4,0,0.2,1);
--fui-input-transition-duration: 0.15s;
--fui-repeater-add-btn-top: 0.75rem;
--fui-repeater-add-btn-left: 0.75rem;
--fui-repeater-add-btn-width: 14px;
--fui-repeater-add-btn-height: 14px;
--fui-repeater-remove-btn-top: 0;
--fui-repeater-remove-btn-right: -14px;
--fui-repeater-remove-btn-transform: translateY(-50%);
--fui-repeater-remove-btn-height: 0;
--fui-repeater-remove-btn-width: 0;
--fui-repeater-remove-btn-icon-top: 50%;
--fui-repeater-remove-btn-icon-left: 50%;
--fui-repeater-remove-btn-icon-width: 9px;
--fui-repeater-remove-btn-icon-height: 14px;
--fui-repeater-remove-btn-icon-transform: translate(-50%,-50%);
--fui-table-width: 100%;
--fui-table-add-btn-top: 0.75rem;
--fui-table-add-btn-left: 0.75rem;
--fui-table-add-btn-width: 14px;
--fui-table-add-btn-height: 14px;
--fui-table-remove-btn-top: 50%;
--fui-table-remove-btn-left: 50%;
--fui-table-remove-btn-width: 9px;
--fui-table-remove-btn-height: 14px;
--fui-table-remove-btn-transform: translate(-50%,-50%);
--fui-signature-width: 100%;
--fui-signature-height: 8rem;
--fui-signature-remove-btn-top: 0;
--fui-signature-remove-btn-right: -14px;
--fui-signature-remove-btn-transform: translateY(-50%);
--fui-signature-remove-btn-height: 0;
--fui-signature-remove-btn-width: 0;
--fui-signature-remove-btn-icon-top: 50%;
--fui-signature-remove-btn-icon-left: 50%;
--fui-signature-remove-btn-icon-width: 9px;
--fui-signature-remove-btn-icon-height: 14px;
--fui-signature-remove-btn-icon-transform: translate(-50%,-50%);
--tw-backdrop-sepia: ;
--tw-sepia: ;
--tw-ordinal: ;
--tw-contain-style: ;
--tw-backdrop-invert: ;
--tw-backdrop-grayscale: ;
--tw-hue-rotate: ;
--tw-pan-y: ;
--tw-rotate: 0;
--vh: 8px;
--tw-gradient-via-position: ;
--tw-scroll-snap-strictness: proximity;
--tw-grayscale: ;
--tw-backdrop-hue-rotate: ;
--tw-gradient-to-position: ;
--tw-numeric-fraction: ;
--tw-saturate: ;
--tw-skew-y: 0;
--tw-slashed-zero: ;
--tw-backdrop-opacity: ;
--tw-gradient-from-position: ;
--tw-contain-paint: ;
--tw-pinch-zoom: ;
--tw-backdrop-saturate: ;
--tw-brightness: ;
--tw-scale-y: 1;
--tw-backdrop-contrast: ;
--tw-backdrop-brightness: ;
--tw-pan-x: ;
--tw-translate-y: 0;
--tw-contrast: ;
--tw-skew-x: 0;
--tw-backdrop-blur: ;
--tw-translate-x: 0;
--tw-scale-x: 1;
--tw-blur: ;
--tw-invert: ;
--tw-numeric-figure: ;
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
| sm | 420px | max-width |
| sm | 479px | max-width |
| sm | 480px | min-width |
| sm | 639px | max-width |
| md | 768px | min-width |
| md | 769px | min-width |
| 900px | 900px | min-width |
| 1200px | 1200px | min-width |
| xl | 1280px | min-width |
| 1400px | 1400px | min-width |
| 1800px | 1800px | min-width |
| 2300px | 2300px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.3s`, `0.15s`, `0.05s`

### Common Transitions

```css
transition: all;
transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s;
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s, background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s, border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s, text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s, fill 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s, stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.05s;
```

### Keyframe Animations

**loading**
```css
@keyframes loading {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**mmfadeIn**
```css
@keyframes mmfadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**mmfadeIn**
```css
@keyframes mmfadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**mmfadeOut**
```css
@keyframes mmfadeOut {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**mmfadeOut**
```css
@keyframes mmfadeOut {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
```

**mmslideIn**
```css
@keyframes mmslideIn {
  0% { transform: translateY(15%); }
  100% { transform: translateY(0px); }
}
```

**mmslideIn**
```css
@keyframes mmslideIn {
  0% { transform: translateY(15%); }
  100% { transform: translateY(0px); }
}
```

**mmslideOut**
```css
@keyframes mmslideOut {
  0% { transform: translateY(0px); }
  100% { transform: translateY(-10%); }
}
```

**mmslideOut**
```css
@keyframes mmslideOut {
  0% { transform: translateY(0px); }
  100% { transform: translateY(-10%); }
}
```

**loading**
```css
@keyframes loading {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (33 instances)

```css
.button {
  background-color: rgb(24, 31, 31);
  color: rgb(24, 31, 31);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Inputs (13 instances)

```css
.input {
  color: rgb(255, 255, 255);
  border-color: rgb(255, 255, 255);
  border-radius: 0px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (49 instances)

```css
.link {
  color: rgb(24, 31, 31);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (31 instances)

```css
.navigatio {
  background-color: rgba(220, 242, 235, 0.6);
  color: rgb(24, 31, 31);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (2 instances)

```css
.foote {
  color: rgb(24, 31, 31);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 20px;
}
```

### Modals (1 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(24, 31, 31, 0.4);
  padding: 0px 34px 0px 34px;
  border-radius: 54px;
  border: 1px solid rgb(24, 31, 31);
  font-size: 30px;
  font-weight: 400;
```

### Button — 8 instances, 4 variants

**Variant 1** (1 instance)

```css
  background: rgb(24, 31, 31);
  color: rgb(255, 255, 255);
  padding: 0px 34px 0px 34px;
  border-radius: 54px;
  border: 0px none rgb(81, 111, 234);
  font-size: 30px;
  font-weight: 500;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(24, 31, 31, 0.4);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgba(24, 31, 31, 0.4);
  font-size: 12px;
  font-weight: 400;
```

**Variant 3** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
```

**Variant 4** (1 instance)

```css
  background: rgba(220, 242, 235, 0.6);
  color: rgb(24, 31, 31);
  padding: 11px 14px 11px 14px;
  border-radius: 64px;
  border: 0px solid rgb(24, 31, 31);
  font-size: 12px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(220, 242, 235, 0.6);
  color: rgb(24, 31, 31);
  padding: 5px 10px 5px 10px;
  border-radius: 9999px;
  border: 0px solid rgb(24, 31, 31);
  font-size: 20px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
```

## Layout System

**24 grid containers** and **141 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1216px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 19x |
| 2-column | 5x |

### Grid Templates

```css
grid-template-columns: 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px;
gap: normal 12px;
grid-template-columns: 608px 608px;
grid-template-columns: 608px 608px;
grid-template-columns: 608px 608px;
grid-template-columns: 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px 90.3281px;
gap: normal 12px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/wrap | 20x |
| row/nowrap | 104x |
| column/nowrap | 17x |

**Gap values:** `16px`, `4px`, `4px normal`, `normal 12px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 4 | Yes | 12107px |
| tablet (768px) | 16px | Yes | 12 | No | 12853px |
| desktop (1280px) | 16px | Yes | 12 | No | 12479px |
| wide (1920px) | 16px | Yes | 12 | No | 15307px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `44px` → `64px`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `4` → `12`
- Page height: `12107px` → `12853px`

**768px → 1280px** (tablet → desktop):
- H1 size: `64px` → `82px`
- Page height: `12853px` → `12479px`

**1280px → 1920px** (desktop → wide):
- H1 size: `82px` → `106px`
- Page height: `12479px` → `15307px`

## Interaction States

### Button States

**"All partnerships"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(31, 38, 38);
background-color: rgb(24, 31, 31) → rgb(146, 229, 229);
border-color: rgb(255, 255, 255) → rgb(31, 38, 38);
opacity: 0 → 1;
outline: rgb(255, 255, 255) none 3px → rgb(31, 38, 38) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(24, 31, 31);
background-color: rgb(24, 31, 31) → rgb(150, 235, 235);
border-color: rgb(255, 255, 255) → rgb(24, 31, 31);
opacity: 0 → 1;
outline: rgb(255, 255, 255) none 3px → rgb(24, 31, 31) none 3px;
```

**"There’s more happening"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(24, 31, 31);
background-color: rgb(24, 31, 31) → rgb(150, 235, 235);
border-color: rgb(255, 255, 255) → rgb(24, 31, 31);
opacity: 0 → 1;
outline: rgb(255, 255, 255) none 3px → rgb(24, 31, 31) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(24, 31, 31);
background-color: rgb(24, 31, 31) → rgb(150, 235, 235);
border-color: rgb(255, 255, 255) → rgb(24, 31, 31);
opacity: 0 → 1;
outline: rgb(255, 255, 255) none 3px → rgb(24, 31, 31) none 3px;
```

**"Sign up"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(24, 31, 31);
background-color: rgb(24, 31, 31) → rgb(150, 235, 235);
border-color: rgb(81, 111, 234) → rgb(150, 235, 235);
outline: rgb(255, 255, 255) none 3px → rgb(24, 31, 31) none 0px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(24, 31, 31);
background-color: rgb(24, 31, 31) → rgb(150, 235, 235);
border-color: rgb(81, 111, 234) → rgb(24, 31, 31);
outline: rgb(255, 255, 255) none 3px → rgb(24, 31, 31) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 8 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#181f1f` | 16.74:1 | AAA |
| `#181f1f` | `#ebf7f3` | 15.25:1 | AAA |

## Design System Score

**Overall: 84/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)
- 12 !important rules — prefer specificity over overrides
- 81% of CSS is unused — consider purging
- 3901 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 0deg | 5 | complex |

```css
background: linear-gradient(0deg, rgba(255, 194, 64, 0), rgb(255, 194, 64), rgb(255, 196, 244), rgb(150, 235, 235), rgba(150, 235, 235, 0));
```

## Z-Index Map

**8 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 200,200 | div |
| sticky | 10,51 | div.f.l.e.x. .r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x.-.w.r.a.p. .w.r.a.p.p.e.r, div.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .f.l.e.x.-.w.r.a.p. .w.-.f.u.l.l, picture.v.i.d.e.o.-.p.o.s.t.e.r.-.i.m.a.g.e. .o.b.j.e.c.t.-.c.o.v.e.r. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.1.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e |
| base | 0,0 | div.h.i.d.d.e.n. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .1.4.0.0.p.x.:.b.l.o.c.k. .b.g.-.[.#.E.B.F.7.F.3.], div.b.l.o.c.k. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .1.4.0.0.p.x.:.h.i.d.d.e.n. .b.g.-.[.#.E.B.F.7.F.3.], div.h.i.d.d.e.n. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .w.-.f.u.l.l. .h.-.f.u.l.l. .1.4.0.0.p.x.:.b.l.o.c.k. .b.g.-.[.#.E.B.F.7.F.3.] |

## SVG Icons

**5 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 4 |
| xl | 1 |

**Icon colors:** `rgb(255, 255, 255)`, `rgb(24, 31, 31)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| ABCDiatype-Regular | self-hosted | normal | normal |
| ABCDiatypeExpanded-Bold | self-hosted | 700 | normal |
| Grit-Regular | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| hero | 12 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 16:9 (9x), 1:1 (3x), 3:4 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `50ms` | 50 |
| `xs` | `150ms` | 150 |
| `md` | `300ms` | 300 |

### Easing Families

- **custom** (70 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Component Anatomy

### button — 10 instances

**Slots:** label
**Sizes:** lg · xs

## Brand Voice

**Tone:** friendly · **Pronoun:** we-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **copy** (4)
- **sign** (1)
- **cookies** (1)
- **close** (1)
- **show** (1)
- **reject** (1)
- **accept** (1)

### Button Copy Patterns

- "copy" (4×)
- "sign up" (1×)
- "cookies" (1×)
- "close" (1×)
- "show details" (1×)
- "reject all" (1×)
- "accept all" (1×)

### Sample Headings

> Never be the same again
> Wise
> Papier
> Palmetto
> Tilt
> Never be the same again
> Wise
> Papier
> Palmetto
> Tilt

## Page Intent

**Type:** `landing` (confidence 0.59)
**Description:** Average is easy. We're not interested in average. Ragged Edge helps the world’s most ambitious brands commit to a different reality.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): logo-wall → nav → pricing-table → logo-wall → nav → content → nav → footer → pricing-table → footer → cta → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | logo-wall | — | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | pricing-table | Never be the same again | 0.9 |
| 3 | logo-wall | — | 0.85 |
| 4 | nav | — | 0.9 |
| 5 | content | Never be the same again | 0.3 |
| 6 | pricing-table | Wise | 0.9 |
| 7 | footer | From the edge to your inbox | 0.95 |
| 8 | cta | From the edge to your inbox | 0.75 |
| 9 | content | — | 0.3 |
| 10 | nav | We use cookies | 0.4 |
| 11 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.246 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `3d-render` (confidence 1)
**Counts:** total 13, svg 13, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.6)

Evidence:
- tailwind-like class density 60%

## Component Screenshots

5 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| input--default | 0 | 508 × 78 | `screenshots/input-default-0.png` |
| button--default | 0 | 173 × 78 | `screenshots/button-default-0.png` |
| button--default | 1 | 40 × 24 | `screenshots/button-default-1.png` |
| button--default | 2 | 40 × 24 | `screenshots/button-default-2.png` |
| button--default--xs | 0 | 87 × 34 | `screenshots/button-default-xs-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Grit-Regular` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
