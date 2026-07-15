import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import type { ErrorComponentProps } from "@tanstack/react-router";

export function RouteError({ error, reset }: ErrorComponentProps) {
  return (
    <div className="grid min-h-dvh place-items-center bg-background px-6">
      <div className="max-w-md space-y-5 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-bold">Something broke</h1>
        <p className="text-sm text-muted-foreground">{error?.message ?? "Unexpected error."}</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={reset}
            className="rounded-full px-5 py-2 text-sm font-semibold text-black"
            style={{ background: "var(--gradient-brand)" }}
          >
            Try again
          </button>
          <Link to="/" className="rounded-full glass px-5 py-2 text-sm font-semibold">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-background px-6">
      <div className="max-w-md space-y-5 text-center">
        <h1 className="font-display text-6xl font-bold gradient-text">404</h1>
        <p className="text-sm text-muted-foreground">This page doesn't exist.</p>
        <Link
          to="/"
          className="inline-block rounded-full px-5 py-2 text-sm font-semibold text-black"
          style={{ background: "var(--gradient-brand)" }}
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
