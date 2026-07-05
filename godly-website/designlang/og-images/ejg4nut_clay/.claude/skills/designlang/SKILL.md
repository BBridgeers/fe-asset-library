---
name: designlang-tokens
description: Use when styling UI for www.clay.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.clay.com/
Extracted by designlang v7.0.0 on 2026-07-05T05:58:40.590Z

## Semantic tokens (use these)
- color.action.primary: #f4f3f0
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 4px
- typography.body.fontFamily: Roobertvf

## Regions
- pricing
- nav
- features
- content
- testimonials
- content
- content
- features
- content
- testimonials
- content
- content
- hero
- testimonials
- hero
- hero
- pricing
- pricing
- pricing
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
