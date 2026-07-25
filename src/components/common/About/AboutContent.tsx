import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Box,
  Gamepad2,
  Headphones,
  House,
  Laptop,
  PackageCheck,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import {
  ABOUT_CATEGORIES,
  ABOUT_STATS,
  ABOUT_STEPS,
  ABOUT_VALUES,
} from "./data";
import { SectionHeading } from "./SectionHeading";
import type { AboutCategory, AboutStep, AboutValue } from "./types/type";
import { ROUTES } from "@/src/constants/routes";
import { isValidArray } from "@/src/utils/globalHelpers";

export function AboutContent() {
  return (
    <>
      <section className="relative z-10 mx-auto -mt-7 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid divide-y border border-slate-200/70 bg-background/95 shadow-xl shadow-slate-900/10 backdrop-blur md:grid-cols-3 md:divide-x md:divide-y-0">
          {isValidArray(ABOUT_STATS) &&
            ABOUT_STATS.map((stat, index) => (
              <div key={stat.value} className="p-6 text-center sm:p-8">
                {index === 0 ? <Box className="mx-auto mb-3 size-6 text-primary" /> : null}
                {index === 1 ? <Truck className="mx-auto mb-3 size-6 text-primary" /> : null}
                {index === 2 ? <Award className="mx-auto mb-3 size-6 text-primary" /> : null}
                <p className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-primary">{stat.value}</p>
                <p className="mx-auto mt-2 max-w-48 text-sm leading-5 text-muted-foreground">{stat.label}</p>
              </div>
            ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
        <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-footer shadow-2xl shadow-slate-900/15">
          <Image
            src="/images/about/workstation-tech.png"
            alt="Premium desktop technology workstation"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-tr from-slate-950/45 via-transparent to-primary/15" />
        </div>
        <div>
          <SectionHeading eyebrow="WHY ORVEXA" title="Tech that earns a place in your life." />
          <div className="mt-7 space-y-5 text-sm leading-6 text-muted-foreground">
            <Promise text="We source high-quality devices that deliver reliable performance." />
            <Promise text="We compare real specs and useful features, not just hype." />
            <Promise text="We make it easier to find tech that fits your work, home, and downtime." />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-secondary/45">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-5 md:grid-cols-3">
            {isValidArray(ABOUT_VALUES) && ABOUT_VALUES.map((value) => <ValueCard key={value.title} value={value} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-16 text-footer-foreground shadow-2xl shadow-slate-900/15 sm:px-10 lg:px-14 lg:py-20">
          <Image
            src="/images/about/smart-tech-banner.png"
            alt="Smart home and desktop technology collection"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover object-right opacity-65"
          />
          <div className="absolute inset-0 bg-slate-950/50" />
          <div className="relative z-10 max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">Built for everyday tech</p>
            <h2 className="mt-3 font-heading text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">Smart tech. Seamless living.</h2>
            <p className="mt-4 text-base leading-7 text-footer-muted">
              From focused workstations to connected homes, we help you find the technology that makes every day work better.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading eyebrow="HOW WE CHOOSE" title="A better standard for every product." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {isValidArray(ABOUT_STEPS) && ABOUT_STEPS.map((step, index) => <StepCard key={step.title} step={step} number={index + 1} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading title="Explore the tech you love." actionLabel="View all products" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isValidArray(ABOUT_CATEGORIES) && ABOUT_CATEGORIES.map((category) => <CategoryCard key={category.title} category={category} />)}
        </div>
      </section>

      <section className="border-t bg-secondary/45">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          <Metric value="4.8/5" label="From verified customer reviews" />
          <Metric value="98%" label="Product quality satisfaction" />
          <Metric value="97%" label="Delivery experience satisfaction" />
          <Metric value="96%" label="Customer support satisfaction" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-xl shadow-primary/20 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary-foreground/80 uppercase">New arrivals, top picks, and more</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em]">Explore the latest tech.</h2>
          </div>
          <Link href={ROUTES.PRODUCTS} className="inline-flex shrink-0 items-center justify-center rounded-full bg-background px-6 py-3.5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4">
            Shop all products
          </Link>
        </div>
      </section>
    </>
  );
}

function Promise({ text }: { text: string }) {
  return (
    <p className="flex gap-3">
      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
      <span>{text}</span>
    </p>
  );
}

function ValueCard({ value }: { value: AboutValue }) {
  const Icon = value.icon === "badge" ? Award : value.icon === "package" ? PackageCheck : Headphones;

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative h-36 bg-secondary">
        <Image src={value.imageSrc} alt={value.imageAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="p-7">
        <Icon className="size-7 text-primary" />
        <h3 className="mt-5 font-heading text-xl font-extrabold tracking-[-0.025em]">{value.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{value.description}</p>
      </div>
    </article>
  );
}

function StepCard({ step, number }: { step: AboutStep; number: number }) {
  const Icon = step.icon === "scan" ? ScanSearch : step.icon === "shield" ? ShieldCheck : step.icon === "sparkles" ? Sparkles : Truck;

  return (
    <article className="relative overflow-hidden rounded-3xl border border-slate-200 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative h-32 bg-secondary">
        <Image src={step.imageSrc} alt={step.imageAlt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        <span className="absolute left-4 top-4 flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{number}</span>
      </div>
      <div className="p-6">
      <Icon className="size-7 text-primary" />
      <h3 className="mt-4 font-heading text-xl font-extrabold tracking-[-0.025em]">{step.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
      </div>
    </article>
  );
}

function CategoryCard({ category }: { category: AboutCategory }) {
  const Icon = category.icon === "laptop" ? Laptop : category.icon === "audio" ? Headphones : category.icon === "smart-home" ? House : Gamepad2;

  return (
    <Link href={ROUTES.PRODUCTS} className="group relative min-h-72 overflow-hidden rounded-3xl bg-footer p-6 text-footer-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4">
      <Image src={category.imageSrc} alt={category.imageAlt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-footer via-footer/45 to-transparent" />
      <span className="relative flex h-full flex-col justify-end">
        <Icon className="size-7" />
        <span className="mt-6 font-heading text-2xl font-extrabold tracking-[-0.03em]">{category.title}</span>
        <span className="mt-2 text-sm text-footer-muted">{category.description}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Shop now <Box className="size-4" /></span>
      </span>
    </Link>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-primary">{value}</p>
      <p className="mx-auto mt-2 max-w-44 text-sm leading-5 text-muted-foreground">{label}</p>
    </div>
  );
}
