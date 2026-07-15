import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand/BrandLogo";

type FooterLink = { label: string; href: string; external?: boolean };

const LINKS: FooterLink[] = [
  { label: "Diet plan", href: "/diet" },
  { label: "Budget (₹)", href: "/indian-diet" },
  { label: "Workout plan", href: "/workout" },
  { label: "Health issues? Visit Vaidya", href: "https://vaidya.tarikislam.in/", external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
        <BrandLogo href="/" />
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
        >
          {LINKS.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--electric)] transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.label}
                to={l.href}
                className="transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60"
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>
        <div className="text-xs text-muted-foreground">
          © 2026 GymGyte · Made by{" "}
          <a
            href="https://tarikislam.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--electric)] transition hover:underline"
          >
            tarikislam.in
          </a>
        </div>
      </div>
    </footer>
  );
}
