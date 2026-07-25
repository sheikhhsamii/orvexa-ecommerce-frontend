import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ROUTES } from "@/src/constants/routes";

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
      <div>
        <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-primary uppercase">Curated for you</p>
        <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
        ) : null}
      </div>
      <Link
        href={ROUTES.PRODUCTS}
        className="group inline-flex shrink-0 items-center gap-2 border-b border-primary/30 pb-1 text-sm font-bold text-primary transition hover:border-primary hover:text-primary-hover focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        View all <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
