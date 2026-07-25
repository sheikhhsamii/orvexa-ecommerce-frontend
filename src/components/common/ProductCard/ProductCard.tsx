"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Star } from "lucide-react";

import type { ProductCardProps } from "./types/type";
import { ROUTES } from "@/src/constants/routes";

export function ProductCard({
  product,
  addedProductIds = [],
  onAddToCart,
  onRemoveFromWishlist,
}: ProductCardProps) {
  const isAdded = addedProductIds.includes(product.id);

  const handleAddToCart = (): void => {
    onAddToCart?.(product.id);
  };

  const handleRemoveFromWishlist = (): void => {
    onRemoveFromWishlist?.(product.id);
  };

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative aspect-square overflow-hidden bg-secondary/55">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1280px) 16vw, (min-width: 768px) 33vw, 50vw"
          className={`object-cover transition duration-500 group-hover:scale-105 ${product.imagePosition ?? ""}`}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-foreground/20 to-transparent opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100" />
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex translate-y-3 items-center justify-center gap-1.5 px-4 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <Link href={ROUTES.PRODUCT_DETAIL(product.id)} className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border bg-background text-foreground shadow-sm transition hover:border-primary hover:text-primary" aria-label={`View ${product.name}`}>
            <Eye className="size-4" />
          </Link>
          <button type="button" onClick={handleAddToCart} className="inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-primary px-3 text-xs font-semibold whitespace-nowrap text-primary-foreground shadow-sm transition hover:bg-primary-hover" aria-label={`Add ${product.name} to cart`}>
            {isAdded ? "Added" : "Add to cart"}
          </button>
          {onRemoveFromWishlist ? (
            <button type="button" onClick={handleRemoveFromWishlist} className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border bg-background text-primary shadow-sm transition hover:border-destructive hover:bg-destructive hover:text-white" aria-label={`Remove ${product.name} from wishlist`}>
              <Heart className="size-4 fill-current" />
            </button>
          ) : (
            <Link href={ROUTES.WISHLIST} className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border bg-background text-foreground shadow-sm transition hover:border-primary hover:text-primary" aria-label={`Save ${product.name} to wishlist`}>
              <Heart className="size-4" />
            </Link>
          )}
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <Link href={ROUTES.PRODUCT_DETAIL(product.id)} className="line-clamp-1 text-sm font-semibold transition hover:text-primary">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-2 text-xs">
          <span className="flex text-primary" aria-label={`${product.rating} out of 5 stars`}>
            <Star className="size-3.5 fill-current" />
            <Star className="size-3.5 fill-current" />
            <Star className="size-3.5 fill-current" />
            <Star className="size-3.5 fill-current" />
            <Star className="size-3.5 fill-current" />
          </span>
          <span className="text-muted-foreground">{product.rating} ({product.reviewCount})</span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="font-heading text-xl font-extrabold tracking-tight">{product.price}</p>
          {product.availability ? <p className={`text-xs font-medium ${product.availability === "In stock" ? "text-emerald-600" : "text-amber-600"}`}><span className="mr-1.5 inline-block size-1.5 rounded-full bg-current" />{product.availability}</p> : null}
        </div>
      </div>
    </article>
  );
}
