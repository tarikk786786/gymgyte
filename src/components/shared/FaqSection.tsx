/**
 * FaqSection — accessible, SSR-friendly FAQ using native <details>.
 *
 * Rendered content = crawler-visible content, which is required for Google to
 * grant FAQPage rich results (JSON-LD alone isn't enough). Keeping this as
 * native <details> avoids any client JS for expand/collapse.
 */

import { memo } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqSectionProps {
  title?: string;
  items: FaqItem[];
}

export const FaqSection = memo(function FaqSection({
  title = "Frequently asked questions",
  items,
}: FaqSectionProps) {
  return (
    <section aria-labelledby="faq-heading" className="mt-8 rounded-3xl glass p-5 sm:p-6">
      <h2 id="faq-heading" className="font-display text-xl font-bold sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-border/50">
        {items.map((it) => (
          <details key={it.q} className="group py-3 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-medium text-foreground sm:text-base">
              <span>{it.q}</span>
              <span
                aria-hidden="true"
                className="text-[var(--electric)] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 pr-8 text-sm leading-relaxed text-muted-foreground">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
});
