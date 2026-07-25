"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, FormEvent } from "react";
import { ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

import { ROUTES } from "@/src/constants/routes";
import { Input } from "@/src/components/ui/input";

// Mock data (matching the cart)
const checkoutItems = [
  { id: "soundmax-headphones", name: "SoundMax Elite Headphones", price: 199.99, quantity: 1, image: "/images/about/hero-tech.png", position: "object-[88%_18%]" },
  { id: "echo-buds", name: "Echo Buds 2 Wireless Earbuds", price: 89.99, quantity: 1, image: "/images/about/smart-tech-banner.png", position: "object-[43%_75%]" },
];

export default function CheckoutPage() {
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const subtotal = useMemo(() => checkoutItems.reduce((total, item) => total + item.price * item.quantity, 0), []);
  const shippingCost = shippingMethod === "express" ? 14.99 : (subtotal >= 49 ? 0 : 7.99);
  const tax = subtotal * 0.08; // 8% mock tax
  const total = subtotal + shippingCost + tax;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, this would submit the order payload to a backend API
  };

  if (isSubmitted) {
    return (
      <main className="min-h-[70vh] bg-[#f7f8fc] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card p-8 rounded-3xl shadow-xl shadow-slate-900/5 text-center flex flex-col items-center">
          <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
            <CheckCircle2 className="size-8" />
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8 text-sm">
            Thank you for your purchase. We&apos;ve sent a confirmation email with your order details.
          </p>
          <Link
            href={ROUTES.HOME}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Return to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] pb-16">
      {/* Header */}
      <section className="bg-background px-4 py-8 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Checkout</h1>
          <Link
            href={ROUTES.CART}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft className="size-4" /> Return to Cart
          </Link>
        </div>
      </section>

      {/* Main Checkout Area */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] items-start">
          
          {/* Left Column: Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            
            {/* Contact Information */}
            <div className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-bold mb-6">Contact Information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email address" type="email" autoComplete="email" placeholder="you@example.com" />
                <Field label="Phone number" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-bold mb-6">Shipping Address</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First name" autoComplete="given-name" />
                <Field label="Last name" autoComplete="family-name" />
                <div className="sm:col-span-2">
                  <Field label="Street address" autoComplete="street-address" />
                </div>
                <Field label="City" autoComplete="address-level2" />
                <Field label="State / Province" autoComplete="address-level1" />
                <Field label="ZIP / Postal code" autoComplete="postal-code" />
                <Field label="Country" autoComplete="country-name" defaultValue="United States" />
              </div>
            </div>

            {/* Delivery Options */}
            <div className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-bold mb-6">Delivery Method</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={`relative flex cursor-pointer rounded-2xl border p-4 shadow-sm transition-colors ${shippingMethod === "standard" ? "border-primary bg-primary/5" : "border-slate-200 hover:border-primary/50"}`}>
                  <input type="radio" name="shipping" value="standard" checked={shippingMethod === "standard"} onChange={() => setShippingMethod("standard")} className="sr-only" />
                  <div className="flex w-full flex-col">
                    <span className="flex items-center justify-between text-sm font-bold">
                      Standard
                      {shippingMethod === "standard" && <CheckCircle2 className="size-4 text-primary" />}
                    </span>
                    <span className="mt-1 text-sm text-muted-foreground">3-5 business days</span>
                    <span className="mt-3 text-sm font-bold text-foreground">Free</span>
                  </div>
                </label>
                <label className={`relative flex cursor-pointer rounded-2xl border p-4 shadow-sm transition-colors ${shippingMethod === "express" ? "border-primary bg-primary/5" : "border-slate-200 hover:border-primary/50"}`}>
                  <input type="radio" name="shipping" value="express" checked={shippingMethod === "express"} onChange={() => setShippingMethod("express")} className="sr-only" />
                  <div className="flex w-full flex-col">
                    <span className="flex items-center justify-between text-sm font-bold">
                      Express
                      {shippingMethod === "express" && <CheckCircle2 className="size-4 text-primary" />}
                    </span>
                    <span className="mt-1 text-sm text-muted-foreground">1-2 business days</span>
                    <span className="mt-3 text-sm font-bold text-foreground">$14.99</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Payment Information */}
            <div className="rounded-[2rem] border border-slate-200 bg-card p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-bold mb-6">Payment</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Card number" autoComplete="cc-number" placeholder="0000 0000 0000 0000" />
                </div>
                <Field label="Expiration date (MM/YY)" autoComplete="cc-exp" placeholder="MM/YY" />
                <Field label="Security code (CVC)" autoComplete="cc-csc" placeholder="123" type="password" />
                <div className="sm:col-span-2">
                  <Field label="Name on card" autoComplete="cc-name" placeholder="Name as it appears on card" />
                </div>
              </div>
            </div>

            {/* Submit Button (Mobile - sticky bottom, Desktop - inline) */}
            <div className="lg:hidden">
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4">
                Pay ${total.toFixed(2)} <ArrowRight className="size-4" />
              </button>
            </div>
            
          </form>

          {/* Right Column: Order Summary (Sticky) */}
          <aside className="sticky top-6 h-fit rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-900/15 sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.2em] text-white/60 uppercase">Order summary</p>
            
            {/* Items */}
            <div className="mt-6 flex flex-col gap-4 border-b border-white/15 pb-6">
              {checkoutItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-white/10">
                    <Image src={item.image} alt={item.name} fill sizes="64px" className={`object-cover ${item.position}`} />
                    <span className="absolute right-0 top-0 grid size-5 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">{item.name}</p>
                    <p className="mt-1 text-xs text-white/60">${item.price.toFixed(2)}</p>
                  </div>
                  <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="mt-6 space-y-3 border-b border-white/15 pb-6 text-sm">
              <p className="flex justify-between text-white/70">
                <span>Subtotal</span>
                <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
              </p>
              <p className="flex justify-between text-white/70">
                <span>Shipping</span>
                <span className="font-semibold text-white">{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</span>
              </p>
              <p className="flex justify-between text-white/70">
                <span>Estimated Tax (8%)</span>
                <span className="font-semibold text-white">${tax.toFixed(2)}</span>
              </p>
            </div>
            <div className="mt-5 flex justify-between font-heading text-xl font-extrabold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button type="submit" onClick={() => {
              const form = document.querySelector('form');
              if (form) form.requestSubmit();
            }} className="mt-7 hidden w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 lg:inline-flex">
              Place Order <ArrowRight className="size-4" />
            </button>
            <p className="mt-5 flex items-center gap-2 text-xs leading-5 text-white/60">
              <ShieldCheck className="size-4 shrink-0 text-primary" /> Secure checkout, protected payments.
            </p>
          </aside>
          
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  type = "text",
  autoComplete,
  placeholder,
  defaultValue
}: {
  label: string;
  type?: string;
  autoComplete: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <Input
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required
      />
    </label>
  );
}
