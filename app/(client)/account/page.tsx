"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Heart,
  MapPin,
  Package,
  Pencil,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/src/components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import { ROUTES } from "@/src/constants/routes";

type Icon = typeof Pencil;

export default function Account() {
  const [saved, setSaved] = useState(false);
  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <main className="min-h-[70vh] bg-[#f7f8fc]">
      <section className="relative overflow-hidden border-b border-slate-200 bg-secondary/45">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-14 lg:pt-14">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-primary uppercase shadow-sm">
            <UserRound className="size-3.5" /> Your Orvexa space
          </p>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h1 className="font-heading text-5xl font-extrabold tracking-[-0.055em] sm:text-6xl">
                My account
              </h1>
              <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
                Manage your details, deliveries, purchases, and preferences in
                one secure place.
              </p>
            </div>
            <Link
              href={ROUTES.PRODUCTS}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-primary/20 bg-background px-5 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Continue shopping <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Tabs defaultValue="profile" className="gap-6 lg:gap-8">
          <div className="flex flex-col gap-5 rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/15 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex min-w-0 items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <UserRound className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-xl font-extrabold">
                  Alex Morgan
                </p>
                <p className="mt-1 truncate text-sm text-white/60">
                  alex.morgan@example.com
                </p>
              </div>
            </div>
            <p className="flex items-center gap-2 text-xs text-white/60">
              <ShieldCheck className="size-4 shrink-0 text-primary" /> Your
              account is protected
            </p>
          </div>
          <TabsList
            className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-2xl bg-card p-1.5 shadow-sm"
            aria-label="Account sections"
          >
            <Tab value="profile" icon={UserRound}>
              Profile
            </Tab>
            <Tab value="orders" icon={Package}>
              Orders
            </Tab>
            <Tab value="addresses" icon={MapPin}>
              Addresses
            </Tab>
            <Tab value="settings" icon={ShieldCheck}>
              Settings
            </Tab>
          </TabsList>
          <TabsContent
            value="profile"
            className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            <SectionIntro
              eyebrow="Profile"
              title="Personal details"
              detail="Keep your contact details current so we can make every delivery easy."
              icon={Pencil}
            />
            <form onSubmit={saveProfile} className="mt-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="First name"
                  value="Alex"
                  autoComplete="given-name"
                />
                <Field
                  label="Last name"
                  value="Morgan"
                  autoComplete="family-name"
                />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field
                  label="Email address"
                  value="alex.morgan@example.com"
                  type="email"
                  autoComplete="email"
                />
                <Field
                  label="Phone number"
                  value="+1 (555) 987-6543"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="min-h-11 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  Save changes
                </button>
                {saved ? (
                  <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <CheckCircle2 className="size-4" /> Your details have been
                    saved.
                  </p>
                ) : null}
              </div>
            </form>
          </TabsContent>
          <TabsContent
            value="orders"
            className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            <SectionIntro
              eyebrow="Purchases"
              title="Recent orders"
              detail="Keep an eye on your deliveries and get help whenever you need it."
              icon={Package}
            />
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200">
              <div className="flex flex-col gap-4 bg-secondary p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold">Order #ORV-46291</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Placed July 12, 2026 · 2 items
                  </p>
                </div>
                <span className="w-fit rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                  On its way
                </span>
              </div>
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-muted-foreground">
                  Your SoundMax Elite Headphones and Echo Buds 2 are expected by
                  July 20.
                </p>
                <Link
                  href={ROUTES.CART}
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-primary"
                >
                  View order <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </TabsContent>
          <TabsContent
            value="addresses"
            className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            <SectionIntro
              eyebrow="Delivery"
              title="Saved addresses"
              detail="Keep home, work, and gifting details ready for a faster checkout."
              icon={MapPin}
              action="Add address"
            />
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-primary/25 bg-primary/5 p-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
                    <MapPin className="size-4" />
                  </span>
                  <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground uppercase">
                    Default
                  </span>
                </div>
                <p className="mt-5 text-sm font-bold">Alex Morgan</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  215 Market Street
                  <br />
                  San Francisco, CA 94105
                  <br />
                  United States
                </p>
                <button
                  type="button"
                  className="mt-5 min-h-11 text-sm font-bold text-primary hover:text-primary-hover focus-visible:outline-2"
                >
                  Edit address
                </button>
              </article>
              <article className="flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-background p-5 text-center">
                <span className="grid size-10 place-items-center rounded-full bg-secondary text-primary">
                  <MapPin className="size-4" />
                </span>
                <p className="mt-4 text-sm font-bold">Add another address</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Home, work, or a favourite person.
                </p>
              </article>
            </div>
          </TabsContent>
          <TabsContent
            value="settings"
            className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            <SectionIntro
              eyebrow="Settings"
              title="Preferences & security"
              detail="Control how Orvexa keeps in touch and protect your account."
              icon={ShieldCheck}
            />
            <div className="mt-7 divide-y divide-slate-200">
              <label className="flex min-h-20 cursor-pointer items-center justify-between gap-5 py-5">
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <Bell className="size-4 text-primary" /> Product updates
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Receive news about drops, offers, and restocks.
                  </span>
                </span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="size-4 shrink-0 accent-primary"
                  aria-label="Receive product updates"
                />
              </label>
              <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <ShieldCheck className="size-4 text-primary" /> Password &
                    security
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Keep your account protected with a strong password.
                  </span>
                </span>
                <button
                  type="button"
                  className="min-h-11 w-fit text-sm font-bold text-primary hover:text-primary-hover focus-visible:outline-2"
                >
                  Change password
                </button>
              </div>
              <Link
                href={ROUTES.WISHLIST}
                className="flex min-h-20 items-center justify-between gap-5 py-5"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <Heart className="size-4 text-primary" /> Saved items
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Review the products you are keeping an eye on.
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-primary" />
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

function Tab({
  value,
  icon: Icon,
  children,
}: {
  value: string;
  icon: Icon;
  children: React.ReactNode;
}) {
  return (
    <TabsTrigger
      value={value}
      className="h-11 shrink-0 rounded-xl px-4 data-active:bg-primary data-active:text-primary-foreground"
    >
      <Icon /> {children}
    </TabsTrigger>
  );
}
function Field({
  label,
  value,
  type = "text",
  autoComplete,
}: {
  label: string;
  value: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <Input
        defaultValue={value}
        type={type}
        autoComplete={autoComplete}
        required
      />
    </label>
  );
}
function SectionIntro({
  eyebrow,
  title,
  detail,
  icon: Icon,
  action,
}: {
  eyebrow: string;
  title: string;
  detail: string;
  icon: Icon;
  action?: string;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-200 pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em]">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
      </div>
      {action ? (
        <button
          type="button"
          className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-primary/20 px-4 py-2.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary/5 focus-visible:outline-2"
        >
          <Icon className="size-4" /> {action}
        </button>
      ) : null}
    </div>
  );
}
