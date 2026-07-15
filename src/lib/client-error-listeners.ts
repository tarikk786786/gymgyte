import { toast } from "sonner";
import { reportLovableError } from "@/lib/lovable-error-reporting";

let installed = false;

/**
 * Installs window-level listeners for uncaught errors and unhandled promise
 * rejections. Reports each event to Lovable and surfaces a user-visible toast
 * so silent client crashes stop being invisible in production.
 *
 * Idempotent — safe to call from every mount.
 */
export function installClientErrorListeners(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;

  const isIgnorable = (msg: string) =>
    !msg ||
    msg.includes("ResizeObserver") ||
    // React auto-recovers by client-rendering — no user-facing action needed.
    msg.includes("Switched to client rendering") ||
    msg.includes("Hydration failed") ||
    msg.includes("Minified React error");

  window.addEventListener("error", (event) => {
    const error = event.error ?? new Error(event.message || "Unknown error");
    if (isIgnorable(event.message || error.message || "")) return;
    reportLovableError(error, { source: "window.onerror" });
    console.error("[unhandled error]", error);
    toast.error("Something went wrong", {
      description: (error.message ?? "An unexpected error occurred.").slice(0, 140),
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    const error = reason instanceof Error ? reason : new Error(String(reason));
    if (isIgnorable(error.message || "")) return;
    reportLovableError(error, { source: "unhandledrejection" });
    console.error("[unhandled rejection]", error);
    toast.error("Request failed", {
      description: (error.message ?? "A background task failed.").slice(0, 140),
    });
  });
}
