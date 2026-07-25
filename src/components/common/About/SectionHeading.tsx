import Link from "next/link";

import { ROUTES } from "@/src/constants/routes";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">{eyebrow}</p> : null}
        <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">{title}</h2>
        {description ? <p className="mt-3 text-base leading-7 text-muted-foreground">{description}</p> : null}
      </div>
      {actionLabel ? (
        <Link href={ROUTES.PRODUCTS} className="shrink-0 border-b border-primary/30 pb-1 text-sm font-bold text-primary transition hover:border-primary hover:text-primary-hover focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
