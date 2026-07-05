---
name: designlang-tokens
description: Use when styling UI for elevenlabs.io — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://elevenlabs.io
Extracted by designlang v7.0.0 on 2026-07-04T21:50:52.667Z

## Semantic tokens (use these)
- color.action.primary: #f5f3f1
- color.surface.default: #fdfcfc
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: Inter

## Regions
- pricing
- nav
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
