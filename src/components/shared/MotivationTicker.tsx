import { Flame } from "lucide-react";
import { memo, useMemo } from "react";

/**
 * Rotating quote pool shown in the top banner and reused by the PDF export.
 * Keep this list short and copy-owned in one place so tone stays consistent.
 */
export const MOTIVATION_QUOTES = [
  "Discipline > Motivation.",
  "The pain you feel today is the strength you'll feel tomorrow.",
  "One more rep. One more meal. One more day.",
  "Show up when you don't feel like it.",
  "Your only competition is who you were yesterday.",
  "Sweat is fat crying.",
  "Small steps every day > giant leaps once a year.",
  "Fuel the body. Train the mind. Own the day.",
  "Consistency compounds — like interest on iron.",
  "Strong body. Sharp mind. Full plate.",
  "You don't need more time. You need more focus.",
  "Wake up. Work out. Eat right. Repeat.",
];

/**
 * Fixed top-of-page marquee that scrolls motivational quotes.
 *
 * Perf notes:
 * - Memoized: props never change, so this component renders exactly once.
 * - The doubled `list` is `useMemo`-cached so we don't allocate a new array
 *   on every render.
 * - Keyframes live in `styles.css` (@utility animate-ticker) — not inline —
 *   so the browser doesn't re-parse a <style> tag on hydration.
 * - `will-change: transform` + `content-visibility: auto` let the browser
 *   skip layout for the off-screen strip.
 */
export const MotivationTicker = memo(function MotivationTicker() {
  // Duplicate the pool once so the CSS translateX(-50%) loop seams cleanly.
  const list = useMemo(() => [...MOTIVATION_QUOTES, ...MOTIVATION_QUOTES], []);
  return (
    <div
      aria-label="Daily motivation"
      className="fixed inset-x-0 top-0 z-[60] overflow-hidden border-b-2 border-black bg-[var(--electric)] text-black"
      style={{ contentVisibility: "auto" }}
    >
      <div className="flex items-center gap-3 py-1.5">
        <span className="ml-3 flex shrink-0 items-center gap-1.5 rounded-sm bg-black px-2 py-0.5 text-[10px] font-black uppercase italic tracking-widest text-[var(--electric)]">
          <Flame className="h-3 w-3" aria-hidden="true" /> Daily Fuel
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="animate-ticker flex gap-10 whitespace-nowrap will-change-transform">
            {list.map((q, i) => (
              <span key={i} className="text-xs font-black uppercase italic tracking-tighter">
                ⚡ {q}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});
