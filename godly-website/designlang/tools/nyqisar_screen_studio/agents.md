# Agent instructions — design system

This project follows the design system extracted from https://screen.studio.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://screen.studio
Extracted by designlang v7.0.0 on 2026-07-04T22:11:01.723Z

## Semantic tokens (use these)
- color.action.primary: #4d2ff5
- color.surface.default: #000000
- color.text.body: #ffffff
- radius.control: 6px
- typography.body.fontFamily: Times New Roman

## Regions
- nav
- content
- nav
- content
- content
- content
- content
- content
- content
- content
- content
- content
- testimonials
- pricing
- content
- footer
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
