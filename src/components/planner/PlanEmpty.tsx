import type { ReactNode } from "react";

/**
 * Placeholder rendered before the user hits "Generate my plan".
 * Used identically across all three planner pages.
 */
export function PlanEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-3xl glass p-8 text-center text-sm text-muted-foreground sm:p-10">
      {children}
    </div>
  );
}
