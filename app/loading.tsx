export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[100px]" />
        <div className="absolute right-1/4 bottom-1/4 size-72 rounded-full bg-accent/10 blur-[80px]" />
      </div>

      <div className="relative flex flex-col items-center gap-8">
        {/* Animated logo mark */}
        <div className="relative">
          {/* Outer spinning ring */}
          <div className="absolute -inset-4 animate-spin rounded-full border-2 border-transparent border-t-primary/40 [animation-duration:2.5s]" />
          {/* Inner spinning ring (counter) */}
          <div className="absolute -inset-2 animate-spin rounded-full border-2 border-transparent border-b-primary/25 [animation-direction:reverse] [animation-duration:1.8s]" />

          {/* Logo mark */}
          <div className="relative grid size-16 place-items-center rounded-full bg-primary/10 shadow-lg shadow-primary/5">
            <svg
              viewBox="0 0 40 40"
              className="size-8 animate-pulse text-primary [animation-duration:2s]"
              role="img"
              aria-label="Loading"
            >
              <path
                d="M20 4.5a15.5 15.5 0 1 0 0 31 15.5 15.5 0 0 0 0-31Zm0 7a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z"
                fill="currentColor"
              />
              <path d="M29.5 4.5h6v6h-6z" fill="var(--primary)" />
              <path
                d="m25.1 19.1 4.6 4.6-4.6 4.6-4.6-4.6z"
                fill="var(--primary)"
              />
            </svg>
          </div>
        </div>

        {/* Loading text */}
        <div className="flex flex-col items-center gap-3">
          <p className="font-heading text-lg font-extrabold tracking-tight text-foreground">
            Loading
          </p>

          {/* Animated dots bar */}
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:0ms] [animation-duration:1.2s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:150ms] [animation-duration:1.2s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-primary/40 [animation-delay:300ms] [animation-duration:1.2s]" />
          </div>
        </div>

        {/* Skeleton shimmer hint */}
        <div className="mt-2 flex flex-col items-center gap-2">
          <div className="h-2 w-48 animate-pulse rounded-full bg-muted [animation-duration:1.8s]" />
          <div className="h-2 w-32 animate-pulse rounded-full bg-muted [animation-delay:200ms] [animation-duration:1.8s]" />
        </div>
      </div>
    </div>
  );
}