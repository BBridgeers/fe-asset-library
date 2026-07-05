---
name: designlang-tokens
description: Use when styling UI for attio.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://attio.com/
Extracted by designlang v7.0.0 on 2026-07-05T06:30:20.297Z

## Semantic tokens (use these)
- color.action.primary: #b8d0ff
- color.surface.default: #ffffff
- color.text.body: #030303
- radius.control: 4px
- typography.body.fontFamily: inter

## Regions
- nav
- nav
- nav
- nav
- pricing
- content
- testimonials
- footer
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
