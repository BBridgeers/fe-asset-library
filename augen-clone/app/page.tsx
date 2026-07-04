import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/hero/Hero';
import { OceanSection } from '@/components/sections/OceanSection';
import { Overview } from '@/components/sections/Overview';
import { Mission } from '@/components/sections/Mission';
import { Approach } from '@/components/sections/Approach';
import { Progress } from '@/components/sections/Progress';
import { Closing } from '@/components/sections/Closing';
import { BRAND } from '@/lib/brand';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero
          overhead={BRAND.heroOverhead}
          tagline={BRAND.tagline}
          body={BRAND.heroBody}
          cta={BRAND.heroCta}
          videoSrc="/hero.mp4"
          poster="/hero-poster.svg"
        />
        <OceanSection
          overhead={BRAND.ocean.overhead}
          tagline={BRAND.ocean.tagline}
          body={BRAND.ocean.body}
          cta={BRAND.ocean.cta}
          videoSrc="/ocean.mp4"
          poster="/hero-poster.svg"
        />
        <Overview />
        <Mission />
        <Approach />
        <Progress />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
