import { FileDown } from "lucide-react";
import { GhostButton } from "@/components/planner/PlannerUI";

/**
 * "Download PDF" ghost button — collapses to "PDF" on narrow viewports.
 * Shared across all three planner result panels.
 */
export function DownloadPdfButton({
  onClick,
  label = "Download PDF",
  shortLabel = "PDF",
  hideShortAt = "sm",
}: {
  onClick: () => void;
  label?: string;
  shortLabel?: string;
  /** Tailwind breakpoint at which the long label appears. */
  hideShortAt?: "sm" | "md";
}) {
  const longCls = hideShortAt === "md" ? "hidden md:inline" : "hidden sm:inline";
  const shortCls = hideShortAt === "md" ? "md:hidden" : "sm:hidden";
  return (
    <GhostButton onClick={onClick} aria-label={label}>
      <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
      <span className={longCls}>{label}</span>
      <span className={shortCls}>{shortLabel}</span>
    </GhostButton>
  );
}
