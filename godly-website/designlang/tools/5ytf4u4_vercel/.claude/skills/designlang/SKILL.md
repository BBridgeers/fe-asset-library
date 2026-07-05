---
name: designlang-tokens
description: Use when styling UI for vercel.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://vercel.com
Extracted by designlang v7.0.0 on 2026-07-04T22:54:59.950Z

## Semantic tokens (use these)
- color.action.primary: #0070f3
- color.surface.default: #fafafa
- color.text.body: #171717
- radius.control: 1px
- typography.body.fontFamily: GeistSans

## Regions
- nav
- nav
- testimonials
- content
- nav
- nav
- testimonials
- content
- content
- testimonials
- content
- content
- features
- nav
- nav
- nav
- nav
- content
- content
- footer
- nav
- sidebar

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
