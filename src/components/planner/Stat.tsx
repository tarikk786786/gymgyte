import { memo, type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";

/**
 * Reusable stat tile — icon + label in the header, big value + optional unit
 * below. Used across all planner result panels (diet, indian-diet, workout).
 *
 * `value` accepts string or number so it can render "4-day" or "hypertrophy"
 * without prop gymnastics. `accent` swaps the icon color from electric → neon
 * to distinguish the primary/target tile from supporting metrics.
 *
 * Pure & memoized — parent forms re-render on every keystroke; only the tile
 * whose value actually changed will re-render.
 */
export type StatProps = {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  unit?: string;
  accent?: boolean;
};

export const Stat = memo(function Stat({ icon: Icon, label, value, unit, accent }: StatProps) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
          {label}
        </span>
        <Icon
          className={`h-4 w-4 ${accent ? "text-[var(--neon)]" : "text-[var(--electric)]"}`}
          aria-hidden="true"
        />
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="font-display text-2xl font-bold capitalize sm:text-3xl">{value}</span>
        {unit ? <span className="text-xs text-muted-foreground sm:text-sm">{unit}</span> : null}
      </div>
    </div>
  );
});
