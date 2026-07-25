import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import {
  categories,
  reviews,
  rooms,
  trendingProducts,
  valuePoints,
} from "@/src/components/home/data/home-data";
import { isValidArray } from "@/src/utils/globalHelpers";
import { ROUTES } from "@/src/constants/routes";
import { ProductCard } from "@/src/components/common/ProductCard/ProductCard";
import { SectionHeading } from "./SectionHeading";

export function HomeHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#f4f6fb]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_10%,rgba(37,99,235,0.12),transparent_25%),radial-gradient(circle_at_83%_78%,rgba(249,115,22,0.15),transparent_23%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-3.5 py-1.5 text-xs font-bold text-primary shadow-sm backdrop-blur">
              <Sparkles className="size-3.5" /> Smarter everyday shopping
            </p>
            <h1 className="max-w-xl font-heading text-5xl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Tech that moves with <span className="text-primary">you.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
              Discover thoughtful technology, home essentials, and everyday
              upgrades selected for how you live.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={ROUTES.PRODUCTS}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Shop now <ArrowRight className="size-4" />
              </Link>
              <Link
                href={ROUTES.ABOUT}
                className="rounded-full border border-foreground/10 bg-background/80 px-6 py-3.5 text-sm font-bold transition hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explore Orvexa
              </Link>
            </div>
          </div>
          <div className="relative min-h-[23rem] overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl shadow-slate-900/15 sm:min-h-[31rem] lg:rotate-1">
            <Image
              src="/images/home/hero-tech.png"
              alt="Laptop, headphones, smartwatch, and earbuds"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-tr from-slate-950/20 via-transparent to-primary/20" />
            <div className="absolute bottom-5 left-5 rounded-2xl border border-white/20 bg-slate-950/75 px-4 py-3 text-white shadow-xl backdrop-blur sm:bottom-7 sm:left-7">
              <p className="text-[10px] font-bold tracking-[0.18em] text-white/65 uppercase">Designed to belong</p>
              <p className="mt-1 font-heading text-lg font-bold">Everyday upgrades</p>
            </div>
          </div>
        </div>
      </section>
      <BenefitsBar />
    </>
  );
}

export function BenefitsBar() {
  const benefits = [
    { icon: Truck, title: "Free shipping", detail: "On orders over $49" },
    { icon: ShieldCheck, title: "Secure checkout", detail: "Safe & encrypted" },
    { icon: RotateCcw, title: "Easy returns", detail: "30-day returns" },
    { icon: Headphones, title: "24/7 support", detail: "We are here to help" },
  ];
  return (
    <section className="relative z-10 mx-auto -mt-7 grid max-w-6xl grid-cols-2 border border-slate-200/70 bg-background/95 p-2 shadow-xl shadow-slate-900/10 backdrop-blur sm:grid-cols-4">
      {isValidArray(benefits) &&
        benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <div key={benefit.title} className="flex items-center gap-3 p-3 sm:px-5 sm:py-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Icon className="size-4" /></span>
              <div>
                <p className="text-xs font-bold sm:text-sm">{benefit.title}</p>
                <p className="text-[11px] text-muted-foreground">
                  {benefit.detail}
                </p>
              </div>
            </div>
          );
        })}
    </section>
  );
}

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">Start exploring</p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">Everything, considered.</h2>
        </div>
        <Link href={ROUTES.PRODUCTS} className="hidden text-sm font-bold text-primary hover:text-primary-hover sm:block">Browse all categories</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {isValidArray(categories) &&
          categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.label}
                href={ROUTES.PRODUCTS}
                className="group flex min-h-36 flex-col items-center justify-center border border-slate-200 bg-card p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span className="grid size-12 place-items-center rounded-full bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="mt-3 text-sm font-bold">
                  {category.label}
                </span>
              </Link>
            );
          })}
      </div>
    </section>
  );
}

export function ProductShelf({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading title={title} description={description} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {isValidArray(trendingProducts) &&
          trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </section>
  );
}

export function CampaignBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-primary-foreground shadow-2xl shadow-slate-900/15 sm:p-12 lg:p-16">
        <Image
          src="/images/home/campaign-setup.png"
          alt="Laptop, headphones, and speaker setup"
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/65" />
        <div className="absolute -left-20 -top-32 size-80 rounded-full bg-primary/40 blur-3xl" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-primary-foreground/70 uppercase">
              CURATED FOR YOUR SETUP
            </p>
            <h2 className="mt-3 max-w-lg font-heading text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl">
              Upgrade your everyday.
            </h2>
            <p className="mt-3 max-w-md text-primary-foreground/80">
              Power, comfort, and style for the spaces where life happens.
            </p>
            <Link
              href={ROUTES.PRODUCTS}
              className="mt-7 inline-flex rounded-full bg-background px-6 py-3.5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Shop the collection
            </Link>
          </div>
          <div className="hidden md:block md:w-80" />
        </div>
      </div>
    </section>
  );
}

export function RoomCollection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        title="Shop by room"
        description="Bring the right technology into every corner of your home."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isValidArray(rooms) &&
          rooms.map((room) => {
            const Icon = room.icon;
            return (
              <Link
                key={room.label}
                href={ROUTES.PRODUCTS}
                className="group relative min-h-64 overflow-hidden rounded-3xl bg-footer p-6 text-white shadow-lg transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <Image
                  src="/images/home/room-collection.png"
                  alt="Modern home technology setup"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover opacity-65 transition duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-footer/55" />
                <Icon className="absolute -right-3 -top-2 size-32 text-white/10 transition group-hover:scale-110" />
                <div className="relative flex h-full flex-col justify-end">
                  <p className="font-heading text-xl font-bold">{room.label}</p>
                  <p className="mt-1 text-sm text-footer-muted">
                    {room.description}
                  </p>
                </div>
              </Link>
            );
          })}
      </div>
    </section>
  );
}

export function ValueAndReviews() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded-3xl bg-slate-200 shadow-sm sm:grid-cols-4">
          {isValidArray(valuePoints) &&
            valuePoints.map((title) => (
              <div key={title} className="flex items-center gap-3 bg-secondary p-5 sm:p-6">
                <BadgeCheck className="size-6 shrink-0 text-primary" />
                <p className="text-sm font-bold">{title}</p>
              </div>
            ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading title="What customers say" />
        <div className="grid gap-4 md:grid-cols-3">
          {isValidArray(reviews) &&
            reviews.map((review) => (
              <blockquote
                key={review.author}
                className="rounded-3xl border border-slate-200 bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7"
              >
                <div className="flex text-primary">
                  <Star className="size-4 fill-primary" />
                  <Star className="size-4 fill-primary" />
                  <Star className="size-4 fill-primary" />
                  <Star className="size-4 fill-primary" />
                  <Star className="size-4 fill-primary" />
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  “{review.quote}”
                </p>
                <footer className="mt-4 text-sm font-bold">
                  {review.author}
                  <span className="ml-2 font-normal text-muted-foreground">
                    {review.role}
                  </span>
                </footer>
              </blockquote>
            ))}
        </div>
      </section>
    </>
  );
}

export function AppAndNewsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid overflow-hidden rounded-[2rem] bg-secondary shadow-sm md:grid-cols-2">
        <div className="p-8 sm:p-12">
          <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Orvexa on the go</p>
          <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-[-0.04em]">
            Take Orvexa with you.
          </h2>
          <p className="mt-3 max-w-md text-muted-foreground">
            Track orders, save favourites, and get first access to exclusive
            drops.
          </p>
          <div className="mt-6 flex gap-3">
            <span className="rounded-lg bg-footer px-4 py-2.5 text-xs font-bold text-white shadow-sm">
              App Store
            </span>
            <span className="rounded-lg bg-footer px-4 py-2.5 text-xs font-bold text-white shadow-sm">
              Google Play
            </span>
          </div>
        </div>
        <div className="relative grid min-h-80 place-items-center overflow-hidden bg-footer p-8 text-white">
          <Image src="/images/home/room-collection.png" alt="Modern home office" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-footer/55" />
          <div className="relative grid aspect-[9/16] w-40 place-items-center rounded-[2rem] border-8 border-slate-700 bg-background text-foreground shadow-2xl">
            <ShoppingBag className="size-14 text-primary" />
          </div>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-primary p-6 text-primary-foreground shadow-lg shadow-primary/15 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <h2 className="font-heading text-xl font-bold">Stay in the loop</h2>
          <p className="mt-1 text-sm text-primary-foreground/80">
            New arrivals, exclusive offers, and smart picks for you.
          </p>
        </div>
        <Link
          href={ROUTES.CONTACT}
          className="inline-flex w-fit rounded-full bg-background px-6 py-3 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Subscribe
        </Link>
      </div>
    </section>
  );
}
