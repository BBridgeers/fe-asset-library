import { ProgressRobot } from './ProgressRobot';

/**
 * The Progress section is now the full-bleed interactive Spline card.
 * All copy (label, heading, body, CTA) lives inside the card alongside the
 * 3D robot scene. See ProgressRobot.tsx for layout.
 */
export function Progress() {
  return (
    <section id="progress-section" className="relative w-full">
      <ProgressRobot />
    </section>
  );
}
