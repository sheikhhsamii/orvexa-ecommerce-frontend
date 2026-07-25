import Link from "next/link";
import { ArrowRight, Home, Search, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/6 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 size-64 rounded-full bg-accent/8 blur-[80px]" />
      </div>

      <div className="relative flex max-w-xl flex-col items-center text-center">
        {/* Large 404 display */}
        <div className="relative select-none">
          <span className="font-heading text-[10rem] font-black leading-none tracking-[-0.06em] text-primary/8 sm:text-[12rem]">
            404
          </span>
          {/* Logo overlay centered on the 0 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid size-20 place-items-center rounded-full border border-primary/15 bg-background/90 shadow-2xl shadow-primary/10 backdrop-blur-sm sm:size-24">
              <svg
                viewBox="0 0 40 40"
                className="size-10 text-primary sm:size-12"
                role="img"
                aria-label="Orvexa"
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
        </div>

        {/* Badge */}
        <p className="-mt-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-primary uppercase shadow-sm sm:-mt-8">
          <Search className="size-3.5" />
          Page not found
        </p>

        {/* Heading & description */}
        <h1 className="mt-6 font-heading text-3xl font-extrabold tracking-[-0.04em] text-foreground sm:text-4xl">
          We can&apos;t find that page
        </h1>
        <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
          The page you&apos;re looking for may have been moved, deleted, or
          never existed. Let&apos;s get you back on track.
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Home className="size-4" />
            Back to home
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 bg-background px-6 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <ShoppingBag className="size-4" />
            Browse products
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-10 flex flex-col items-center gap-1">
          <p className="text-xs font-bold tracking-[0.15em] text-muted-foreground/60 uppercase">
            Popular destinations
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground transition hover:text-primary"
              >
                {link.label}
                <ArrowRight className="size-3" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}