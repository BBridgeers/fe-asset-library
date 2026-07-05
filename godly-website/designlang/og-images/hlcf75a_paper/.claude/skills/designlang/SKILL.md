---
name: designlang-tokens
description: Use when styling UI for paper.design — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://paper.design/
Extracted by designlang v7.0.0 on 2026-07-05T06:23:22.827Z

## Semantic tokens (use these)
- color.action.primary: #0fa821
- color.surface.default: #ffffff
- color.text.body: #222222
- radius.control: 1px
- typography.body.fontFamily: Inter

## Regions
- nav
- content
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
