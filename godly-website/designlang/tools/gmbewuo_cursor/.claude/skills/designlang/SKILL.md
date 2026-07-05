---
name: designlang-tokens
description: Use when styling UI for cursor.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://cursor.com
Extracted by designlang v7.0.0 on 2026-07-04T23:19:02.395Z

## Semantic tokens (use these)
- color.action.primary: #f7f7f4
- color.surface.default: #f7f7f4
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: CursorGothic

## Regions
- content
- nav
- nav
- nav
- nav
- testimonials
- testimonials
- sidebar
- nav
- content
- testimonials
- features
- testimonials
- testimonials
- features
- content
- content
- content
- content
- content
- hero
- footer
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
