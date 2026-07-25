"use client";

import { useEffect } from "react";
import { AlertTriangle, ArrowRight, RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-1/4 size-96 rounded-full bg-destructive/5 blur-[100px]" />
        <div className="absolute right-1/3 bottom-1/3 size-72 rounded-full bg-primary/5 blur-[80px]" />
      </div>

      <div className="relative flex max-w-lg flex-col items-center text-center">
        {/* Error icon */}
        <div className="relative">
          <div className="absolute -inset-3 rounded-full bg-destructive/10 blur-xl" />
          <div className="relative grid size-20 place-items-center rounded-full border border-destructive/20 bg-destructive/10 shadow-lg shadow-destructive/5">
            <AlertTriangle className="size-9 text-destructive" />
          </div>
        </div>

        {/* Error badge */}
        <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-destructive/15 bg-destructive/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-destructive uppercase shadow-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive/60 [animation-duration:2s]" />
            <span className="relative inline-flex size-2 rounded-full bg-destructive" />
          </span>
          Something went wrong
        </p>

        {/* Heading & description */}
        <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-[-0.04em] text-foreground sm:text-5xl">
          Oops!
        </h1>
        <p className="mt-4 max-w-sm text-base leading-7 text-muted-foreground">
          We hit an unexpected snag. Don&apos;t worry — your data is safe. Try
          refreshing the page or head back home.
        </p>

        {/* Error digest (for debugging, subtle) */}
        {error.digest ? (
          <p className="mt-3 rounded-lg bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground">
            Error ID: {error.digest}
          </p>
        ) : null}

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <RefreshCw className="size-4" />
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 bg-background px-6 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Home className="size-4" />
            Go home
          </a>
        </div>

        {/* Help link */}
        <a
          href="/contact"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-primary"
        >
          Need help? Contact support
          <ArrowRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}