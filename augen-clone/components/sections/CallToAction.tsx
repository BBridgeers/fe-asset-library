import { Link } from '@/components/primitives/Link';
import { ScrollRevealCard } from '@/components/primitives/ScrollRevealCard';
import { BRAND } from '@/lib/brand';

// Same Apple-Card glass as the Aim section — so the two read as a pair of
// "summary" blocks at the end of the page.
const glassCardStyle: React.CSSProperties = {
  backgroundColor: 'rgba(17,17,17,0.92)',
  backdropFilter: 'blur(24px) saturate(1.4)',
  WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
  borderRadius: '22px',
  border: '1px solid rgba(255,255,255,0.10)',
  boxShadow:
    '0 1px 0 0 rgba(255,255,255,0.14) inset, 0 0 0 0.5px rgba(255,255,255,0.04) inset, 0 24px 64px -20px rgba(0,0,0,0.45)',
  color: '#EDEAE3',
};

export function CallToAction() {
  return (
    <section className="mx-auto max-w-container px-5 py-section-mobile md:px-8 md:py-section">
      <div className="grid gap-6 md:grid-cols-3 md:gap-8">
        {BRAND.cta.map((c, i) => (
          <ScrollRevealCard
            key={c.marker}
            className="flex flex-col px-7 py-10 md:px-9 md:py-12"
            style={glassCardStyle}
            stagger={i * 0.04}
          >
            <span
              data-robot-target
              className="mb-6 font-mono text-xs tracking-[0.18em]"
              style={{ color: 'rgba(237,234,227,0.55)' }}
            >
              {c.marker}
            </span>
            <h3
              className="mb-5 font-display text-2xl font-medium leading-[0.95] tracking-tight-hero md:text-3xl"
              style={{ color: '#EDEAE3' }}
            >
              {c.title}
            </h3>
            <p
              className="mb-8 text-base"
              style={{ color: 'rgba(237,234,227,0.72)' }}
            >
              {c.body}
            </p>
            <Link
              href={c.link.href}
              className="mt-auto inline-flex items-center justify-center self-start px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-300 ease-expo"
              style={{
                backgroundColor: '#EDEAE3',
                color: '#111111',
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.18)',
              }}
            >
              {c.link.label}
            </Link>
          </ScrollRevealCard>
        ))}
      </div>
    </section>
  );
}
