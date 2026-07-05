# Design Language: Contra - The network for creative intelligence.

> Extracted from `https://contra.com/` on July 4, 2026
> 5000 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#222834` | rgb(34, 40, 52) | hsl(220, 21%, 17%) | 114 |
| Secondary | `#0451d8` | rgb(4, 81, 216) | hsl(218, 96%, 43%) | 1 |
| Accent | `#6a57e3` | rgb(106, 87, 227) | hsl(248, 71%, 62%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#14171f` | hsl(224, 22%, 10%) | 5768 |
| `#ffffff` | hsl(0, 0%, 100%) | 3332 |
| `#677084` | hsl(221, 12%, 46%) | 270 |
| `#373f51` | hsl(222, 19%, 27%) | 204 |
| `#000000` | hsl(0, 0%, 0%) | 187 |
| `#e5e7eb` | hsl(220, 13%, 91%) | 172 |
| `#d0d4dc` | hsl(220, 15%, 84%) | 88 |
| `#f2f4f7` | hsl(216, 24%, 96%) | 88 |
| `#9ba2b0` | hsl(220, 12%, 65%) | 62 |
| `#4a5264` | hsl(222, 15%, 34%) | 40 |
| `#666666` | hsl(0, 0%, 40%) | 33 |
| `#81899a` | hsl(221, 11%, 55%) | 18 |

### Background Colors

Used on large-area elements: `#ffffff`, `#000000`, `#f2f4f7`

### Text Colors

Text color palette: `#000000`, `#14171f`, `#677084`, `#ffffff`, `#222834`, `#373f51`, `#d0d4dc`, `#f2f4f7`, `#9ba2b0`, `#81899a`

### Gradients

```css
background-image: linear-gradient(90deg, rgb(205, 243, 253), rgb(157, 222, 249) 42.88%, rgb(151, 157, 241) 94.62%);
```

```css
background-image: linear-gradient(rgb(255, 255, 255), rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(to top, rgb(255, 255, 255), rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(90deg, rgb(104, 106, 120), rgb(104, 106, 120)), radial-gradient(circle at 77.1393% 26.5847%, rgb(0, 240, 255) 0%, rgba(0, 0, 0, 0) 47.7402%), radial-gradient(circle at 49.7392% 21.7708%, rgb(250, 255, 0) 0%, rgba(0, 0, 0, 0) 72.9169%), radial-gradient(circle at 36.8575% 50.6662%, rgb(255, 0, 212) 0%, rgba(0, 0, 0, 0) 62.5712%), radial-gradient(circle at 18.3892% 58.0939%, rgb(0, 255, 133) 0%, rgba(0, 0, 0, 0) 77.8926%), radial-gradient(circle at 38.0651% 70.4623%, rgb(91, 107, 255) 0%, rgba(0, 0, 0, 0) 54.3733%), radial-gradient(circle at 15.7334% 36.1457%, rgb(255, 84, 0) 0%, rgba(0, 0, 0, 0) 46.3758%), radial-gradient(85% 40% at 50% 86%, rgba(238, 223, 223, 0.63), rgba(238, 223, 223, 0.32), rgba(0, 0, 0, 0) 40%);
```

```css
background-image: radial-gradient(circle, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.22));
```

```css
background-image: radial-gradient(circle at 50% 80%, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0) 52%, rgba(255, 255, 255, 0.5) 75%, rgba(255, 255, 255, 0.8) 80%, rgba(255, 255, 255, 0));
```

```css
background-image: linear-gradient(to right, rgb(255, 255, 255), rgba(255, 255, 255, 0) 100%);
```

```css
background-image: linear-gradient(to left, rgb(255, 255, 255), rgba(255, 255, 255, 0) 100%);
```

```css
background-image: linear-gradient(to top, rgba(20, 23, 31, 0.95), rgba(20, 23, 31, 0.7) 38%, rgba(20, 23, 31, 0) 78%);
```

```css
background-image: linear-gradient(360deg, rgba(20, 23, 31, 0.8) 12%, rgba(255, 255, 255, 0) 50%);
```

```css
background-image: linear-gradient(rgb(3, 5, 49) 52.16%, rgb(4, 5, 39) 66.55%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#14171f` | text, border, background | 5768 |
| `#ffffff` | background, text, border | 3332 |
| `#677084` | text, border | 270 |
| `#373f51` | text, border | 204 |
| `#000000` | text, border, background | 187 |
| `#e5e7eb` | border, background, text | 172 |
| `#222834` | background, border, text | 114 |
| `#d0d4dc` | border, text | 88 |
| `#f2f4f7` | text, border, background | 88 |
| `#9ba2b0` | text, border | 62 |
| `#4a5264` | text, border | 40 |
| `#3ab266` | background | 33 |
| `#666666` | border | 33 |
| `#81899a` | text, border | 18 |
| `#767676` | border | 3 |
| `#d6e9eb` | background | 2 |
| `#0451d8` | background | 1 |
| `#172713` | background | 1 |
| `#6a57e3` | background | 1 |

## Typography

### Font Families

- **GT Standard M** — used for all (4805 elements)
- **GT Standard L** — used for all (138 elements)
- **Times New Roman** — used for body (57 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 58px | 3.625rem | 500 | 60.9px | -0.58px | h1 |
| 48px | 3rem | 500 | 52.8px | -0.48px | h1 |
| 24px | 1.5rem | 400 | 27.6px | normal | a, svg, path, g |
| 23px | 1.4375rem | 500 | 32px | 0.46px | h2, svg, path, defs |
| 22.4px | 1.4rem | 400 | 25.76px | normal | div, a, svg, path |
| 19px | 1.1875rem | 400 | 28px | 0.38px | p, a, div, h2 |
| 16px | 1rem | 400 | normal | normal | html, head, link, meta |
| 15px | 0.9375rem | 400 | 24px | -0.15px | p |
| 14px | 0.875rem | 400 | 20px | normal | a, span, div, svg |
| 12px | 0.75rem | 500 | 16px | 0.6px | h2, span, h3, div |
| 10px | 0.625rem | 600 | 9px | 1.2px | span |
| 8px | 0.5rem | 600 | 10px | 0.5px | div, span |

### Heading Scale

```css
h1 { font-size: 58px; font-weight: 500; line-height: 60.9px; }
h1 { font-size: 48px; font-weight: 500; line-height: 52.8px; }
h2 { font-size: 23px; font-weight: 500; line-height: 32px; }
h2 { font-size: 19px; font-weight: 400; line-height: 28px; }
h2 { font-size: 12px; font-weight: 500; line-height: 16px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 500; line-height: 16px; }
```

### Font Weights in Use

`400` (4068x), `500` (634x), `600` (298x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-20 | 20px | 1.25rem |
| spacing-24 | 24px | 1.5rem |
| spacing-32 | 32px | 2rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-48 | 48px | 3rem |
| spacing-52 | 52px | 3.25rem |
| spacing-60 | 60px | 3.75rem |
| spacing-72 | 72px | 4.5rem |
| spacing-78 | 78px | 4.875rem |
| spacing-89 | 89px | 5.5625rem |
| spacing-100 | 100px | 6.25rem |
| spacing-113 | 113px | 7.0625rem |
| spacing-245 | 245px | 15.3125rem |
| spacing-264 | 264px | 16.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 12 |
| md | 8px | 13 |
| lg | 12px | 17 |
| lg | 16px | 26 |
| xl | 20px | 26 |
| xl | 24px | 61 |
| full | 32px | 10 |
| full | 40px | 1 |
| full | 50px | 262 |
| full | 100px | 57 |
| full | 999px | 55 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(74, 82, 100, 0.498) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(228, 232, 247, 0) 0px 0px 0px 0px;
```

**xs (inset)** — blur: 0.594px
```css
box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 0.594px 0px inset, rgba(0, 0, 0, 0.3) 0px 0px 1.314px 0px inset, rgba(0, 0, 0, 0.15) 0px 0px 2.16px 0px inset;
```

**sm (inset)** — blur: 3.006px
```css
box-shadow: rgb(0, 240, 255) 0px 0px 3.006px 0px inset, rgba(0, 0, 0, 0.4) 0px 0px 0.72px 0px inset;
```

**sm (inset)** — blur: 3px
```css
box-shadow: rgb(19, 24, 25) 0px 1px 3px 0px inset;
```

**md** — blur: 10px
```css
box-shadow: rgba(34, 40, 52, 0.05) 0px 4px 10px 0px, rgba(34, 40, 52, 0.04) -2px 18px 18px 0px;
```

**lg** — blur: 24px
```css
box-shadow: rgba(228, 232, 247, 0.8) 0px 0px 24px 0px;
```

**lg** — blur: 20px
```css
box-shadow: rgba(0, 0, 0, 0.05) 0px 10px 20px 0px;
```

**xl** — blur: 32px
```css
box-shadow: rgba(34, 40, 52, 0.07) 0px 4px 32px 0px;
```

**xl** — blur: 80px
```css
box-shadow: rgba(228, 232, 247, 0.4) 0px 0px 80px 0px;
```

## CSS Custom Properties

### Colors

```css
--color-yellow70: #eda400;
--color-alertInformational: #5b9be0;
--color-gray20: #eeeeee;
--border-spacing-y: 0;
--color-brandYellow: #f2c94c;
--color-brandWatermelon: #ff5a5e;
--color-green20: #e0efde;
--color-brandGreen: #d2d943;
--color-white20: rgba(255,255,255,.43);
--color-alertError: #e06050;
--border-spacing-x: 0;
--color-green30: #d1e6ce;
--color-alertWarning: #e5973c;
--color-uiSelected: #dfeaf9;
--color-yellow20: #fae7b1;
--color-uiErrorFocus: #ce0e19;
--color-gray70: #646464;
--color-green60: #a3ce9c;
--color-brandSalmon: #f2a28a;
--color-red50: #f0b0a7;
--color-green50: #b3d6ad;
--color-red70: #e99084;
--color-uiErrorRegular: #e90f1c;
--color-white30: rgba(255,255,255,.63);
--color-gray50: #acacac;
--color-uiInputBackground: rgba(242,242,242,.4);
--color-gray40: #d1d1d1;
--color-brandBlack: #131313;
--color-yellow50: #f0bc27;
--color-yellow30: #f6d77f;
--color-white10: rgba(255,255,255,.36);
--color-gray10: #f6f6f6;
--color-brandBlue: #6ca3e0;
--color-red40: #f3bfb9;
--color-yellow60: #edb104;
--color-brandLightGray: #f6f6f6;
--color-brandOrange: #ff9e31;
--color-uiFilterGreen: #cdedc7;
--color-green70: #94c68c;
--color-red30: #f6cfcb;
--color-uiBlackDisabled: rgba(19,19,19,.4);
--color-red60: #eca096;
--color-socialTwitter: #4aa1eb;
--color-brandPurple: #8f6fdb;
--color-gray80: #515151;
--color-uiBlackMediumEmphasis: rgba(19,19,19,.67);
--color-gray30: #e3e3e3;
--color-red10: #fcefed;
--color-yellow40: #f2c94c;
--color-yellow10: #fdf6e0;
--color-white40: rgba(255,255,255,.86);
--color-brandWhite: #ffffff;
--color-green10: #f0f7ee;
--color-uiBlackHighEmphasis: #131313;
--color-alertSuccess: #66ad5a;
--color-gray60: #8b8b8b;
--color-green40: #c2debd;
--color-overlay20: rgba(0,0,0,.77);
--color-socialInvision: #dc395f;
--color-gray90: #333333;
--color-red20: #f9dfdc;
--color-socialReact: #53c1de;
--color-overlay10: rgba(19,19,19,.5);
```

### Typography

```css
--font-headline: "GT Standard L",Arial,sans-serif;
--font-body: "GT Standard M",Arial,sans-serif;
--font-mono: "GT Standard Mono",Menlo,Monaco,Consolas,"Andale Mono","Ubuntu Mono","Courier New",monospace;
--global-font-body: "GT Standard M",Arial,sans-serif;
--global-font-mono: "GT Standard Mono",Menlo,Monaco,Consolas,"Andale Mono","Ubuntu Mono","Courier New",monospace;
--font-signature: Handlee,cursive;
--font-serif: serif;
```

### Shadows

```css
--drop-shadow: ;
```

### Other

```css
--iZxWEW: #B54708;
--dfAEdN: -.48px;
--bRkRXv: #504B47;
--kPDMzj: #D5CFC7;
--cpUjas: 1001;
--contrast: ;
--mSDbT: linear-gradient(90deg,#F3CA4D 0%,#FF989A 42.88%,#CBABFF 94.62%);
--ls-caption: .5px;
--dlsoOW: #912018;
--hjWhpD: #FEE4E2;
--dUpIdJ: #C8C1B8;
--uwdhN: 992px;
--gHGWPY: #7A2E0E;
--eZAjYU: #C8E1DD;
--bBNHKG: #918F66;
--eOfqFb: #FEDF89;
--ls-3xl: -.48px;
--gmWCFX: linear-gradient(180deg,#F3F4F4 4.34%,#8CD0D1 100%);
--loIqIz: #4A5264;
--z-bottomDrawer-backdrop: 1002;
--gfLMSx: #D5E3DC;
--bLBmoh: #B42318;
--ikokJA: 576px;
--fmxSqb: #8E7EF1;
--scale-x: 1;
--cssArG: 1200px;
--orb-blue-y: 74%;
--exNCMp: #DDD8FF;
--efOXOD: #F7F6F2;
--z-modal-dialog: 1001;
--kNbhBB: #8CD0D1;
--backdrop-contrast: ;
--kJAhrp: #C8BCAE;
--orb-blue-x: 34%;
--glmLoi: #2464E7;
--fgVFPz: #827A71;
--backdrop-opacity: ;
--_number-flow-d-opacity: 0;
--iRxerS: #D3D3D0;
--cLFWMs: #F79009;
--invert: ;
--backdrop-invert: ;
--z-navbar: 500;
--iEwxkf: #595958;
--fsgrxE: #131313;
--csCdGM: #918989;
--joGsom: #F2F4F7;
--feupPi: #1D135B;
--orb-red-y: 70%;
--saturate: ;
--fzrFoZ: #DDD8FF;
--wDFDm: #FF5A5E;
--dnEqUV: #93370D;
--lcDLgB: #F6F3EA;
--jJiTSq: .46px;
--dfogYP: -.16px;
--ls-ol: 1.2px;
--hdItql: #828280;
--bUpWHA: #FEF0C7;
--ksTgfC: #6A57E3;
--cOojQK: #6D6E6C;
--kQSCrS: #ff9e31;
--_number-flow-d: 0;
--hxYuMH: #EFECE7;
--rotate-y: 0;
--kGIwrF: #575753;
--ecFASZ: #45192F;
--gradient-to-position: ;
--guexED: 100;
--z-toaster: 9999;
--qLIrn: #14171F;
--kQuIMV: #F5F6F9;
--jHFxXq: #ECE8E2;
--brightness: ;
--fiSWpS: #BFBFBC;
--dyEHfa: #F0FB96;
--hxGmVf: #CFF0D7;
--jdqoHW: #E4E0FF;
--gssfqd: #8CD4A4;
--ls-tag: .5px;
--gThSgZ: 992px;
--kircWE: #444544;
--iujnmj: 768px;
--gNvxSN: linear-gradient(90deg,#61A6F2 0%,#8F6FDB 25%,#FF5A5E 50%,#F2C94C 100%);
--ls-sm: -.14px;
--ls-subtitle: -.16px;
--eNmByV: 200;
--cfRVal: 5px -7px 26px 0px #8F6FDB24,-5px 7px 25px 0px #53C1DE24;
--scale-y: 1;
--gUtgaq: #1C1C1C;
--kPotep: -.12px;
--kRzArw: #FCFBF8;
--orb-yellow-r: 72%;
--kGZaql: #FDB022;
--ygiPD: #608DF1;
--kGetsC: #5EC37F;
--ktiTkL: #0B2866;
--iihWAe: #FEC84B;
--ibTDAJ: 1002;
--guQdxN: serif,serif;
--z-modal-backdrop: 1000;
--fLDVcR: #797457;
--z-bottomDrawer-dialog: 1003;
--cZfRYS: -.58px;
--iuETWc: #2A2826;
--hue-rotate: ;
--dzDJTZ: 1001;
--iNMKuN: #EEEDE7;
--z-navDrawer-backdrop: 499;
--cIeEcL: -.15px;
--bnAfWQ: #969694;
--ls-2xl: normal;
--ls-md: -.15px;
--iNMJvG: #777070;
--gvcEuU: #A69E94;
--bYWxUc: .5px;
--fGOvCn: 499;
--uSJgq: #1B4729;
--eXsmLH: #F9F8F6;
--bnHCDH: 0px 0px 24px 0px #E4E8F7CC;
--orb-blue-r: 60%;
--dcmCJN: #9BA2B0;
--iMftsc: #FAF8F5;
--ddHXLZ: #81899A;
--ls-xl: .46px;
--dLJSLC: #EBF1FD;
--btdQRq: #F1F0ED;
--gYAHig: #353230;
--kqyAZp: #FDFBFA;
--kRUSOe: 500;
--ls-xs: -.12px;
--orb-green-r: 60%;
--fqvTHm: #EEEBFF;
--backdrop-grayscale: ;
--dkTcEc: #FECDCA;
--bfIHqC: 1440px;
--orb-green-x: 58%;
--ls-4xl: -.58px;
--fTRXER: #423E3A;
--skew-x: 0;
--kEBFQd: #948C82;
--orb-aqua-r: 35%;
--_number-flow-dx: 0px;
--made-with-panda: "🐼";
--sepia: ;
--eQTMku: #071D4A;
--bQqvkb: .28px;
--hnjoeH: #7A271A;
--fYlmFR: 500;
--hVYrwV: #1E1D1B;
--jAQlNA: #307F4A;
--inyQSV: #F5F2EE;
--kZbjJn: #ABABA8;
--gExfox: linear-gradient(180deg,rgba(217,216,215,.3) 11.43%,#82C0D9 100%);
--eweSDd: 1.2px;
--orb-red-r: 70%;
--grAMOW: #131211;
--jbyyCP: #102A19;
--ls-1-5xl: .28px;
--bvfJUP: #080807;
--skew-y: 0;
--hVmPBT: 300;
--hmKbTN: #FDA29B;
--gvlLGL: #928D8D;
--ls-5xl: -.93px;
--eofLeX: #5C8E97;
--gdoXie: #D7E3FC;
--hIXRxA: .5px;
--iHDmne: #FEFDFD;
--fZzqNg: #1743A4;
--kkhVxZ: #222834;
--khKKdX: #FEF3F2;
--eWuxBJ: .38px;
--lcmZrN: #d2d943;
--jYLrdS: #E0DBD4;
--iVVGlR: #C3C7D0;
--kJkeyo: #D6E9EB;
--orb-green-y: 28%;
--fAfayL: #E8F6EB;
--rotate-x: 0;
--rotate: 0;
--gSarLd: #21713B;
--dqcmGl: 0px 4px 10px 0px rgba(34,40,52,.05),-2px 18px 18px 0px rgba(34,40,52,.04),-4px 39px 24px 0px rgba(34,40,52,.03),-8px 70px 28px 0px rgba(34,40,52,.01),-12px 110px 31px 0px rgba(34,40,52,0);
--dZJrNY: linear-gradient(90deg,rgba(243,202,77,.5) 0%,rgba(255,152,154,.5) 42.88%,rgba(203,171,255,.5) 94.62%),linear-gradient(0deg,#ffffff,#ffffff);
--fVnxaU: #6A57E3;
--bINrJX: #F04438;
--evaix: #AFC6F8;
--knyjrC: #4A6F78;
--gradient-via-position: ;
--z-navDrawer-dialog: 1001;
--eJdGRd: #303030;
--RiClf: #FFFFFF;
--_number-flow-d-width: 0;
--fNqujV: #4D3AC5;
--dbuSEQ: #f2a28a;
--eHdddz: #E0DBD4;
--lnuLyD: #2C207D;
--dbZfDB: #E8E7E4;
--jLseyA: -.14px;
--z-toolbar: 100;
--hHICgK: #5F5954;
--cFNSgS: #B8D8DD;
--backdrop-blur: ;
--z-chat-dialog: 500;
--backdrop-sepia: ;
--z-menu: 200;
--dFajTY: 9999;
--kTLHZw: #3E2F9F;
--grayscale: ;
--z-tooltip: 300;
--ebrHff: #FFFFFF;
--eomHOU: 576px;
--fMJZRw: #605B39;
--iWsbTi: #F97066;
--gtgcoX: 999;
--bJNKHE: #494444;
--translate-x: 0;
--bAymle: #677084;
--dDaeVI: #E3E1DE;
--orb-red-x: 74%;
--fFvqJT: #DC6803;
--jWBmsi: #2B2B29;
--jEiQBQ: #C1B8FF;
--eNlwnq: 1011;
--vXRaE: #373F51;
--fnRruf: -.93px;
--dzmmYy: -.16px;
--backdrop-brightness: ;
--msOoB: #1650CF;
--foMsfy: #E8E4DE;
--orb-aqua-x: 25%;
--z-aboveBackground: 2;
--cmecLO: #CD74DD;
--scroll-snap-strictness: proximity;
--eDyhLo: #D0D4DC;
--bHHxIm: 0px 0px 32px 0px #E4E8F7E5;
--exvmTo: #E3DDD7;
--hFPhcG: #706963;
--hdFWnn: 1003;
--eEoIWv: #E4E2D9;
--z-onboarding: 50;
--bwUJCL: #D8E9E7;
--orb-aqua-y: 62%;
--translate-y: 0;
--ls-base: -.16px;
--jbhZsA: #BAE5C8;
--iZfWxs: #D92D20;
--QPeIA: normal;
--kSvAmr: 768px;
--gNLHEY: #FFFAEB;
--oMBQj: #DAD9D6;
--hXozqf: #089F40;
--backdrop-saturate: ;
--ejBHWA: #1C212B;
--fRBCHc: #88AAF5;
--jbWuAp: 50;
--eyfDzy: 1200px;
--orb-yellow-y: 26%;
--cRYhwM: #FDFCFB;
--orb-purple-y: 30%;
--orb-yellow-x: 62%;
--orb-purple-r: 50%;
--jHdVBo: #B8B0A6;
--dymagS: 1440px;
--ls-lg: .38px;
--blur: ;
--orb-purple-x: 14%;
--gradient-from-position: ;
--iBkdkM: linear-gradient(180deg,#F8F8F8 16.41%,#C2BCA2 94.25%);
--jWrFet: #F9FAFB;
--iONFdA: 0px 0px 80px 0px #E4E8F766;
--backdrop-hue-rotate: ;
--hdxGBS: 1000;
--hNuNmL: #E5E7EB;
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
| xs | 360px | max-width |
| xs | 376px | min-width |
| sm | 424px | min-width |
| sm | 440px | min-width |
| sm | 480px | min-width |
| 550px | 550px | min-width |
| sm | 576px | max-width |
| sm | 648px | min-width |
| sm | 660px | min-width |
| md | 768px | max-width |
| md | 800px | min-width |
| md | 808px | max-width |
| md | 832px | min-width |
| 932px | 932px | min-width |
| lg | 991px | max-width |
| lg | 992px | max-width |
| lg | 1024px | min-width |
| 1100px | 1100px | min-width |
| 1150px | 1150px | min-width |
| 1175px | 1175px | min-width |
| 1200px | 1200px | max-width |
| xl | 1250px | min-width |
| xl | 1280px | min-width |
| xl | 1300px | min-width |
| xl | 1310px | min-width |
| 1420px | 1420px | min-width |
| 1440px | 1440px | min-width |
| 2xl | 1500px | min-width |
| 2xl | 1570px | min-width |
| 2xl | 1600px | max-width |
| 1601px | 1601px | min-width |
| 1605px | 1605px | min-width |
| 1670px | 1670px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `1s`, `0.3s`, `0.17s`, `0.15s`, `0.16s`, `0.2s`, `0.35s`, `0.32s`

### Common Transitions

```css
transition: all;
transition: transform 1s cubic-bezier(0.19, 1, 0.22, 1), background 1s cubic-bezier(0.19, 1, 0.22, 1);
transition: color 0.3s;
transition: opacity 0.3s;
transition: border-color 0.3s;
transition: background-color 0.17s ease-out, border-color 0.17s ease-out, color 0.17s ease-out, opacity 0.17s ease-out;
transition: opacity 0.15s;
transition: background-color 0.16s, opacity 0.16s;
transition: background-color 0.16s;
transition: transform 0.2s ease-out;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (211 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(20, 23, 31);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (57 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 999px;
  box-shadow: rgba(228, 232, 247, 0.8) 0px 0px 24px 0px;
  padding-top: 3px;
  padding-right: 7px;
}
```

### Inputs (2 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: rgb(34, 40, 52);
  border-color: rgb(118, 118, 118);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (374 instances)

```css
.link {
  color: rgb(20, 23, 31);
  font-size: 14px;
  font-weight: 500;
}
```

### Navigation (8 instances)

```css
.navigatio {
  color: rgb(20, 23, 31);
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
  color: rgb(20, 23, 31);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (6 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 44 instances, 2 variants

**Variant 1** (37 instances)

```css
  background: rgb(34, 40, 52);
  color: rgb(255, 255, 255);
  padding: 0px 24px 0px 24px;
  border-radius: 24px;
  border: 1px solid rgb(34, 40, 52);
  font-size: 16px;
  font-weight: 600;
```

**Variant 2** (7 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(55, 63, 81);
  padding: 0px 24px 0px 24px;
  border-radius: 24px;
  border: 1px solid rgb(208, 212, 220);
  font-size: 16px;
  font-weight: 600;
```

### Button — 5 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 23, 31);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 600;
```

**Variant 2** (4 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(103, 112, 132);
  padding: 8px 14px 8px 14px;
  border-radius: 100px;
  border: 1px solid rgb(229, 231, 235);
  font-size: 14px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(34, 40, 52);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(118, 118, 118);
  font-size: 16px;
  font-weight: 400;
```

### Button — 55 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(28, 33, 43);
  color: rgb(255, 255, 255);
  padding: 0px 12px 0px 14px;
  border-radius: 999px;
  border: 0px none rgba(118, 118, 118, 0.3);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (54 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(20, 23, 31);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 1px solid rgb(229, 231, 235);
  font-size: 16px;
  font-weight: 400;
```

### Button — 9 instances, 1 variant

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 23, 31);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(20, 23, 31);
  font-size: 16px;
  font-weight: 400;
```

### Button — 30 instances, 1 variant

**Variant 1** (30 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(20, 23, 31);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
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
  border: 0px outset rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 18 instances, 1 variant

**Variant 1** (18 instances)

```css
  background: rgb(245, 246, 249);
  color: rgb(20, 23, 31);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**89 grid containers** and **1734 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 320px | 16px |
| 1584px | 0px |
| 100% | 0px |
| 1280px | 36px |
| 1208px | 0px |
| 462px | 0px |
| 1440px | 60px |
| 1104px | 0px |
| 380px | 0px |
| 850px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 30x |
| 1-column | 24x |
| 2-column | 20x |
| 4-column | 5x |

### Grid Templates

```css
grid-template-columns: 401.328px 401.328px 401.344px;
gap: 2px;
grid-template-columns: 1208px;
grid-template-columns: 520px 520px;
gap: 24px 32px;
grid-template-columns: 520px 520px;
gap: 24px 32px;
grid-template-columns: 520px 520px;
gap: 24px 32px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 451x |
| row/nowrap | 1200x |
| row-reverse/nowrap | 17x |
| row/wrap | 66x |

**Gap values:** `0px 6px`, `10px`, `12px`, `16px`, `16px 4px`, `20px`, `24px`, `24px 32px`, `28px`, `2px`, `32px`, `40px`, `48px`, `4px`, `5px`, `60px`, `64px`, `6px`, `72px`, `7px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 3 | No | 9203px |
| tablet (768px) | 16px | Yes | 3 | No | 7302px |
| desktop (1280px) | 16px | Yes | 3 | No | 6822px |
| wide (1920px) | 16px | Yes | 4 | No | 6240px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `34px` → `58px`
- Page height: `9203px` → `7302px`

**768px → 1280px** (tablet → desktop):
- Page height: `7302px` → `6822px`

**1280px → 1920px** (desktop → wide):
- Max grid columns: `3` → `4`
- Page height: `6822px` → `6240px`

## Interaction States

### Link Hover

```css
color: rgb(20, 23, 31) → rgb(75, 82, 98);
border-color: rgb(20, 23, 31) → rgb(75, 82, 98);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 29 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#222834` | 14.78:1 | AAA |
| `#222834` | `#ffffff` | 14.78:1 | AAA |
| `#677084` | `#ffffff` | 4.97:1 | AA |
| `#ffffff` | `#1c212b` | 16.13:1 | AAA |
| `#373f51` | `#f5f6f9` | 9.75:1 | AAA |

## Design System Score

**Overall: 88/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 65/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 594 !important rules — prefer specificity over overrides
- 20125 duplicate CSS declarations

## Gradients

**18 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 90deg | 3 | bold |
| linear | — | 2 | brand |
| linear | to top | 2 | brand |
| linear | 90deg | 2 | brand |
| radial | circle at 77.1393% 26.5847% | 2 | brand |
| radial | circle at 49.7392% 21.7708% | 2 | brand |
| radial | circle at 36.8575% 50.6662% | 2 | brand |
| radial | circle at 18.3892% 58.0939% | 2 | brand |
| radial | circle at 38.0651% 70.4623% | 2 | brand |
| radial | circle at 15.7334% 36.1457% | 2 | brand |
| radial | — | 4 | bold |
| radial | circle | 2 | brand |
| radial | circle at 50% 80% | 5 | complex |
| linear | to right | 2 | brand |
| linear | to left | 2 | brand |

```css
background: linear-gradient(90deg, rgb(205, 243, 253), rgb(157, 222, 249) 42.88%, rgb(151, 157, 241) 94.62%);
background: linear-gradient(rgb(255, 255, 255), rgba(0, 0, 0, 0));
background: linear-gradient(to top, rgb(255, 255, 255), rgba(0, 0, 0, 0));
background: linear-gradient(90deg, rgb(104, 106, 120), rgb(104, 106, 120));
background: radial-gradient(circle at 77.1393% 26.5847%, rgb(0, 240, 255) 0%, rgba(0, 0, 0, 0) 47.7402%);
```

## Z-Index Map

**9 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9999,9999 | div.h.d.A.w.i. .h.W.g.p.t.E. .q.b.e.e.r. .d.f.J.O.A.I |
| dropdown | 499,500 | ul.h.Y.Z.F.j.I. .H.K.T.e.y. .c.m.X.u.N.C. .h.d.A.w.i. .h.W.g.p.t.E. .q.b.e.e.r. .h.Y.Z.F.k.b. .k.U.w.b.L.U. .d.d.g.O.D.W. .c.E.R.S.k.X, nav.k.e.n.F.z.y. .b.Y.P.z.t.T. .f.P.S.B.z.f. .i.R.g.p.o.Q. .b.Y.P.z.n.K. .c.E.R.S.k.X. .h.d.A.w.i. .q.b.e.e.r. .h.Y.Z.F.k.b. .i.M.s.E.D.K, div.c.v.I.i.A.k. .k.y.G.d.C.f. .k.i.K.D.y.H. .k.r.k.K.u.m. .B.E.N.y.O. .h.d.A.w.i. .h.W.g.p.t.E. .q.b.e.e.r. .j.a.g.A.i.h |
| sticky | 10,10 | a.f.d.i.X.M.Q. .b.Z.R.h.v.x. .j.s.g.M.q.a. .j.R.X.T.u.E. .k.E.z.w.X. .j.r.P.I.A.i. .k.F.Y.p.j.C. .h.O.x.P.f.Z. .f.z.o.z.C.b, div.b.Y.P.z.t.T. .i.N.e.z.L.B. .h.Y.C.n.I.A. .d.D.i.f.m.o. .h.D.G.J.a.H. .d.T.B.Y.k.x. .b.Z.R.h.v.x. .f.P.S.B.z.f. .f.N.C.C.d.c. .b.Y.P.z.n.K. .j.X.S.f.K.H. .d.V.l.U.b.w. .d.D.i.h.B.f. .k.G.R.I.s.b. .f.N.C.C.c.z. .f.z.o.z.C.b |
| base | -1000,2 | textarea, div.j.Z.z.P.r.s. .j.r.H.Z.P.A. .h.W.g.Z.T.B. .j.X.S.f.K.H. .f.z.o.S.P.O, div.j.Z.z.P.r.s. .i.c.F.P.U.s. .c.Q.s.r.I.S. .j.M.o.u.O.u. .h.v.e.E.E.M. .h.Y.Z.F.k.b. .c.z.S.b.a.T. .A.x.j.t.K |

## SVG Icons

**31 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| sm | 17 |
| md | 10 |
| xl | 2 |

**Icon colors:** `currentColor`, `white`, `#E5E7EB`, `url(#ic225__paint0_linear_5682_2076)`, `url(#verified-gradient_svg__a)`, `#F04438`, `url(#ic310__paint0_linear_8571_4430)`, `url(#ic310__paint1_linear_8571_4430)`, `url(#ic310__paint2_linear_8571_4430)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| GT Standard L | self-hosted | 100 900 | normal |
| GT Standard M | self-hosted | 100 900 | normal |
| GT Standard Mono | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 305 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 90 | objectFit: fill, borderRadius: 50%, shape: circular |
| general | 67 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (394x), 4:3 (60x), 16:9 (6x), 5.67:1 (1x), 3:4 (1x), 2:3 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `160ms` | 160 |
| `md` | `300ms` | 300 |
| `xl` | `1s` | 1000 |

### Easing Families

- **ease-out** (1 uses) — `cubic-bezier(0.19, 1, 0.22, 1)`
- **ease-in-out** (352 uses) — `ease`

## Component Anatomy

### button — 162 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** we→you · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **message** (36)
- **follow** (6)
- **top** (6)
- **k** (2)
- **artemii** (2)
- **sign** (1)
- **log** (1)
- **let's** (1)

### Button Copy Patterns

- "message" (36×)
- "3" (7×)
- "73" (7×)
- "29" (6×)
- "34" (6×)
- "follow" (6×)
- "top independent" (6×)
- "+4" (6×)
- "+3" (6×)
- "+2" (6×)

### Sample Headings

> Get more creative
> TRENDING TOPICS
> Verified studios
> Projects we love
> Projects we love
> Get more creative
> Verified studios
> FOR INDEPENDENTS
> FOR COMPANIES
> USE CASES

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Connect with next-gen talent and tools to get work underway. Hire more independents. Start more projects. Get more creative.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing → nav → nav → nav → hero → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | pricing | Get more creative | 0.4 |
| 2 | nav | Get more creative | 0.4 |
| 3 | hero | Verified studios | 0.4 |
| 4 | footer | FOR INDEPENDENTS | 0.95 |
| 5 | nav | FOR INDEPENDENTS | 0.9 |
| 6 | nav | For independents | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.25 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 18 |

## Imagery Style

**Label:** `photography` (confidence 0.073)
**Counts:** total 463, svg 279, icon 387, screenshot-like 0, photo-like 68
**Dominant aspect:** square-ish
**Radius profile on images:** soft

## Component Screenshots

7 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button | 0 | 106 × 48 | `screenshots/button-0.png` |
| button | 1 | 48 × 17 | `screenshots/button-1.png` |
| input | 0 | 638 × 24 | `screenshots/input-0.png` |
| nav | 0 | 1280 × 74 | `screenshots/nav-0.png` |
| nav | 1 | 948 × 946 | `screenshots/nav-1.png` |
| hero | 0 | 1280 × 6723 | `screenshots/hero-0.png` |
| hero | 1 | 1208 × 380 | `screenshots/hero-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `GT Standard M` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
