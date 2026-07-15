import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [{ title: "Not found — GymGyte" }, { name: "robots", content: "noindex" }],
  }),
  component: SplatNotFound,
});

function SplatNotFound() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          404 · Off the trail
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-foreground md:text-6xl">
          This page isn't in your plan.
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you're looking for was moved, renamed, or never existed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-black transition hover:scale-[1.02]"
            style={{ background: "var(--gradient-brand)" }}
          >
            Back home
          </Link>
          <Link
            to="/diet"
            className="inline-flex items-center justify-center rounded-full border border-border/60 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-card"
          >
            Make a Diet Plan
          </Link>
        </div>
      </div>
    </div>
  );
}
