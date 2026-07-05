---
name: designlang-tokens
description: Use when styling UI for www.becaneparis.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.becaneparis.com/
Extracted by designlang v7.0.0 on 2026-07-04T21:13:58.124Z

## Semantic tokens (use these)
- color.action.primary: #ff0000
- color.surface.default: #f6f6f6
- color.text.body: #000000
- radius.control: 1px
- typography.body.fontFamily: Eurostile Becane

## Regions
- pricing
- nav
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
