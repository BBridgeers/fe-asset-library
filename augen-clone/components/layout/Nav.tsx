'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/components/primitives/Link';
import { useLenis } from '@/lib/lenisContext';
import { BRAND } from '@/lib/brand';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 40);
    check();
    if (lenis) {
      lenis.on('scroll', check);
      return () => void lenis.off('scroll', check);
    }
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [lenis]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-5">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-6 px-5 py-3 md:gap-8 md:px-7 md:py-3.5"
        style={{
          // Dark glass pill — same family as the Overview bubble
          backgroundColor: scrolled ? 'rgba(17,17,17,0.62)' : 'rgba(17,17,17,0.45)',
          backdropFilter: 'blur(28px) saturate(1.6)',
          WebkitBackdropFilter: 'blur(28px) saturate(1.6)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '9999px',
          // Specular top-edge glint + soft depth shadow
          boxShadow:
            '0 1px 0 0 rgba(255,255,255,0.16) inset, 0 0 0 0.5px rgba(255,255,255,0.06) inset, 0 10px 40px -10px rgba(0,0,0,0.45)',
          color: '#EDEAE3',
          transition:
            'background-color 600ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 600ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Link
          href="/"
          className="font-display text-sm font-semibold tracking-tight-body"
          style={{ color: '#EDEAE3' }}
        >
          augen
        </Link>

        {/* Thin divider */}
        <span
          aria-hidden="true"
          className="hidden h-4 w-px md:inline-block"
          style={{ backgroundColor: 'rgba(255,255,255,0.14)' }}
        />

        <ul className="hidden items-center gap-6 md:flex">
          {BRAND.nav.map((item) => (
            <li key={item.num}>
              <Link
                href={item.href}
                className="group inline-flex items-center gap-1.5 text-sm transition-colors duration-300 ease-expo"
                style={{ color: '#EDEAE3' }}
              >
                <span
                  className="font-mono text-[11px] transition-opacity duration-400 ease-expo group-hover:opacity-100"
                  style={{ color: 'rgba(237,234,227,0.55)' }}
                >
                  {item.num}
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <span
          className="font-mono text-xs uppercase tracking-label md:hidden"
          style={{ color: 'rgba(237,234,227,0.7)' }}
        >
          Menu
        </span>
      </nav>
    </header>
  );
}
