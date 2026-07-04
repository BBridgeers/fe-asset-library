import { ScrollRevealCard } from '@/components/primitives/ScrollRevealCard';
import { BRAND } from '@/lib/brand';

// Shared Apple-Card-style glossy glass: dark translucent bg, 22px radius,
// specular top-edge glint, soft drop shadow, cream text. Same family as the
// nav pill and the Overview bubble so the section reads as a coherent system.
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

export function Aim() {
  return (
    <section className="mx-auto max-w-container px-5 py-section-mobile md:px-8 md:py-section">
      <ScrollRevealCard
        className="grid gap-10 px-7 py-10 md:grid-cols-[1fr_2fr] md:gap-16 md:px-12 md:py-14"
        style={glassCardStyle}
      >
        <div data-robot-target>
          <span
            className="font-mono text-xs uppercase tracking-[0.18em]"
            style={{ color: 'rgba(237,234,227,0.55)' }}
          >
            {BRAND.aim.label}
          </span>
        </div>
        <div>
          <h2
            className="mb-10 font-display text-3xl font-medium leading-[0.95] tracking-tight-hero md:text-4xl"
            style={{ color: '#EDEAE3' }}
          >
            {BRAND.aim.heading}
          </h2>
          <p
            className="font-display text-xl font-medium leading-tight tracking-tight-display md:text-2xl"
            style={{ color: 'rgba(237,234,227,0.78)' }}
          >
            {BRAND.aim.body}
          </p>
          <p className="mt-6 text-base" style={{ color: 'rgba(237,234,227,0.5)' }}>
            The future lies in our hands.
          </p>
        </div>
      </ScrollRevealCard>
    </section>
  );
}
