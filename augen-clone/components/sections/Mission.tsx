'use client';

import { useRef } from 'react';
import { BumpReveal } from '@/components/primitives/BumpReveal';
import { MissionVideoBg } from './MissionVideoBg';
import { BRAND } from '@/lib/brand';

export function Mission() {
  const sectionRef = useRef<HTMLElement>(null);

  // Stagger sequence tracks the reading order of the section.
  // Header + marker, then 3 cards (3 lines each), then 3 metadata rows, then glossary.
  let i = 0;
  const next = () => i++;

  // Cream-on-dark color palette for text over the dimmed video
  const cream = '#EDEAE3';
  const creamMuted = 'rgba(237,234,227,0.7)';
  const creamFaint = 'rgba(237,234,227,0.45)';
  const lineOnDark = 'rgba(237,234,227,0.18)';

  return (
    <section
      ref={sectionRef}
      id="mission"
      data-ambient-blocker
      className="relative"
      // No solid background — we paint the dark backdrop ourselves below
      // with fades at the top and bottom edges so the sections above/below
      // show through naturally.
    >
      {/* Glasses video background — scrubs with scroll. */}
      <MissionVideoBg src="/glasses.mp4" sectionRef={sectionRef} />

      {/* Content sits above the video overlay */}
      <div
        className="relative z-10 mx-auto max-w-container px-5 py-section-mobile md:px-8 md:py-section"
        style={{ color: cream }}
      >
        <div className="mb-16 flex items-end justify-between">
          <BumpReveal as="span" index={next()}>
            <span
              data-robot-target
              className="font-mono text-xs tracking-[0.14em]"
              style={{ color: creamMuted }}
            >
              At {BRAND.name}
            </span>
          </BumpReveal>
          <BumpReveal as="span" index={next()}>
            <span
              className="font-mono text-xs uppercase tracking-[0.14em]"
              style={{ color: creamMuted }}
            >
              0.
            </span>
          </BumpReveal>
        </div>

        <div className="grid gap-10 md:grid-cols-3 md:gap-14">
          {BRAND.mission.map((c) => {
            const markerIdx = next();
            const titleIdx = next();
            const bodyIdx = next();
            return (
              <article key={c.marker} className="flex flex-col">
                <BumpReveal index={markerIdx} className="mb-6">
                  <span
                    data-robot-target
                    className="font-mono text-xs tracking-[0.14em]"
                    style={{ color: creamMuted }}
                  >
                    {c.marker}
                  </span>
                </BumpReveal>
                <BumpReveal
                  as="h2"
                  index={titleIdx}
                  className="mb-4 font-display text-xl font-medium tracking-tight-display md:text-2xl"
                >
                  <span style={{ color: cream }}>{c.title}</span>
                </BumpReveal>
                <BumpReveal as="p" index={bodyIdx} className="text-base">
                  <span style={{ color: creamMuted }}>{c.body}</span>
                </BumpReveal>
              </article>
            );
          })}
        </div>

        <div className="mt-24">
          {[
            ['Industries', BRAND.industries],
            ['Core Business', BRAND.coreBusiness],
            ['Domain', BRAND.domain],
          ].map(([label, value]) => (
            <BumpReveal key={label} index={next()}>
              <div
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[240px_1fr] sm:gap-8"
                style={{ borderTop: `1px solid ${lineOnDark}` }}
              >
                <div
                  className="font-mono text-xs uppercase tracking-[0.14em]"
                  style={{ color: creamMuted }}
                >
                  {label}
                </div>
                <div className="text-base" style={{ color: cream }}>
                  {value}
                </div>
              </div>
            </BumpReveal>
          ))}
        </div>

        <div
          className="mt-10 pt-6"
          style={{ borderTop: `1px solid ${lineOnDark}` }}
        >
          <BumpReveal
            index={next()}
            className="mb-4 font-mono text-xs uppercase tracking-[0.14em]"
          >
            <span style={{ color: creamMuted }}>How we talk</span>
          </BumpReveal>
          <ul className="grid gap-3 text-sm md:grid-cols-3">
            {BRAND.glossary.map((f) => (
              <BumpReveal as="li" key={f.term} index={next()}>
                <span className="font-display" style={{ color: cream }}>
                  {f.term}
                  <sup className="font-mono text-xs">{f.marker}</sup>
                </span>
                <span className="mx-2" style={{ color: creamFaint }}>
                  —
                </span>
                <span style={{ color: creamMuted }}>{f.definition}</span>
              </BumpReveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
