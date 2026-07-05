---
name: designlang-tokens
description: Use when styling UI for p.cv — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://p.cv/
Extracted by designlang v7.0.0 on 2026-07-04T22:58:09.355Z

## Semantic tokens (use these)
- color.action.primary: #36363e
- color.surface.default: #cccccf
- color.text.body: #36363e
- radius.control: 2px
- typography.body.fontFamily: iaWriter

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
