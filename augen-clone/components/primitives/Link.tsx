'use client';

import NextLink from 'next/link';
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'className'>;

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, children, className, external, ...rest },
  ref,
) {
  const classes = cn('hover-underline', className);

  if (external || href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink ref={ref} href={href} className={classes} {...rest}>
      {children}
    </NextLink>
  );
});
