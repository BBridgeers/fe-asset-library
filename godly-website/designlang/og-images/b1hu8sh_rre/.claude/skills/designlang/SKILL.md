---
name: designlang-tokens
description: Use when styling UI for rre.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://rre.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:58:44.951Z

## Semantic tokens (use these)
- color.action.primary: #3898ec
- color.surface.default: #07020a
- color.text.body: #000000
- radius.control: 0px
- typography.body.fontFamily: RRE Monument Grotesk Trial

## Regions
- nav
- content
- hero
- content
- content
- content
- testimonials
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
