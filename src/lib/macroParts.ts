import type { MacroPart } from "@/components/planner/MacroBar";

/**
 * Convert protein/carb/fat gram macros into normalized bar segments.
 *
 * Colors default to the electric/neon/gold triad used across planner pages;
 * callers can override (e.g. Indian diet uses saffron for fat).
 * A zero-safe divisor prevents NaN when the fallback (all zeros) is active.
 */
export function macroParts(
  macros: { protein: number; carbs: number; fat: number },
  colors: { protein?: string; carbs?: string; fat?: string } = {},
): MacroPart[] {
  const proteinKcal = macros.protein * 4;
  const carbsKcal = macros.carbs * 4;
  const fatKcal = macros.fat * 9;
  const total = proteinKcal + carbsKcal + fatKcal || 1;
  const pct = (v: number) => Math.round((v / total) * 100);
  return [
    {
      pct: proteinKcal / total,
      color: colors.protein ?? "var(--electric)",
      label: `Protein ${pct(proteinKcal)}%`,
    },
    {
      pct: carbsKcal / total,
      color: colors.carbs ?? "var(--neon)",
      label: `Carbs ${pct(carbsKcal)}%`,
    },
    { pct: fatKcal / total, color: colors.fat ?? "#c9a84c", label: `Fat ${pct(fatKcal)}%` },
  ];
}
