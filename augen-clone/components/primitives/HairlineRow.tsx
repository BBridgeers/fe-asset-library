import type { ReactNode } from 'react';

export function HairlineRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="hairline-top grid grid-cols-1 gap-2 py-5 sm:grid-cols-[240px_1fr] sm:gap-8">
      <div className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </div>
      <div className="text-base text-fg">{children}</div>
    </div>
  );
}
