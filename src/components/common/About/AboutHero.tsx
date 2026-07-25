import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ROUTES } from "@/src/constants/routes";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#f4f6fb]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_12%,rgba(37,99,235,0.12),transparent_24%),radial-gradient(circle_at_90%_85%,rgba(249,115,22,0.15),transparent_22%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
        <div className="relative z-10 max-w-xl">
          <p className="inline-flex rounded-full border border-primary/15 bg-background/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-primary uppercase shadow-sm">About Orvexa</p>
          <h1 className="mt-6 font-heading text-5xl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Technology for the way you live.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
            Curated tech. Trusted performance. Everything you need to work, play, create, and connect.
          </p>
          <Link
            href={ROUTES.PRODUCTS}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Shop the collection <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="relative min-h-[23rem] overflow-hidden rounded-[2rem] border border-white/60 bg-background shadow-2xl shadow-slate-900/15 sm:min-h-[31rem] lg:rotate-1">
          <Image
            src="/images/about/hero-tech.png"
            alt="Laptop, headphones, smartwatch, and camera from the Orvexa tech collection"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-tr from-slate-950/25 via-transparent to-primary/20" />
          <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-slate-950/75 px-4 py-3 text-white shadow-xl backdrop-blur sm:bottom-7 sm:left-7">
            <p className="text-[10px] font-bold tracking-[0.18em] text-white/65 uppercase">Made to matter</p>
            <p className="mt-1 font-heading text-lg font-bold">Technology, thoughtfully chosen.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
