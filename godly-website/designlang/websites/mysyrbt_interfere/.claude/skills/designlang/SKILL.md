---
name: designlang-tokens
description: Use when styling UI for interfere.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://interfere.com/
Extracted by designlang v7.0.0 on 2026-07-05T06:31:44.075Z

## Semantic tokens (use these)
- color.action.primary: #0086f0
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: InterVariable

## Regions
- nav
- nav
- testimonials
- testimonials
- content
- testimonials
- features
- testimonials
- testimonials
- testimonials
- content
- features
- footer
- content
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
