import { useMemo, useState, useCallback } from "react";
import { safeCall } from "@/lib/errors";

// Shared planner form scaffolding: input state, `set(key, value)` updater,
// derived result memo (with error isolation), and a "generated" flag.
export function usePlannerForm<I, R>(initial: I, compute: (i: I) => R, fallback: R) {
  const [input, setInput] = useState<I>(initial);
  const [generated, setGenerated] = useState(false);

  const result = useMemo(
    () => safeCall(() => compute(input), fallback, { hook: "usePlannerForm" }),
    // `compute` and `fallback` are stable per route; input drives recomputation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [input],
  );

  const set = useCallback(
    <K extends keyof I>(k: K, v: I[K]) => setInput((s) => ({ ...s, [k]: v })),
    [],
  );

  const generate = useCallback(() => setGenerated(true), []);

  return { input, set, result, generated, generate };
}
