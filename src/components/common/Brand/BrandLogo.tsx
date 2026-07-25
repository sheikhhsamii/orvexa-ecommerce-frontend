import type { BrandLogoProps } from "./types/type";

export function BrandLogo({ variant = "default" }: BrandLogoProps) {
  const textColor = variant === "inverse" ? "text-footer-foreground" : "text-foreground";

  return (
    <span className={`inline-flex items-center gap-2.5 ${textColor}`}>
      <svg
        viewBox="0 0 40 40"
        className="size-8 shrink-0"
        role="img"
        aria-label="Orvexa mark"
      >
        <path
          d="M20 4.5a15.5 15.5 0 1 0 0 31 15.5 15.5 0 0 0 0-31Zm0 7a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z"
          fill="currentColor"
        />
        <path
          d="M29.5 4.5h6v6h-6z"
          fill="var(--primary)"
        />
        <path d="m25.1 19.1 4.6 4.6-4.6 4.6-4.6-4.6z" fill="var(--primary)" />
      </svg>
      <span className="font-heading text-xl font-extrabold tracking-tight">Orvexa</span>
    </span>
  );
}
