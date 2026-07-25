"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Star, Trash2 } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/src/components/common/ProductCard/ProductCard";
import { RECENTLY_VIEWED_PRODUCTS, WISHLIST_PRODUCTS } from "./data";
import type { WishlistProduct } from "./types/type";
import { ROUTES } from "@/src/constants/routes";
import { isValidArray } from "@/src/utils/globalHelpers";

export function WishlistContent() {
  const [wishlistProducts, setWishlistProducts] = useState<WishlistProduct[]>(WISHLIST_PRODUCTS);
  const [addedProductIds, setAddedProductIds] = useState<string[]>([]);

  const handleRemove = (productId: string): void => {
    setWishlistProducts((currentProducts: WishlistProduct[]) => currentProducts.filter((product) => product.id !== productId));
  };

  const handleAddToCart = (productId: string): void => {
    setAddedProductIds((currentIds: string[]) => currentIds.includes(productId) ? currentIds : [...currentIds, productId]);
  };

  return (
    <main className="min-h-[70vh] bg-[#f7f8fc]">
      <div className="relative overflow-hidden border-b border-slate-200 bg-secondary/45">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-primary uppercase shadow-sm"><Heart className="size-3.5 fill-current" /> Saved for later</p>
            <h1 className="mt-5 font-heading text-5xl font-extrabold tracking-[-0.055em] sm:text-6xl">My wishlist</h1>
            <p className="mt-3 text-sm text-muted-foreground">{wishlistProducts.length} {wishlistProducts.length === 1 ? "item" : "items"} saved for whenever you are ready.</p>
          </div>
          {isValidArray(wishlistProducts) ? <Link href={ROUTES.PRODUCTS} className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-background px-5 py-3 text-sm font-bold text-primary transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4">Continue shopping <ArrowRight className="size-4" /></Link> : null}
        </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {isValidArray(wishlistProducts) ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} addedProductIds={addedProductIds} onAddToCart={handleAddToCart} onRemoveFromWishlist={handleRemove} />
            ))}
          </div>
        ) : (
          <EmptyWishlist />
        )}

        <RecentlyViewed />
      </div>
    </main>
  );
}

function RecentlyViewed() {
  return (
    <section className="mt-20 border-t border-slate-200 pt-12">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">Pick up where you left off</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em]">Recently viewed</h2>
        </div>
        <Link href={ROUTES.PRODUCTS} className="hidden border-b border-primary/30 pb-1 text-sm font-bold text-primary transition hover:border-primary sm:block">View all</Link>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {isValidArray(RECENTLY_VIEWED_PRODUCTS) && RECENTLY_VIEWED_PRODUCTS.map((product) => (
          <Link key={product.id} href={ROUTES.PRODUCTS} className="group overflow-hidden rounded-3xl border border-slate-200 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-slate-900/10 focus-visible:outline-2 focus-visible:outline-offset-4">
            <div className="relative h-36 bg-background"><Image src={product.imageSrc} alt={product.imageAlt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className={`object-cover ${product.imagePosition}`} /></div>
            <div className="p-4"><h3 className="truncate text-sm font-bold transition group-hover:text-primary">{product.name}</h3><p className="mt-2 font-heading text-lg font-extrabold">{product.price}</p><span className="mt-2 flex text-primary"><Star className="size-3.5 fill-current" /><Star className="size-3.5 fill-current" /><Star className="size-3.5 fill-current" /><Star className="size-3.5 fill-current" /><Star className="size-3.5 fill-current" /></span></div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function EmptyWishlist() {
  return (
    <section className="mt-8 flex min-h-80 flex-col items-center justify-center rounded-[2rem] border border-dashed border-primary/30 bg-background px-6 text-center shadow-sm">
      <span className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary"><Trash2 className="size-7" /></span>
      <h2 className="mt-5 font-heading text-2xl font-extrabold tracking-[-0.03em]">Your wishlist is empty</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Save the tech you love and come back to it when you are ready.</p>
      <Link href={ROUTES.PRODUCTS} className="mt-6 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4">Explore products</Link>
    </section>
  );
}
