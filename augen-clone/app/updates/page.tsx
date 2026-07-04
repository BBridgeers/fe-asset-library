import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { BRAND } from '@/lib/brand';

export const metadata = {
  title: `Updates — ${BRAND.name}`,
};

export default function UpdatesPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-container px-5 pb-section-mobile pt-40 md:px-8 md:pb-section md:pt-56">
        <span className="label-mono">0. Updates</span>
        <h1 className="mt-6 font-display text-4xl font-semibold leading-[0.95] tracking-tight-hero md:text-[clamp(4rem,10vw,10rem)]">
          Soon.
        </h1>
        <p className="mt-10 max-w-prose text-lg text-fg-muted">
          Our field notes, research publications, and shipping log will appear
          here. Until then, an honest empty page.
        </p>
      </main>
      <Footer />
    </>
  );
}
