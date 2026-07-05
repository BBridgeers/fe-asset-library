---
name: designlang-tokens
description: Use when styling UI for pacomepertant.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://pacomepertant.com/
Extracted by designlang v7.0.0 on 2026-07-05T06:34:53.180Z

## Semantic tokens (use these)
- color.action.primary: #fafafa
- color.surface.default: #0a0a0a
- color.text.body: #fafafa
- radius.control: 20px
- typography.body.fontFamily: Indivisible Variable

## Regions
- nav
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
