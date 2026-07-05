---
name: designlang-tokens
description: Use when styling UI for runwayml.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://runwayml.com
Extracted by designlang v7.0.0 on 2026-07-05T00:30:20.546Z

## Semantic tokens (use these)
- color.action.primary: #9ecbff
- color.surface.default: #ffffff
- color.text.body: #404040
- radius.control: 3px
- typography.body.fontFamily: abcNormal

## Regions
- nav
- nav
- testimonials
- testimonials
- content
- testimonials
- hero
- testimonials
- testimonials
- content
- testimonials
- pricing
- pricing
- footer
- pricing

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
