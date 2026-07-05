---
name: designlang-tokens
description: Use when styling UI for locomotive.ca — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://locomotive.ca/en
Extracted by designlang v7.0.0 on 2026-07-04T21:57:21.534Z

## Semantic tokens (use these)
- color.action.primary: #312dfb
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 0px
- typography.body.fontFamily: HelveticaNowDisplay

## Regions
- nav
- nav
- nav
- features
- features
- features
- footer
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
