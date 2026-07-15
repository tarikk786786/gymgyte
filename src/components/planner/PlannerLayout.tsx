import type { ReactNode } from "react";

/**
 * Planner sidebar form wrapper. Applies the standard glass card styles,
 * sticky positioning on desktop, and wires the submit handler to a
 * caller-provided generator.
 */
export function PlannerForm({
  ariaLabel,
  onGenerate,
  children,
}: {
  ariaLabel: string;
  onGenerate: () => void;
  children: ReactNode;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate();
      }}
      className="rounded-3xl glass p-5 sm:p-6 space-y-4 h-fit lg:sticky lg:top-24"
      aria-label={ariaLabel}
    >
      {children}
    </form>
  );
}

/**
 * Right-column results section wrapper. Applies `aria-live="polite"` so
 * screen readers announce generated results without stealing focus.
 */
export function PlannerResults({ children }: { children: ReactNode }) {
  return (
    <section aria-live="polite" className="space-y-5">
      {children}
    </section>
  );
}

/**
 * Two-column planner grid: sticky form on the left, results on the right.
 * Collapses to a single stacked column below `lg`.
 */
export function PlannerGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">{children}</div>;
}

/**
 * Titled result panel with a right-aligned action (typically the PDF
 * download button). Renders the standard glass shell + header + children.
 */
export function ResultPanel({
  title,
  subtitle,
  action,
  children,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-3xl glass p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
          {subtitle ? <p className="text-xs text-muted-foreground">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
