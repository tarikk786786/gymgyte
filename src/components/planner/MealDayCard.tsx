import { memo, type ReactNode } from "react";

/**
 * Card representing one day of meals — used by both English and Indian diet
 * planners. Each meal renders slot (BREAKFAST/LUNCH/...), a right-aligned
 * badge (meal name or ₹ cost), an optional prominent title line, and the
 * comma-joined items.
 *
 * Accepts an optional `headerRight` slot (e.g. per-day cost badge).
 */
export type MealRow = {
  slot: string;
  /** Small right-aligned label above items — meal name or ₹ cost. */
  badge: string;
  /** Optional bold title rendered on its own line (Indian diet uses it). */
  title?: string;
  items: string[];
};

export const MealDayCard = memo(function MealDayCard({
  day,
  headerRight,
  meals,
}: {
  day: string;
  headerRight?: ReactNode;
  meals: MealRow[];
}) {
  return (
    <article className="rounded-2xl border border-border/70 bg-card/60 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold sm:text-lg">{day}</h3>
        {headerRight}
      </div>
      <ul className="space-y-2.5 text-sm">
        {meals.map((m) => (
          <li key={m.slot} className="rounded-xl border border-border/60 bg-background/40 p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {m.slot}
              </span>
              <span className="text-xs font-medium text-[var(--electric)]">{m.badge}</span>
            </div>
            {m.title ? <div className="mt-1 text-sm font-medium">{m.title}</div> : null}
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {m.items.join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
});
