import { lazy, Suspense } from "react";
import { useHydrated } from "@/hooks/useHydrated";

// Three.js is browser-only (no WebGL in SSR/Worker). Load the scene lazily
// so the initial JS bundle stays small and SSR never touches three.
const Scene = lazy(() => import("./Hero3DScene"));

export function Hero3D({ className }: { className?: string }) {
  const hydrated = useHydrated();
  return (
    <div
      className={
        "relative aspect-square w-full overflow-hidden rounded-3xl gradient-border glow-blue " +
        (className ?? "")
      }
      style={{
        background: "radial-gradient(circle at 50% 40%, rgba(56,189,248,0.15), transparent 60%)",
      }}
    >
      {hydrated ? (
        <Suspense fallback={<Fallback />}>
          <Scene />
        </Suspense>
      ) : (
        <Fallback />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
      <div className="pointer-events-none absolute left-4 top-4 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--neon)] align-middle animate-pulse-glow" />
        Live · Drag to interact
      </div>
    </div>
  );
}

function Fallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-[var(--electric)]"
        aria-label="Loading 3D scene"
      />
    </div>
  );
}
