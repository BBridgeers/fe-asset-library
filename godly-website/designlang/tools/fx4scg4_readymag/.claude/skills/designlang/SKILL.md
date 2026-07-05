---
name: designlang-tokens
description: Use when styling UI for readymag.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://readymag.com
Extracted by designlang v7.0.0 on 2026-07-05T00:17:46.502Z

## Semantic tokens (use these)
- color.action.primary: #ff5000
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 6px
- typography.body.fontFamily: Times New Roman

## Regions
- pricing

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
