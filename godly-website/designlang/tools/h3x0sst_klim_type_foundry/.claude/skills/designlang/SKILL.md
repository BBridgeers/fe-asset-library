---
name: designlang-tokens
description: Use when styling UI for klim.co.nz — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://klim.co.nz
Extracted by designlang v7.0.0 on 2026-07-04T23:16:03.339Z

## Semantic tokens (use these)
- color.action.primary: #d33c03
- color.surface.default: #000000
- color.text.body: #ffffff
- radius.control: 2px
- typography.body.fontFamily: SOEHNE

## Regions
- nav
- nav
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
