---
name: designlang-tokens
description: Use when styling UI for 60fps.design — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://60fps.design/
Extracted by designlang v7.0.0 on 2026-07-04T22:04:58.567Z

## Semantic tokens (use these)
- color.action.primary: #0000ee
- color.surface.default: #f5f5f5
- color.text.body: #000000
- radius.control: 4px
- typography.body.fontFamily: helvetica neue

## Regions
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
