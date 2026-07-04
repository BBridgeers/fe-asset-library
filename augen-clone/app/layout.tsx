import type { Metadata, Viewport } from 'next';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { CursorDot } from '@/components/primitives/CursorDot';
import { SidebarRobot } from '@/components/layout/SidebarRobot';
import { AmbientBed } from '@/components/layout/AmbientBed';
import { BRAND } from '@/lib/brand';
import './globals.css';

const display = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.heroBody,
  metadataBase: new URL('https://augen.example'),
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.heroBody,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.heroBody,
  },
};

export const viewport: Viewport = {
  themeColor: '#F5F3EE',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>
        <AmbientBed />
        <SmoothScroll>
          {children}
          <CursorDot />
          <SidebarRobot />
        </SmoothScroll>
      </body>
    </html>
  );
}
