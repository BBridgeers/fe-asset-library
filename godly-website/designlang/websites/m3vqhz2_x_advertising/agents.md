# Agent instructions — design system

This project follows the design system extracted from https://business.x.com/en/advertising.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://business.x.com/en/advertising
Extracted by designlang v7.0.0 on 2026-07-05T06:17:32.568Z

## Semantic tokens (use these)
- color.action.primary: #000000
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 14px
- typography.body.fontFamily: xVF

## Regions
- nav
- nav
- nav
- content
- hero
- features
- nav
- pricing
- hero
- hero
- content
- hero
- content
- nav
- content
- footer
- nav
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
