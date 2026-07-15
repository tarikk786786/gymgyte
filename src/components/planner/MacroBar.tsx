import { memo } from "react";

/**
 * Segmented horizontal bar showing protein / carb / fat share of total
 * calories. Extracted from the diet routes for reuse.
 *
 * `parts` is a plain array — callers should pass a stable reference (derived
 * from a memoized `result`) to hit the memo cache.
 */
export type MacroPart = { pct: number; color: string; label: string };

export const MacroBar = memo(function MacroBar({ parts }: { parts: MacroPart[] }) {
  return (
    <>
      <div
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/5"
        role="img"
        aria-label={parts.map((p) => p.label).join(", ")}
      >
        {parts.map((p, i) => (
          <div key={i} style={{ width: `${p.pct * 100}%`, background: p.color }} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {parts.map((p, i) => (
          <span key={i} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: p.color }}
              aria-hidden="true"
            />
            {p.label}
          </span>
        ))}
      </div>
    </>
  );
});
