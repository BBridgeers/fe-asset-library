# Agent instructions — design system

This project follows the design system extracted from https://www.shopify.com/editions/spring2026.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://www.shopify.com/editions/spring2026
Extracted by designlang v7.0.0 on 2026-07-05T06:43:42.003Z

## Semantic tokens (use these)
- color.action.primary: #ffffff
- color.surface.default: #090909
- color.text.body: #ffffff
- radius.control: 3px
- typography.body.fontFamily: ShopifyInter

## Regions
- nav
- nav
- nav
- nav
- testimonials
- hero
- nav
- pricing
- pricing
- testimonials
- testimonials
- pricing
- pricing
- testimonials
- testimonials
- testimonials
- testimonials
- pricing
- pricing
- testimonials
- testimonials
- testimonials
- testimonials
- content
- content
- content
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).
