---
name: designlang-tokens
description: Use when styling UI for cavalry.scenegroup.co — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://cavalry.scenegroup.co
Extracted by designlang v7.0.0 on 2026-07-04T23:11:19.736Z

## Semantic tokens (use these)
- color.action.primary: #6437ff
- color.surface.default: #6437ff
- color.text.body: #000000
- radius.control: 1px
- typography.body.fontFamily: Canva Sans-65f8d9fc23ecf321

## Regions
- nav
- pricing
- hero
- testimonials
- content
- features
- pricing
- testimonials
- nav
- pricing
- footer
- nav
- content
- content
- content
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
