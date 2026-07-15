import type { ReactNode } from "react";

/** Pill-shaped label chip used above headings and in nav rows. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground ${className}`}
    >
      {children}
    </div>
  );
}
