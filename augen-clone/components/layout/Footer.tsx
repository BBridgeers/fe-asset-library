import { Link } from '@/components/primitives/Link';
import { BRAND } from '@/lib/brand';

// Cream on ambient-video palette — same hierarchy as the CTA cards / Aim / Overview:
//   - primary: full cream (#EDEAE3)
//   - body: cream at 72%
//   - label/meta: cream at 55%
//   - hairline borders: cream at 14%
const cream = '#EDEAE3';
const creamMuted = 'rgba(237,234,227,0.72)';
const creamLabel = 'rgba(237,234,227,0.55)';
const creamHairline = 'rgba(237,234,227,0.14)';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mx-auto max-w-container px-5 pb-10 pt-section-mobile md:px-8 md:pt-section"
      style={{ color: cream }}
    >
      <div
        className="grid grid-cols-1 gap-10 pt-12 md:grid-cols-[1.2fr_1fr_1fr_auto]"
        style={{ borderTop: `1px solid ${creamHairline}` }}
      >
        <div>
          <div className="font-display text-base font-semibold" style={{ color: cream }}>
            augen
          </div>
          <p className="mt-6 max-w-[280px] text-sm" style={{ color: creamMuted }}>
            {BRAND.tagline}
          </p>
        </div>

        <div>
          <div
            className="mb-6 font-mono text-xs uppercase tracking-[0.14em]"
            style={{ color: creamLabel }}
          >
            1.0 Pages
          </div>
          <ul className="space-y-2 text-base" style={{ color: cream }}>
            {BRAND.footer.pages.map((p) => (
              <li key={p.label}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div
            className="mb-6 font-mono text-xs uppercase tracking-[0.14em]"
            style={{ color: creamLabel }}
          >
            2.0 Follow
          </div>
          <ul className="space-y-2 text-base" style={{ color: cream }}>
            {BRAND.footer.follow.map((p) => (
              <li key={p.label}>
                <Link href={p.href} external>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:text-right">
          <div
            className="mb-6 font-mono text-xs uppercase tracking-[0.14em]"
            style={{ color: creamLabel }}
          >
            3.0 Origin
          </div>
          <div className="text-base" style={{ color: cream }}>
            {BRAND.country}
          </div>
          <div className="mt-1 text-sm" style={{ color: creamMuted }}>
            {BRAND.domain}
          </div>
        </div>
      </div>

      <div
        className="mt-20 flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between"
        style={{ borderTop: `1px solid ${creamHairline}` }}
      >
        <div className="flex flex-wrap gap-6 text-xs" style={{ color: creamMuted }}>
          {BRAND.footer.legal.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <span
          className="font-mono text-xs uppercase tracking-[0.14em]"
          style={{ color: creamMuted }}
        >
          © {year} {BRAND.name}. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
