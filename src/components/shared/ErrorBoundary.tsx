import { Component, type ErrorInfo, type ReactNode } from "react";
import { reportLovableError } from "@/lib/lovable-error-reporting";

interface Props {
  children: ReactNode;
  /** Optional custom fallback. Receives the error and a reset callback. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
  /** Label for diagnostics (which subtree crashed). */
  boundary?: string;
  /** Called when the boundary catches. */
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface State {
  error: Error | null;
}

/**
 * Client-side React error boundary. Wrap risky subtrees (chat, charts,
 * third-party embeds) so a single component crash doesn't blank the route.
 * Route-level errors are handled by TanStack Router's `errorComponent`;
 * this fills the gap for in-component throws that happen after mount.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[ErrorBoundary${this.props.boundary ? `:${this.props.boundary}` : ""}]`, error);
    reportLovableError(error, {
      boundary: this.props.boundary ?? "error_boundary",
      componentStack: info.componentStack ?? undefined,
    });
    this.props.onError?.(error, info);
  }

  private reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);

    return (
      <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-border/50 bg-card/40 p-6">
        <div className="max-w-sm text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
            Something broke
          </p>
          <h2 className="mt-3 text-lg font-semibold text-foreground">This section didn't load</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {error.message || "An unexpected error occurred."}
          </p>
          <button
            onClick={this.reset}
            className="mt-5 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.02]"
            style={{ background: "var(--gradient-brand)" }}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }
}
