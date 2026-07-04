import { notFound } from 'next/navigation';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { BRAND } from '@/lib/brand';

// Footer nav references A¹ Sense / B¹ Eye / A¹ Neuro — render simple detail pages
// for the ones we have assets for; 'neuro' is a coming-soon stub.
const PRODUCTS = [
  ...BRAND.approach.products,
  { id: 'neuro', marker: 'A¹', name: 'Neuro', caption: 'In development.', src: '' },
] as const;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find((p) => p.id === params.slug);
  if (!product) return {};
  return {
    title: `${product.marker} ${product.name} — ${BRAND.name}`,
    description: product.caption,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find((p) => p.id === params.slug);
  if (!product) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-container px-5 pb-section-mobile pt-40 md:px-8 md:pb-section md:pt-56">
        <span className="label-mono">
          {product.marker} / {product.name}
        </span>
        <h1 className="mt-6 font-display font-semibold leading-[0.95] tracking-tight-hero text-[clamp(4rem,12vw,12rem)]">
          {product.name}.
        </h1>
        <p className="mt-10 max-w-prose text-xl text-fg-muted md:text-2xl">
          {product.caption}
        </p>
      </main>
      <Footer />
    </>
  );
}
