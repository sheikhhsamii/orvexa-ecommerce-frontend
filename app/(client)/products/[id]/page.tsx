import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Heart, ShieldCheck, Star, Truck } from "lucide-react";

import { getProductById } from "@/src/data/products";
import { ROUTES } from "@/src/constants/routes";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] pb-16">
      {/* Breadcrumbs / Back button */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href={ROUTES.PRODUCTS}
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to products
        </Link>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column: Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-secondary/70 border border-slate-200">
              <Image
                src={product.imageSrc}
                alt={product.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-cover ${product.imagePosition ?? ""}`}
              />
            </div>
            {/* Thumbnail placeholders (if we had multiple images) */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`relative aspect-square cursor-pointer overflow-hidden rounded-xl border-2 ${
                    i === 1 ? "border-primary" : "border-transparent bg-secondary"
                  }`}
                >
                  <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 12vw, 25vw"
                    className={`object-cover opacity-80 transition hover:opacity-100 ${product.imagePosition ?? ""}`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Product Details */}
          <div className="flex flex-col pt-4 lg:pt-8">
            <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
              {product.category}
            </p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <p className="font-heading text-3xl font-extrabold text-foreground">
                {product.price}
              </p>
              <div className="flex items-center gap-1.5 border-l border-slate-300 pl-4">
                <span className="flex text-primary" aria-label={`${product.rating} out of 5 stars`}>
                  <Star className="size-4 fill-current" />
                </span>
                <span className="text-sm font-semibold">
                  {product.rating} <span className="text-muted-foreground font-normal">({product.reviewCount} reviews)</span>
                </span>
              </div>
            </div>

            <p className="mt-6 text-base leading-7 text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                <div className="grid size-6 place-items-center rounded-full bg-emerald-100">
                  <Check className="size-3.5" />
                </div>
                {product.availability} - Ships immediately
              </div>
              
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-slate-200 bg-card text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-2"
                  aria-label="Add to wishlist"
                >
                  <Heart className="size-5" />
                </button>
              </div>
            </div>

            {/* Benefits summary */}
            <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200 bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Truck className="size-5 text-primary" />
                <p className="text-sm font-semibold text-muted-foreground">Free shipping</p>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-5 text-primary" />
                <p className="text-sm font-semibold text-muted-foreground">2 Year Warranty</p>
              </div>
            </div>

            {/* Features List */}
            <div className="mt-12">
              <h3 className="font-heading text-xl font-bold">Key Features</h3>
              <ul className="mt-4 space-y-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="size-5 shrink-0 text-primary" />
                    <span className="text-sm leading-6 text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Specs */}
            <div className="mt-12">
              <h3 className="font-heading text-xl font-bold">Tech Specs</h3>
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-card">
                <dl className="divide-y divide-slate-100">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex grid-cols-3 gap-4 px-6 py-4 sm:grid">
                      <dt className="text-sm font-semibold text-foreground">{key}</dt>
                      <dd className="col-span-2 text-sm text-muted-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
