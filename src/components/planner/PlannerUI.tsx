import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import {
  forwardRef,
  memo,
  type SelectHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Eyebrow } from "@/components/shared/Eyebrow";

/**
 * Shared shell + form primitives for the public planner pages
 * (/diet, /indian-diet, /workout).
 *
 * Everything here is presentation-only — no data fetching, no side effects —
 * so leaf components are wrapped in `React.memo` to avoid re-rendering when
 * the parent planner form re-renders on every keystroke.
 */

export function PlannerShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <PublicNav />
      <main id="main-content" className="mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36">
        {children}
        <HealthNotice />
      </main>
    </div>
  );
}

// Static content — memoize so the shell can re-render (route changes) without
// re-diffing the notice tree.
const HealthNotice = memo(function HealthNotice() {
  return (
    <aside
      role="note"
      className="mt-10 flex flex-col items-start justify-between gap-3 rounded-2xl border-2 border-[var(--electric)]/40 bg-[var(--electric)]/[0.06] p-4 sm:flex-row sm:items-center sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--electric)] text-black text-lg"
        >
          ⚕
        </span>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-[var(--electric)]">
            Health notice
          </p>
          <p className="mt-0.5 text-sm text-foreground">
            Got a health issue, injury, or medical concern? Consult a qualified doctor before
            starting any plan.
          </p>
        </div>
      </div>
      <a
        href="https://vaidya.tarikislam.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--electric)] px-4 py-2.5 text-xs font-black uppercase italic tracking-tighter text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_var(--electric)]"
      >
        Visit Vaidya →
      </a>
    </aside>
  );
});

function PublicNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const linkCls = (active: boolean) =>
    `rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-tighter italic transition-all ${
      active
        ? "bg-[var(--electric)] text-black shadow-[0_0_20px_-4px_var(--electric)]"
        : "text-muted-foreground hover:text-foreground hover:scale-[1.03]"
    }`;
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-10 flex max-w-6xl items-center justify-between rounded-full glass px-3 py-1.5 sm:mt-11 sm:px-4 sm:py-2">
        <BrandLogo className="pl-1" />
        <nav aria-label="Primary" className="flex items-center gap-1">
          <Link to="/diet" className={linkCls(pathname === "/diet")}>
            Diet
          </Link>
          <Link to="/indian-diet" className={linkCls(pathname === "/indian-diet")}>
            <span className="hidden sm:inline">Budget</span>
            <span className="sm:hidden">₹</span>
          </Link>
          <Link to="/workout" className={linkCls(pathname === "/workout")}>
            Workout
          </Link>
          <a
            href="https://vaidya.tarikislam.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden items-center gap-1 rounded-full border-2 border-[var(--electric)]/60 px-3 py-1.5 text-xs font-extrabold uppercase italic tracking-tighter text-[var(--electric)] transition-all hover:bg-[var(--electric)] hover:text-black sm:inline-flex"
            title="Health issues? Visit Vaidya"
          >
            ⚕ Vaidya
          </a>
        </nav>
      </div>
    </header>
  );
}

/**
 * Labelled form field wrapper. `htmlFor` must match the child input's `id`
 * so the label is announced by screen readers.
 */
export const Field = memo(function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 ml-1 block text-[10px] font-black uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
});

const baseInputCls =
  "w-full rounded-xl border-2 border-border/80 bg-background/80 px-3.5 py-3 text-sm font-bold text-foreground " +
  "placeholder:font-normal placeholder:text-muted-foreground/70 " +
  "outline-none transition-all focus-visible:border-[var(--electric)] focus-visible:ring-0 focus-visible:shadow-[0_0_0_3px_var(--electric)]/25 " +
  "disabled:opacity-50";

export const TextInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function TextInput(props, ref) {
    return <input ref={ref} {...props} className={`${baseInputCls} ${props.className ?? ""}`} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ children, className, ...rest }, ref) {
    return (
      <div className="relative">
        <select
          ref={ref}
          {...rest}
          className={`${baseInputCls} appearance-none pr-9 ${className ?? ""}`}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    );
  },
);

export function PrimaryButton({
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={
        "group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--electric)] px-6 py-4 text-sm font-black uppercase italic tracking-tighter text-black " +
        "transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_var(--electric)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/60 " +
        "active:translate-y-0 active:scale-[0.98] " +
        (rest.className ?? "")
      }
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-0 translate-y-full bg-white/25 transition-transform duration-300 group-hover:translate-y-0"
      />
    </button>
  );
}

export function GhostButton({ children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-foreground " +
        "transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric)]/40 " +
        (rest.className ?? "")
      }
    >
      {children}
    </button>
  );
}

/**
 * Big page hero block with an eyebrow tag, a two-tone display title (the
 * `accent` substring is coloured), and a description. `memo` avoids
 * re-rendering the whole hero when only form state changes below.
 */
export const PageHeader = memo(function PageHeader({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: ReactNode;
  title: string;
  accent: string;
  description: string;
}) {
  const [before, after] = title.split(accent);
  return (
    <header className="mb-8 sm:mb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 font-display text-4xl italic leading-[0.9] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        {before}
        <span className="text-[var(--electric)]">{accent}</span>
        {after}
      </h1>
      <div className="mt-3 flex items-center gap-3">
        <span className="h-[3px] w-10 bg-[var(--electric)]" aria-hidden="true" />
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
    </header>
  );
});
