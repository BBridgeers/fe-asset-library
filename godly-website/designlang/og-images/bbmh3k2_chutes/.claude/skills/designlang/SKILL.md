---
name: designlang-tokens
description: Use when styling UI for chutes.ai — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://chutes.ai/
Extracted by designlang v7.0.0 on 2026-07-04T23:00:05.285Z

## Semantic tokens (use these)
- color.action.primary: #63d297
- color.surface.default: #121212
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: Tomato Grotesk

## Regions
- nav
- nav
- pricing
- pricing
- content
- content
- testimonials
- pricing
- cta
- content
- content
- pricing
- pricing
- cta
- footer
- content
- sidebar
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
