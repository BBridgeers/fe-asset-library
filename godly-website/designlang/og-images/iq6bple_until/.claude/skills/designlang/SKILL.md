---
name: designlang-tokens
description: Use when styling UI for www.untillabs.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.untillabs.com/
Extracted by designlang v7.0.0 on 2026-07-05T06:56:33.527Z

## Semantic tokens (use these)
- color.action.primary: #6c853b
- color.surface.default: #f7f3ec
- color.text.body: #000000
- radius.control: 6px
- typography.body.fontFamily: neueHaasText

## Regions
- nav
- nav
- nav
- pricing
- content
- content
- content
- content
- content
- testimonials
- pricing
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
