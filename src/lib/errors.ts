// Small, dependency-light error-handling utilities.
// Import from here rather than reinventing NaN guards / try/catch wrappers.

import { reportLovableError } from "./lovable-error-reporting";

/** Turn any thrown value into a human-readable string for UI/toast. */
export function toErrorMessage(err: unknown, fallback = "Something went wrong."): string {
  if (err instanceof Error && err.message) return err.message;
  if (typeof err === "string" && err.trim()) return err;
  return fallback;
}

/** Clamp a number to [min, max]. Non-finite input falls back to `fallback`. */
export function clampNumber(v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return fallback;
  if (n < min) return min;
  if (n > max) return max;
  return n;
}

/** Parse a form input value into an integer within [min, max], falling back on empty/NaN. */
export function parseIntInput(raw: string, min: number, max: number, fallback: number): number {
  if (raw === "" || raw === "-") return fallback;
  const n = Number.parseInt(raw, 10);
  return clampNumber(n, min, max, fallback);
}

/**
 * Run an async function with unified error handling.
 * On failure: reports to Lovable, invokes `onError` (typically a toast), and swallows.
 * On success: returns the resolved value.
 */
export async function safeAsync<T>(
  fn: () => Promise<T> | T,
  onError: (message: string, err: unknown) => void,
  context: Record<string, unknown> = {},
): Promise<T | undefined> {
  try {
    return await fn();
  } catch (err) {
    // Log with the full Error so stack is preserved in the console.
    console.error(err);
    reportLovableError(err, { source: "safeAsync", ...context });
    onError(toErrorMessage(err), err);
    return undefined;
  }
}

/** Same as safeAsync but for synchronous callers; returns fallback on throw. */
export function safeCall<T>(fn: () => T, fallback: T, context: Record<string, unknown> = {}): T {
  try {
    return fn();
  } catch (err) {
    console.error(err);
    reportLovableError(err, { source: "safeCall", ...context });
    return fallback;
  }
}
