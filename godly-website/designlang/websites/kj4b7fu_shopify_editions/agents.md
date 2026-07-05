# Agent instructions — design system

This project follows the design system extracted from https://www.shopify.com/editions/winter2026.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://www.shopify.com/editions/winter2026
Extracted by designlang v7.0.0 on 2026-07-05T05:55:51.015Z

## Semantic tokens (use these)
- color.action.primary: #f7f7ee
- color.surface.default: #000000
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: NeueMontreal

## Regions
- nav
- nav
- testimonials
- sidebar
- nav
- content
- content
- content
- content
- content
- testimonials
- content
- content
- content
- content
- content
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
