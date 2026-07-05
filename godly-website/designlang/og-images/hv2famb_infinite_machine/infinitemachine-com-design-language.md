# Design Language: Olto – Eclectic Vehicle — Infinite Machine

> Extracted from `https://www.infinitemachine.com/olto/eclectic-vehicle` on July 5, 2026
> 1213 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#cc3732` | rgb(204, 55, 50) | hsl(2, 61%, 50%) | 14 |
| Secondary | `#00ff38` | rgb(0, 255, 56) | hsl(133, 100%, 50%) | 1 |
| Accent | `#ffdede` | rgb(255, 222, 222) | hsl(0, 100%, 94%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2160 |
| `#ffffff` | hsl(0, 0%, 100%) | 183 |
| `#0d0d0d` | hsl(0, 0%, 5%) | 93 |
| `#9ca3b0` | hsl(219, 11%, 65%) | 93 |
| `#e5e7eb` | hsl(220, 13%, 91%) | 54 |
| `#3c3e44` | hsl(225, 6%, 25%) | 22 |
| `#6b7280` | hsl(220, 9%, 46%) | 16 |
| `#6a6a6a` | hsl(0, 0%, 42%) | 14 |
| `#1a1a1a` | hsl(0, 0%, 10%) | 9 |
| `#959699` | hsl(225, 2%, 59%) | 6 |
| `#616161` | hsl(0, 0%, 38%) | 6 |
| `#333333` | hsl(0, 0%, 20%) | 6 |

### Background Colors

Used on large-area elements: `#ffffff`, `#f8f8f8`, `#ededed`, `#000000`, `#131313`, `#f20007`

### Text Colors

Text color palette: `#000000`, `#0a0a0a`, `#959699`, `#616161`, `#ffffff`, `#6a6a6a`, `#cc3732`, `#111111`, `#555555`, `#333333`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 2160 |
| `#ffffff` | background, text, border | 183 |
| `#0d0d0d` | text, border, background | 93 |
| `#9ca3b0` | text, border | 93 |
| `#e5e7eb` | background, border | 54 |
| `#3c3e44` | text, border | 22 |
| `#6b7280` | text, border | 16 |
| `#6a6a6a` | text, border | 14 |
| `#cc3732` | background, border, text | 14 |
| `#1a1a1a` | background, text, border | 9 |
| `#959699` | text, border | 6 |
| `#616161` | text, border | 6 |
| `#333333` | text, border | 6 |
| `#e5e5e5` | border, background | 4 |
| `#d0d0d0` | border | 3 |
| `#555555` | text, border | 2 |
| `#767676` | border | 1 |
| `#00ff38` | background | 1 |
| `#ffdede` | background | 1 |
| `#f20007` | background | 1 |

## Typography

### Font Families

- **Helvetica Now Display** — used for all (966 elements)
- **Cal Sans** — used for all (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 58px | 3.625rem | 500 | 58px | -0.58px | div |
| 29.7194px | 1.8575rem | 400 | 29.7194px | normal | p |
| 26px | 1.625rem | 400 | 26px | normal | div |
| 24.147px | 1.5092rem | 400 | 36.2205px | normal | div, svg, path |
| 24px | 1.5rem | 400 | 36px | normal | div, h3, input |
| 22.2895px | 1.3931rem | 400 | 25.8559px | normal | p, br |
| 22px | 1.375rem | 500 | 33px | normal | label, input |
| 18.5746px | 1.1609rem | 500 | 22.2895px | normal | h3, div, a, svg |
| 18px | 1.125rem | 400 | normal | 1.08px | input |
| 16.7171px | 1.0448rem | 400 | 20.0606px | normal | a, div |
| 15px | 0.9375rem | 400 | 22.5px | normal | p, input |
| 14.8597px | 0.9287rem | 400 | 22.2895px | normal | body, div, noscript, style |
| 13.0022px | 0.8126rem | 400 | 18.2031px | normal | div, p, span |
| 13px | 0.8125rem | 500 | 19.5px | normal | div |
| 12.0735px | 0.7546rem | 400 | 16.0577px | normal | div, br, a |

### Heading Scale

```css
h3 { font-size: 24px; font-weight: 400; line-height: 36px; }
h3 { font-size: 18.5746px; font-weight: 500; line-height: 22.2895px; }
h1 { font-size: 11.6091px; font-weight: 400; line-height: 16.2528px; }
```

### Body Text

```css
body { font-size: 14.8597px; font-weight: 400; line-height: 22.2895px; }
```

### Font Weights in Use

`400` (1091x), `500` (118x), `600` (3x), `700` (1x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-37 | 37px | 2.3125rem |
| spacing-40 | 40px | 2.5rem |
| spacing-44 | 44px | 2.75rem |
| spacing-52 | 52px | 3.25rem |
| spacing-56 | 56px | 3.5rem |
| spacing-59 | 59px | 3.6875rem |
| spacing-72 | 72px | 4.5rem |
| spacing-80 | 80px | 5rem |
| spacing-89 | 89px | 5.5625rem |
| spacing-100 | 100px | 6.25rem |
| spacing-115 | 115px | 7.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 1px | 44 |
| md | 6px | 2 |
| xl | 19px | 1 |
| full | 50px | 46 |
| full | 999px | 1 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(229, 229, 229, 0) 0px 0px 0px 0px;
```

**xs** — blur: 0px
```css
box-shadow: rgba(229, 229, 229, 0) 0px 1px 0px 0px;
```

**md** — blur: 12px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 2px 12px 0px;
```

## CSS Custom Properties

### Colors

```css
--border-–-e5e5e5: #e5e5e5;
--rev-color-brand: #1e1e21;
--rev-color-brandLight: rgb(196, 196, 196);
--rev-color-carbonGray: rgb(24 24 27);
--rev-color-grapheneGray: rgb(50 50 50);
--rev-color-grapheneGrayTranslucent: rgb(50 50 50 / 75%);
--rev-color-coolGray: rgb(113 113 122);
--rev-color-compositeGray: rgb(138 142 148);
--rev-color-gunmetalGray: rgb(188 188 188);
--rev-color-silverGray: rgb(222 226 230);
--rev-color-aluminumGray: rgb(233 236 239);
--rev-color-dustyGray: rgb(244 244 245);
--rev-color-mistGray: rgb(248 249 250);
--rev-color-vaporGray: rgb(250 250 250);
--rev-color-forestGreen: rgb(22 163 74);
--rev-color-cherryRed: rgb(243 84 33);
--rev-color-backgroundPrimary: white;
--rev-color-backgroundSecondary: #fafafa;
--rev-color-backgroundTertiary: #e5e5e5;
--rev-color-backgroundInvertPrimary: var(--rev-color-carbonGray);
--rev-color-textPrimary: black;
--rev-color-textSecondary: #666;
--rev-color-textTertiary: var(--rev-color-coolGray);
--rev-color-textQuaternary: var(--rev-color-compositeGray);
--rev-color-textInvertPrimary: var(--rev-color-vaporGray);
--rev-color-textSuccess: #00805e;
--rev-color-textDestructive: #d32733;
--rev-color-textError-temp: #d32733;
--rev-color-textErrorDark-temp: #750008;
--rev-color-textErrorLight-temp: #fef6f7;
--rev-color-textDisabled: #999;
--rev-color-separatorPrimary: var(--rev-color-carbonGray);
--rev-color-separatorSecondary: var(--rev-color-gunmetalGray);
--rev-color-separatorTertiary: var(--rev-color-silverGray);
--rev-color-error: var(--rev-color-cherryRed);
--rev-color-success: var(--rev-color-forestGreen);
--rev-color-controlFillDisabled: var(--rev-color-aluminumGray);
--rev-color-menuHighlight: rgba(0, 0, 0, .05);
--rev-color-menuHighlightOpaque: #f2f2f2;
--rev-color-menuHighlightDestructive: #fef6f7;
--rev-color-controlFocusGlow: var(--rev-color-brandLight);
--rev-color-controlFillPrimary: var(--rev-color-backgroundSecondary);
--rev-color-controlFillSecondary: rgba(0, 0, 0, .05);
--rev-color-controlSeparator: var(--rev-color-separatorTertiary);
--rev-color-controlTextPrimary: var(--rev-color-textPrimary);
--rev-color-fill1: rgba(0, 0, 0, .2);
--rev-color-controlOutline: rgba(0, 0, 0, .1);
--rev-color-controlOutlineHover-temp: rgba(0, 0, 0, .6);
--rev-color-controlOutlineSelected-temp: rgba(0, 0, 0, .8);
--rev-color-controlOutlineTextInput-temp: rgba(0, 0, 0, .4);
--rev-color-controlBackgroundPrimary: rgba(255, 255, 255, .6);
--rev-color-controlBackgroundHover-temp: rgba(0, 0, 0, .05);
--rev-color-controlHoverHighlight-temp: rgba(0, 0, 0, .1);
--rev-color-controlPressedHighlight-temp: rgba(0, 0, 0, .2);
--rev-color-divider-temp: rgba(0, 0, 0, .1);
--rev-color-textInputBackground: var(--rev-color-mistGray);
--rev-color-tableSeparator: #f2f2f2;
--rev-color-tempfill1: #ccc;
--rev-color-tempfill2: #f2f2f2;
--rev-color-tempfill3: rgba(0, 0, 0, .03);
--rev-color-tempfill4: #f5f5f5;
--rev-color-controlFillDisabledSecondary-temp: rgba(0, 0, 0, .05);
--rev-color-controlFillDisabledPrimary-temp: #e5e5e5;
--rev-color-controlSeparatorRollover-temp: rgba(0, 0, 0, .8);
--rev-color-controlFillRollover-temp: #333;
--rev-color-textDisabled-temp: #ccc;
--rev-color-controlBackgroundInvertPrimary-temp: rgba(0, 0, 0, .4);
--rev-color-controlFill2-temp: rgba(255, 255, 255, .2);
--rev-color-controlFill3-temp: rgba(255, 255, 255, .4);
--rev-color-controlFill4-temp: rgba(0, 0, 0, .03);
--rev-color-overlay-temp: rgba(0, 0, 0, .6);
--rev-color-scrimDark-temp: rgba(0, 0, 0, .6);
--rev-color-scrimBase-temp: rgba(0, 0, 0, .8);
--rev-color-overlayControlHover-temp: rgba(255, 255, 255, .2);
--rev-color-controlOutlineTemp: #666;
--rev-color-controlFillError-temp: #fceeef;
--rev-color-dropzoneBackground: rgba(255, 255, 255, .8);
--rev-color-infoBold: #0074b2;
--rev-color-infoBase: #bde8ff;
--rev-color-infoLight: #ebf8ff;
--rev-color-warningBold: #d97f18;
--rev-color-warningBase: #ffe5c7;
--rev-color-warningLight: #fff5eb;
--rev-color-errorBold: #d9265c;
--rev-color-errorBase: #f7d4de;
--rev-color-errorLight: #fdf4f7;
--rev-color-successBold: #00805e;
--rev-color-successBase: #cdefe3;
--rev-color-successLight: #f0faf7;
--rev-color-positiveBg: #00805e;
--rev-color-positiveFg: #186048;
--rev-color-negativeBg: #d32733;
--rev-color-negativeFg: #b01c27;
--rev-color-informationBg: #0074b2;
--rev-color-informationFg: #124f87;
--rev-color-warningBg: #c66f0c;
--rev-color-warningFg: #ae6109;
--rev-color-neutralBg: #666;
--rev-color-neutralFg: #333;
--rev-color-accentNeutralBold: #666;
--rev-color-accentNeutralLight: #f5f5f5;
--rev-color-accent1Bold: #0d5bf2;
--rev-color-accent1Base: #9ebdfa;
--rev-color-accent1Light: #e7effe;
--rev-color-accent2Bold: #7633cc;
--rev-color-accent2Base: #c8adeb;
--rev-color-accent2Light: #f1ebfa;
--rev-color-accent3Bold: #198079;
--rev-color-accent3Base: #a3ccc9;
--rev-color-accent3Light: #e8f2f2;
--rev-color-accent4Bold: #d9265c;
--rev-color-accent4Base: #f0a8be;
--rev-color-accent4Light: #fbe9ef;
--rev-color-accent5Bold: #ff6333;
--rev-color-accent5Base: #ffc0ad;
--rev-color-accent5Light: #ffefeb;
--rev-color-accent6Bold: #ffc700;
--rev-color-accent6Base: #ffe999;
--rev-color-accent6Light: #fff9e6;
--rev-color-accent7Bold: #40b017;
--rev-color-accent7Base: #b3ff98;
--rev-color-accent7Light: #e8ffdf;
--rev-color-backgroundAccent1-temp: #0541b6;
--rev-color-backgroundAccent2-temp: #011d58;
--rev-color-promotionCardFallbackBg-temp: #011d58;
--rev-gradient-backgroundAccent1-temp: linear-gradient( 90deg, #0d5bf2 50%, #073ca5 75%, #042d7f 87.5%, #011d58 );
--rev-borderRadius-0: 0px;
--rev-borderRadius-4: 4px;
--rev-borderRadius-6: 6px;
--rev-borderRadius-8: 8px;
--rev-borderRadius-10: 10px;
--rev-borderRadius-12: 12px;
--rev-borderRadius-16: 16px;
--rev-borderRadius-20: 20px;
--rev-borderRadius-24: 24px;
--rev-borderRadius-32: 32px;
--rev-borderRadius-full: 12987px;
--rev-borderRadius-brand: 10px;
--rev-color-accentWakiYellowStrong: #5f4b01;
--rev-color-strokeBase: #e7e7e7;
--rev-color-accentAquaGreenBase: #418b87;
--rev-color-glyphTertiary: #4d4d4d;
--rev-color-surfaceLevel3: #dbdbdb;
--rev-color-surfaceInfoAdaptiveBase: rgba(56, 135, 255, .1);
--rev-color-glyphErrorBase: #cc2936;
--rev-color-strokeStaysWhite: #ffffff;
--rev-color-accentLimeGreenAdaptive: rgba(73, 181, 33, .1);
--rev-color-strokeSuccessBase: #165a43;
--rev-color-overlay20: rgba(0, 0, 0, .2);
--rev-color-effectErrorRing: rgba(231, 85, 95, .2);
--rev-color-surfaceBase: #ffffff;
--rev-color-surfaceSuccessFaded: #e1f4f0;
--rev-color-strokeErrorSubtle: #f6cbce;
--rev-color-surfaceInfoAdaptiveSubtle: rgba(56, 135, 255, .05);
--rev-color-glyphInfoBase: #0a6bff;
--rev-color-strokeLevel01: #dbdbdb;
--rev-color-glyphSuccessBase: #008a66;
--rev-color-glyphStaysWhite: #ffffff;
--rev-color-accentLimeGreenSubtle: #e0ffd1;
--rev-color-overlay60: rgba(0, 0, 0, .6);
--rev-color-strokeFocus: #0d0d0d;
--rev-color-strokeWarningSubtle: #fff0bd;
--rev-color-adaptiveGrayInvertStrong: rgba(255, 255, 255, .2);
--rev-color-glyphInvert: #ffffff;
--rev-color-accentPurpleBase: #7030c0;
--rev-color-accentAquaGreenStrong: #0d4541;
--rev-color-surfaceBrandSubtle: rgb(61.9285714286, 61.9285714286, 68.1214285714);
--rev-color-accentClayBrownStrong: #571400;
--rev-color-surfaceErrorDefault: #cc2936;
--rev-color-accentCherryRedAdaptive: rgba(221, 64, 111, .1);
--rev-color-surfaceBrandDefault: #1e1e21;
--rev-color-surfaceErrorFaded: #fce8eb;
--rev-color-glyphWarningStrong: #7e4607;
--rev-color-surfaceErrorAdaptiveBase: rgba(231, 85, 95, .1);
--rev-color-surfaceErrorSubtle: #ed969d;
--rev-color-surfaceInfoFaded: #d6e7ff;
--rev-color-surfaceSuccessStrong: #00422f;
--rev-color-surfaceLevel1: #f4f4f4;
--rev-color-adaptiveGrayStrong: rgba(0, 0, 0, .1);
--rev-color-strokeLevel02: #cccccc;
--rev-color-accentLimeGreenStrong: #144601;
--rev-color-accentLimeGreenBase: #4ee01a;
--rev-color-surfaceStaysBlack: #0d0d0d;
--rev-color-strokeAdaptiveGrayBase: rgba(0, 0, 0, .02);
--rev-color-surfaceWarningStrong: #7e4607;
--rev-color-accentClayBrownSubtle: #ffece5;
--rev-color-accentWakiYellowAdaptive: rgba(235, 182, 0, .1);
--rev-color-surfaceWarningAdaptiveBase: rgba(233, 154, 62, .1);
--rev-color-strokeAdaptiveGrayStrong: rgba(0, 0, 0, .05);
--rev-color-accentWakiYellowBase: #ebb600;
--rev-color-surfaceWarningAdaptiveSubtle: rgba(233, 154, 62, .05);
--rev-color-accentAquaGreenSubtle: #e4f1f1;
--rev-color-glyphBrandBase: #1e1e21;
--rev-color-glyphDisabled: #969696;
--rev-color-surfaceLevel2: #e7e7e7;
--rev-color-glyphOnBrand: #ffffff;
--rev-color-glyphSuccessStrong: #00422f;
--rev-color-glyphStaysBlack: #1a1a1a;
--rev-color-surfaceErrorAdaptiveStrong: rgba(231, 85, 95, .3);
--rev-color-surfaceWarningFaded: #fff0e0;
--rev-color-surfaceInfoSubtle: #80b1ff;
--rev-color-surfaceErrorAdaptiveSubtle: rgba(231, 85, 95, .05);
--rev-color-surfaceSuccessDefault: #008a66;
--rev-color-accentCherryRedSubtle: #f8e2ea;
--rev-color-adaptiveGrayStaysBlack: rgba(0, 0, 0, .6);
--rev-color-accentCherryRedStrong: #62192e;
--rev-color-surfaceStaysWhite: #ffffff;
--rev-color-surfaceInfoDefault: #0057db;
--rev-color-surfaceBrandStrong: rgb(93.8571428571, 93.8571428571, 103.2428571429);
--rev-color-adaptiveGrayStaysWhite: rgba(255, 255, 255, .8);
--rev-color-accentPurpleSubtle: #eae2f8;
--rev-color-glyphWarningBase: #dd8118;
--rev-color-strokeErrorBase: #cc2936;
--rev-color-accentPurpleStrong: #421d71;
--rev-color-accentPurpleAdaptive: rgba(146, 92, 214, .1);
--rev-color-surfaceErrorStrong: #77131a;
--rev-color-surfaceInfoAdaptiveStrong: rgba(56, 135, 255, .3);
--swiper-theme-color: #007aff;
--rev-color-accentWakiYellowSubtle: #fff6d1;
--rev-color-glyphInfoStrong: #012151;
--rev-color-strokeInfoBase: #0057db;
--rev-color-surfaceWarningSubtle: #f7be7d;
--rev-color-glyphPrimary: #1a1a1a;
--rev-color-accentAquaGreenAdaptive: rgba(91, 164, 160, .1);
--rev-color-glyphErrorStrong: #570006;
--rev-color-surfaceInfoStrong: #02398d;
--rev-color-strokeLevel03: #adadad;
--rev-color-strokeSuccessSubtle: #cdeee4;
--rev-color-surfaceInvert: #0d0d0d;
--rev-color-glyphSecondary: #333333;
--rev-color-surfaceWarningAdaptiveStrong: rgba(233, 154, 62, .2);
--rev-color-accentCherryRedBase: #dd406f;
--rev-color-surfaceDisabled: #cccccc;
--rev-color-strokeBrandBase: #1e1e21;
--rev-color-surfaceWarningDefault: #b86c14;
--rev-color-strokeWarningBase: #7f6301;
--rev-color-surfaceSuccessSubtle: #8fdbc0;
--rev-color-accentClayBrownBase: #f6673c;
--rev-color-strokeStaysBlack: #0d0d0d;
--rev-color-adaptiveGraySubtle: rgba(0, 0, 0, .02);
--rev-color-adaptiveGrayInvert: rgba(255, 255, 255, .1);
--rev-color-adaptiveGrayDefault: rgba(0, 0, 0, .05);
--rev-color-surfaceElevated: #ffffff;
--rev-color-effectFocusRing: rgba(56, 135, 255, .2);
--rev-color-strokeDisabled: #969696;
--rev-color-strokeInvert: #333333;
--rev-color-accentClayBrownAdaptive: rgba(246, 103, 60, .1);
--rev-color-strokeInfoSubtle: #b8d3ff;
--rev-color-adaptiveGrayInvertSubtle: rgba(255, 255, 255, .05);
```

### Spacing

```css
--rev-size-inlineScrollShadow: 40px;
--rev-size-sectionContentMaxWidth: 1472px;
--rev-size-sectionMinPaddingInline: 20px;
--rev-size-sectionPaddingInline: max( ((100% - var(--rev-size-sectionContentMaxWidth)) / 2), var(--rev-size-sectionMinPaddingInline) );
--rev-fontSize-jumbo: clamp(26px, 26px + .9vw, 38.35px);
--rev-fontSize-sectionHeadline: clamp(22.75px, var(--rev-fontSize-headline), 27.3px);
--rev-fontSize-headline: calc(17.225px + .9vw);
--rev-fontSize-title: calc(16.575px + .3vw);
--rev-fontSize-callout: 20px;
--rev-fontSize-controlText: 16.25px;
--rev-fontSize-subtitle: 16px;
--rev-fontSize-bodyIncreased: 14px;
--rev-fontSize-tempBody: 12px;
--rev-fontSize-caption: 11.375px;
--rev-fontSize-tempCaption: 10px;
--swiper-navigation-size: 44px;
```

### Typography

```css
--grey-text-–-6a6a6a: #6a6a6a;
--rev-fontWeight-light: 250;
--rev-fontWeight-regular: 350;
--rev-fontWeight-medium: 450;
--rev-fontWeight-semibold: 550;
--rev-fontWeight-bold: 650;
```

### Shadows

```css
--rev-boxShadow-floating: 0 0 14px -3px rgb(0 0 0 / 10%);
--rev-boxShadow-lifted: 0 4px 6px -1px rgb(0 0 0 / 10%), 0 2px 4px -1px rgb(0 0 0 / 6%);
--rev-boxShadow-elevated: 0 1px 2px 0 rgb(0 0 0 / 5%);
--rev-boxShadow-embossed: 0 1px 3px 0 rgb(0 0 0 / 10%), 0 1px 2px -1px rgb(0 0 0 / 10%);
--rev-boxShadow-embedded: inset 0 1px 2px rgba(0, 0, 0, .075);
--rev-boxShadow-elevation0: 0 0 0 1px rgba(0, 0, 0, .1);
--rev-boxShadow-elevation1: 1px 1px 2px 0 rgba(0, 0, 0, .07), 0 0 4px 0 rgba(0, 0, 0, .1);
--rev-boxShadow-elevation2: 2px 2px 4px 0 rgba(0, 0, 0, .08), 0 0 8px 0 rgba(0, 0, 0, .1);
--rev-boxShadow-elevation3: 0 5px 6px 0 rgba(0, 0, 0, .1), 0 0 10px 0 rgba(0, 0, 0, .1);
--rev-boxShadow-elevation4: 0 0 12px 0 rgba(0, 0, 0, .1), 0 8px 10px 0 rgba(0, 0, 0, .12);
--rev-boxShadow-elevation5: 0 0 14px 0 rgba(0, 0, 0, .1), 0 12px 17px 0 rgba(0, 0, 0, .15);
--rev-boxShadow-elevation6: 0 0 16px 0 rgba(0, 0, 0, .1), 0 16px 24px 0 rgba(0, 0, 0, .18);
--rev-gradient-inlineScrollShadow: linear-gradient( 90deg, hsla(0, 0%, 0%, .25) 0%, hsla(0, 0%, 0%, .215) 4.9%, hsla(0, 0%, 0%, .184) 10.1%, hsla(0, 0%, 0%, .155) 15.6%, hsla(0, 0%, 0%, .129) 21.3%, hsla(0, 0%, 0%, .105) 27.3%, hsla(0, 0%, 0%, .084) 33.5%, hsla(0, 0%, 0%, .066) 39.9%, hsla(0, 0%, 0%, .05) 46.6%, hsla(0, 0%, 0%, .036) 53.6%, hsla(0, 0%, 0%, .025) 60.7%, hsla(0, 0%, 0%, .016) 68.1%, hsla(0, 0%, 0%, .009) 75.8%, hsla(0, 0%, 0%, .004) 83.6%, hsla(0, 0%, 0%, .001) 91.7%, hsla(0, 0%, 0%, 0) 100% );
```

### Other

```css
--black: black;
--light-grey-–-f8f8f8: #f8f8f8;
--white: #fff;
--red-–-cc3732: #cc3732;
--green-–-00ff38: #00ff38;
--grayed-out: #b5b5b5;
--clear: #fff0;
--rev-duration-presto: 125ms;
--rev-duration-allegro: .15s;
--rev-duration-moderato: .25s;
--rev-duration-andante: .5s;
--rev-duration-lento: 1s;
--rev-timingFunction-slowThenZoom: cubic-bezier(.4, 0, .2, 1);
--rev-timingFunction-fastBounce: cubic-bezier(0, 1.67, .76, 1.18);
--rev-timingFunction-curveOut: cubic-bezier(.3, 0, 0, 1);
--rev-timingFunction-curveIn: cubic-bezier(1, 0, .7, 1);
--rev-timingFunction-smoothEaseOut: cubic-bezier(.25, .46, .45, .94);
--rev-timingFunction-smoothGlide: linear( 0, .012 .9%, .05 2%, .411 9.2%, .517 11.8%, .611 14.6%, .694 17.7%, .765 21.1%, .824 24.8%, .872 28.9%, .91 33.4%, .939 38.4%, .977 50.9%, .994 68.4%, 1 );
--rev-timingFunction-bounce: linear( 0, .008 .9%, .029 1.8%, .118 3.9%, .631 11.9%, .84 15.9%, .977 19.9%, 1.022 22%, 1.053 24.3%, 1.071 27.2%, 1.072 30.5%, 1.013 44.5%, .996 53.5%, 1 );
--rev-lineHeight-heading: 1.2;
--rev-lineHeight-base: 1.5;
```

### Dependencies

```css
--rev-color-backgroundInvertPrimary: --rev-color-carbonGray;
--rev-color-textTertiary: --rev-color-coolGray;
--rev-color-textQuaternary: --rev-color-compositeGray;
--rev-color-textInvertPrimary: --rev-color-vaporGray;
--rev-color-separatorPrimary: --rev-color-carbonGray;
--rev-color-separatorSecondary: --rev-color-gunmetalGray;
--rev-color-separatorTertiary: --rev-color-silverGray;
--rev-color-error: --rev-color-cherryRed;
--rev-color-success: --rev-color-forestGreen;
--rev-color-controlFillDisabled: --rev-color-aluminumGray;
--rev-color-controlFocusGlow: --rev-color-brandLight;
--rev-color-controlFillPrimary: --rev-color-backgroundSecondary;
--rev-color-controlSeparator: --rev-color-separatorTertiary;
--rev-color-controlTextPrimary: --rev-color-textPrimary;
--rev-color-textInputBackground: --rev-color-mistGray;
--rev-size-sectionPaddingInline: --rev-size-sectionContentMaxWidth,--rev-size-sectionMinPaddingInline;
--rev-fontSize-sectionHeadline: --rev-fontSize-headline;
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
| sm | 600px | max-width |
| md | 767px | max-width |
| md | 768px | min-width |
| lg | 991px | max-width |
| 1440px | 1440px | max-width |
| 1792px | 1792px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.2s`, `0.45s`, `0.4s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: 0.2s;
transition: box-shadow 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), border-color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), background-color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: border-color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.45s cubic-bezier(0.215, 0.61, 0.355, 1), background-color 0.45s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: transform 0.4s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: transform;
transition: opacity;
transition: 0.2s linear;
transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), translate 0.2s cubic-bezier(0.4, 0, 0.2, 1), scale 0.2s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.2s cubic-bezier(0.4, 0, 0.2, 1), filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), display 0.2s cubic-bezier(0.4, 0, 0.2, 1), content-visibility 0.2s cubic-bezier(0.4, 0, 0.2, 1), overlay 0.2s cubic-bezier(0.4, 0, 0.2, 1), pointer-events 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**--rev-keyframes-slideInDown**
```css
@keyframes --rev-keyframes-slideInDown {
  0% { opacity: 0; transform: translateY(-5%); }
}
```

**--rev-keyframes-fadeIn**
```css
@keyframes --rev-keyframes-fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**--rev-keyframes-slideInRight**
```css
@keyframes --rev-keyframes-slideInRight {
  0% { transform: translate(100%); }
  100% { transform: translate(0px); }
}
```

**--rev-keyframes-slideInLeft**
```css
@keyframes --rev-keyframes-slideInLeft {
  0% { transform: translate(-100%); }
  100% { transform: translate(0px); }
}
```

**--rev-keyframes-drawStroke**
```css
@keyframes --rev-keyframes-drawStroke {
  100% { stroke-dashoffset: 0; opacity: 1; }
}
```

**--rev-keyframes-placeholderWave**
```css
@keyframes --rev-keyframes-placeholderWave {
  100% { mask-position: -200% 0%; }
}
```

**--rev-keyframes-spin**
```css
@keyframes --rev-keyframes-spin {
  100% { transform: rotate(1turn); }
}
```

**hasAutofill**
```css
@keyframes hasAutofill {
}
```

**hasNoAutofill**
```css
@keyframes hasNoAutofill {
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (46 instances)

```css
.button {
  background-color: rgb(246, 247, 249);
  color: rgb(156, 163, 176);
  font-size: 14.8597px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 1.16091px;
}
```

### Cards (48 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (13 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(13, 13, 13);
  border-color: rgb(13, 13, 13);
  border-radius: 0px;
  font-size: 22px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (88 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 14.8597px;
  font-weight: 400;
}
```

### Navigation (31 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(229, 229, 229, 0) 0px 0px 0px 0px;
}
```

### Footer (33 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 12.0735px;
}
```

### Modals (476 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.08) 0px 2px 12px 0px;
  padding-top: 0px;
  padding-right: 0px;
  max-width: 427.216px;
}
```

### Dropdowns (12 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(229, 229, 229, 0) 0px 0px 0px 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

### ProgressBars (1 instances)

```css
.progressBar {
  color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 14.8597px;
}
```

### Switches (1 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 5 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 29.7194px 22.2895px 29.7194px 22.2895px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 14.8597px;
  font-weight: 400;
```

**Variant 2** (3 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 15.7884px 22.2895px 15.7884px 22.2895px;
  border-radius: 0px;
  border: 1px solid rgb(0, 0, 0);
  font-size: 18.5746px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18.5746px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(255, 255, 255, 0.5);
  color: rgb(0, 0, 0);
  padding: 5.57238px 11.1448px 5.57238px 11.1448px;
  border-radius: 0px;
  border: 1px solid rgb(0, 0, 0);
  font-size: 14.8597px;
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
  font-size: 14.8597px;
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
  font-size: 14.8597px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(242, 0, 7);
  color: rgb(13, 13, 13);
  padding: 56px 60px 56px 60px;
  border-radius: 0px;
  border: 0px none rgb(13, 13, 13);
  font-size: 14.8597px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(255, 255, 255, 0.28);
  color: rgb(13, 13, 13);
  padding: 0px 22px 0px 22px;
  border-radius: 0px;
  border: 0px none rgb(13, 13, 13);
  font-size: 24px;
  font-weight: 400;
```

## Layout System

**6 grid containers** and **401 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 390.067px | 0px |
| 1298.37px | 0px |
| 100% | 0px |
| 713.265px | 0px |
| 720px | 60px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 3x |
| 2-column | 2x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 256px 256px 256px 256px 256px;
grid-template-columns: 306.656px 536.672px 306.656px;
gap: 27.8619px;
grid-template-columns: 282px 282px;
gap: 22px 36px;
grid-template-columns: 280px 480px;
grid-template-columns: repeat(7, minmax(0px, 1fr));
gap: 9.2873px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 232x |
| column/nowrap | 168x |
| row/wrap | 1x |

**Gap values:** `11.1448px`, `13.931px`, `14.8597px`, `17.6459px`, `18.5746px`, `18px`, `2.32183px`, `22.2895px`, `22px 36px`, `26.0045px`, `27.8619px`, `29.7194px`, `3.71492px`, `3.8%`, `4.64365px`, `52.0089px`, `7.42984px`, `89.1581px`, `9.2873px`, `normal 15px`, `normal 16.7171px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 3 | Yes | 5865px |
| tablet (768px) | 16px | No | 3 | Yes | 9491px |
| desktop (1280px) | 14.8597px | Yes | 5 | No | 5755px |
| wide (1920px) | 19.8835px | Yes | 5 | No | 8339px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `5865px` → `9491px`

**768px → 1280px** (tablet → desktop):
- Body font size: `16px` → `14.8597px`
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `3` → `5`
- Page height: `9491px` → `5755px`

**1280px → 1920px** (desktop → wide):
- Body font size: `14.8597px` → `19.8835px`
- Page height: `5755px` → `8339px`

## Interaction States

### Button States

**"Vehicles"**
```css
/* Hover */
box-shadow: rgba(229, 229, 229, 0) 0px 0px 0px 0px → rgb(229, 229, 229) 0px 1px 0px 0px;
```
```css
/* Focus */
box-shadow: rgba(229, 229, 229, 0) 0px 0px 0px 0px → rgb(229, 229, 229) 0px 1px 0px 0px;
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) none 0px;
```

### Input Focus

```css
outline: rgb(13, 13, 13) none 3px → rgb(16, 16, 16) auto 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 86/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 82/100 |
| Spacing System | 75/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 241 !important rules — prefer specificity over overrides
- 12806 duplicate CSS declarations

## Z-Index Map

**14 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,2147483647 | div.n.a.v._.w.r.a.p.p.e.r. .b.a.c.k.g.r.o.u.n.d.-.o.p.e.n, div.n.a.v.b.a.r. .w.-.n.a.v, div.l.o.c.a.l.-.m.o.d.a.l |
| dropdown | 901,901 | div.n.a.v._.d.r.o.p.d.o.w.n. .w.-.d.r.o.p.d.o.w.n |
| sticky | 10,20 | div.m.o.d.a.l._.b.t.n.-.c.l.o.s.e. .i.s.-.s.m.a.l.l. .i.s.-.w.h.i.t.e, div.m.o.d.a.l._.b.t.n.-.c.l.o.s.e. .i.s.-.s.m.a.l.l. .i.s.-.w.h.i.t.e, div.m.o.d.a.l._.b.t.n.-.c.l.o.s.e. .i.s.-.s.m.a.l.l. .i.s.-.w.h.i.t.e |
| base | -1000,3 | span.s.w.i.p.e.r.-.n.o.t.i.f.i.c.a.t.i.o.n, div.p.o.p.-.f.a.d.e, div.n.a.v._.w.r.a.p |

**Issues:**
- [object Object]

## SVG Icons

**5 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 1 |
| lg | 1 |
| xl | 3 |

**Icon colors:** `currentColor`, `black`, `white`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| webflow-icons | self-hosted | normal | normal |
| Helvetica Now Display | self-hosted | 300, 400, 500 | normal |
| Helvetica Now Text | self-hosted | 400, 500 | normal |
| Eurostile Extended | self-hosted | 500 | normal |
| swiper-icons | self-hosted | 400 | normal |
| Baskerville | cdn | 300, 400, 5, 700 | normal |
| Baskerville BT | cdn | 400, 700 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 50 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 8 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 3 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 2:3 (45x), 16:9 (2x), 4.55:1 (2x), 1:1 (2x), 3:4 (2x), 4.27:1 (2x), 4:3 (1x), 3.19:1 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `450ms` | 450 |

### Easing Families

- **ease-out** (97 uses) — `cubic-bezier(0.215, 0.61, 0.355, 1)`
- **linear** (1 uses) — `linear`
- **custom** (34 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Component Anatomy

### button — 10 instances

**Slots:** label
**Variants:** link

| variant | count | sample label |
|---|---|---|
| default | 8 | Checkout |
| link | 2 | Learn More |

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **learn** (4)
- **book** (2)
- **checkout** (1)
- **test** (1)
- **configure** (1)

### Button Copy Patterns

- "learn more" (4×)
- "0" (1×)
- "checkout" (1×)
- "test ride" (1×)
- "configure now" (1×)
- "book test ride
learn more" (1×)
- "book test ride" (1×)

### Sample Headings

> Want us to reach out?

## Page Intent

**Type:** `landing` (confidence 0.3)
**Description:** Something new built for the bike lane.

## Section Roles

Reading order (top→bottom): nav → pricing-table → nav → hero → nav → content → cta → logo-wall → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | pricing-table | — | 0.9 |
| 4 | hero | — | 0.85 |
| 5 | content | — | 0.3 |
| 6 | cta | — | 0.75 |
| 7 | logo-wall | — | 0.85 |
| 8 | footer | Want us to reach out? | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.167 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.43)
**Counts:** total 62, svg 7, icon 2, screenshot-like 0, photo-like 51
**Dominant aspect:** portrait
**Radius profile on images:** square

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| about | https://www.infinitemachine.com/mission | ok |

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 84 × 31 | `screenshots/button-default-0.png` |
| button--default | 1 | 30 × 30 | `screenshots/button-default-1.png` |
| button--default | 2 | 223 × 56 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Helvetica Now Display` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
