import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";

/**
 * Landing top-nav. Uses TanStack `<Link>` for client routing on internal
 * routes and an accessible disclosure for the mobile menu.
 */
export function Nav() {
  const [open, setOpen] = useState(false);

  // Close menu on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const navLinkCls =
    "rounded-full px-4 py-2 text-xs font-extrabold uppercase italic tracking-tighter text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full glass px-3 py-2 sm:mt-8 sm:px-4 md:mt-11 md:px-5">
        <BrandLogo href="/" />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <Link to="/diet" className={navLinkCls}>
            Diet
          </Link>
          <Link to="/indian-diet" className={navLinkCls}>
            Budget
          </Link>
          <Link to="/workout" className={navLinkCls}>
            Workout
          </Link>
          <a
            href="https://vaidya.tarikislam.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full border-2 border-[var(--electric)]/60 px-3 py-1.5 text-xs font-extrabold uppercase italic tracking-tighter text-[var(--electric)] transition-all hover:bg-[var(--electric)] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
          >
            ⚕ Vaidya
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/diet"
            className="hidden rounded-full bg-[var(--electric)] px-5 py-2.5 text-xs font-black uppercase italic tracking-tighter text-black transition hover:-translate-y-0.5 hover:shadow-[0_0_20px_-4px_var(--electric)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60 sm:inline-flex"
          >
            Start →
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-border/60 text-foreground transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60 md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div id="mobile-nav" hidden={!open} className="mx-auto mt-2 max-w-6xl px-3 md:hidden">
        <nav aria-label="Mobile primary" className="flex flex-col gap-1 rounded-2xl glass p-3">
          {[
            { to: "/diet", label: "Diet" },
            { to: "/indian-diet", label: "Budget" },
            { to: "/workout", label: "Workout" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-extrabold uppercase italic tracking-tighter text-foreground transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://vaidya.tarikislam.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border-2 border-[var(--electric)]/60 px-4 py-3 text-sm font-extrabold uppercase italic tracking-tighter text-[var(--electric)] transition hover:bg-[var(--electric)] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
          >
            ⚕ Visit Vaidya
          </a>
          <Link
            to="/diet"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl bg-[var(--electric)] px-4 py-3 text-center text-sm font-black uppercase italic tracking-tighter text-black transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
          >
            Get started →
          </Link>
        </nav>
      </div>
    </header>
  );
}
