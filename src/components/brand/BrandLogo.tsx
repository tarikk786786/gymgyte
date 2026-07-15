import { Link } from "@tanstack/react-router";
import { Dumbbell } from "lucide-react";

type Props = {
  size?: "sm" | "md";
  href?: string;
  className?: string;
};

/** Brand mark + wordmark. Shared across nav, footer, planner shell. */
export function BrandLogo({ size = "md", href = "/", className = "" }: Props) {
  const box = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const text = size === "sm" ? "text-base" : "text-lg sm:text-xl";
  const content = (
    <>
      <div
        className={`grid ${box} shrink-0 place-items-center rounded-lg knurl`}
        style={{ background: "var(--gradient-brand)", boxShadow: "0 0 20px -6px var(--electric)" }}
      >
        <Dumbbell className={`${icon} text-black`} strokeWidth={3} aria-hidden="true" />
      </div>
      <span className={`font-display ${text} italic uppercase tracking-tighter leading-none`}>
        Gym<span className="text-[var(--electric)]">Gyte</span>
      </span>
    </>
  );
  const cls = `flex items-center gap-2 ${className}`;
  return href.startsWith("/") ? (
    <Link to={href} aria-label="GymGyte home" className={cls}>
      {content}
    </Link>
  ) : (
    <a href={href} aria-label="GymGyte home" className={cls}>
      {content}
    </a>
  );
}
