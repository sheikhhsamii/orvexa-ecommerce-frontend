"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, UploadCloud } from "lucide-react";
import type { Product } from "@/src/types/product/type";

type ProductFormProps = {
  initialData?: Product;
  isEdit?: boolean;
};

export function ProductForm({ initialData, isEdit }: ProductFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, send data to API
    setTimeout(() => {
      window.location.href = "/admin/products"; // Simple redirect for mock
    }, 1000);
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="grid size-10 place-items-center rounded-full border border-slate-200 bg-card transition hover:bg-secondary">
          <ArrowLeft className="size-4" />
        </Link>
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isEdit ? `Updating product ID: ${initialData?.id}` : "Create a new product for your store."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_350px]">
        {/* Left Column - Main Details */}
        <div className="flex flex-col gap-8">
          <div className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold">Basic Information</h2>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold">
                Product Name
                <input required defaultValue={initialData?.name} className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="e.g. Wireless Earbuds Pro" />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Description
                <textarea required defaultValue={initialData?.description} rows={4} className="rounded-xl border border-slate-200 bg-secondary/50 p-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Write a detailed description..." />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold">Pricing & Inventory</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                Price (USD)
                <input required type="number" step="0.01" defaultValue={initialData?.priceValue} className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="0.00" />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                SKU / ID
                <input required defaultValue={initialData?.id} className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="e.g. PROD-001" disabled={isEdit} />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Availability
                <select required defaultValue={initialData?.availability || "In stock"} className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                  <option value="In stock">In stock</option>
                  <option value="Low stock">Low stock</option>
                  <option value="Out of stock">Out of stock</option>
                </select>
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold">Media</h2>
            <div className="mt-6">
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-secondary/30 p-12 text-center transition hover:bg-secondary/50">
                <span className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                  <UploadCloud className="size-6" />
                </span>
                <p className="mt-4 font-semibold text-foreground">Click to upload or drag and drop</p>
                <p className="mt-1 text-xs text-muted-foreground">SVG, PNG, JPG or GIF (max. 800x400px)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Organization & Status */}
        <div className="flex flex-col gap-8">
          <div className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold">Organization</h2>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold">
                Category
                <select required defaultValue={initialData?.category || "Electronics"} className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                  <option value="Electronics">Electronics</option>
                  <option value="Audio">Audio</option>
                  <option value="Computing">Computing</option>
                  <option value="Smart home">Smart home</option>
                  <option value="Mobiles">Mobiles</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Tags
                <input className="h-10 rounded-xl border border-slate-200 bg-secondary/50 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="e.g. Sale, New, Wireless" />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
            <h2 className="font-heading text-lg font-bold">Publish</h2>
            <p className="mt-2 text-sm text-muted-foreground">Save this product to make it available in the storefront.</p>
            <div className="mt-6">
              <button disabled={isSubmitted} type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary-hover disabled:opacity-70">
                <Save className="size-4" />
                {isSubmitted ? "Saving..." : "Save Product"}
              </button>
              <button type="button" className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-foreground shadow-sm transition hover:bg-secondary">
                Discard Draft
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
