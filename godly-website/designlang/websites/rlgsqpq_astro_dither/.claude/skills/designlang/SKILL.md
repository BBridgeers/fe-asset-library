---
name: designlang-tokens
description: Use when styling UI for astrodither.robertborghesi.is — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://astrodither.robertborghesi.is/
Extracted by designlang v7.0.0 on 2026-07-05T06:48:33.873Z

## Semantic tokens (use these)
- color.action.primary: #f7f8f9
- color.surface.default: #080808
- color.text.body: #f7f8f9
- radius.control: 0px
- typography.body.fontFamily: Azeret Mono

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
