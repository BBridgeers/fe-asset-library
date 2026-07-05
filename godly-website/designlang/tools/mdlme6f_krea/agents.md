# Agent instructions — design system

This project follows the design system extracted from https://www.krea.ai.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://www.krea.ai
Extracted by designlang v7.0.0 on 2026-07-04T23:02:00.315Z

## Semantic tokens (use these)
- color.action.primary: #fff6d5
- color.surface.default: #101010
- color.text.body: #ffffff
- radius.control: 2px
- typography.body.fontFamily: Suisse Intl

## Regions
- pricing
- pricing
- nav
- pricing
- pricing
- hero
- hero
- content
- hero
- hero
- hero
- hero
- hero
- footer
- pricing
- pricing
- content
- testimonials
- content
- content
- content
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
