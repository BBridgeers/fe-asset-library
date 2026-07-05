# Agent instructions — design system

This project follows the design system extracted from https://ribbit.dk/.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://ribbit.dk/
Extracted by designlang v7.0.0 on 2026-07-05T06:17:17.710Z

## Semantic tokens (use these)
- color.action.primary: #a88bfa
- color.surface.default: #fafafa
- color.text.body: #000000
- radius.control: 5px
- typography.body.fontFamily: FKGroteskNeue

## Regions
- nav
- nav
- testimonials
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
