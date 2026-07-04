import { Aim } from './Aim';
import { CallToAction } from './CallToAction';

/**
 * Closing stretch: Aim card + CallToAction triptych. The site-wide AmbientBed
 * (mounted in app/layout.tsx) already supplies the flowers video backdrop, so
 * this wrapper is just a section boundary for the two cards.
 */
export function Closing() {
  return (
    <section className="relative w-full">
      <Aim />
      <CallToAction />
    </section>
  );
}
