import Image from "next/image";
import Link from "next/link";
import { Edit2, MoreVertical, Plus, Search, Trash2 } from "lucide-react";

import { allProducts } from "@/src/data/products";

export default function AdminProductsPage() {
  return (
    <div className="p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Products</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your store&apos;s catalog, pricing, and inventory.</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary-hover">
          <Plus className="size-4" />
          Add Product
        </Link>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-card shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-200 p-4 sm:px-6">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search products..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-secondary/50 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-3">
            <select className="h-10 rounded-xl border border-slate-200 bg-transparent px-3 text-sm focus:border-primary focus:outline-none">
              <option>All Categories</option>
              <option>Audio</option>
              <option>Electronics</option>
              <option>Computing</option>
            </select>
            <select className="h-10 rounded-xl border border-slate-200 bg-transparent px-3 text-sm focus:border-primary focus:outline-none">
              <option>All Status</option>
              <option>In stock</option>
              <option>Low stock</option>
              <option>Out of stock</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/50 text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-semibold">Product</th>
                <th className="px-6 py-3 font-semibold">Category</th>
                <th className="px-6 py-3 font-semibold">Price</th>
                <th className="px-6 py-3 font-semibold">Inventory</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {allProducts.map((product) => (
                <tr key={product.id} className="transition-colors hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-secondary">
                        <Image
                          src={product.imageSrc}
                          alt={product.imageAlt}
                          fill
                          sizes="48px"
                          className={`object-cover ${product.imagePosition ?? ""}`}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{product.name}</p>
                        <p className="text-xs text-muted-foreground">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{product.category}</td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium">{product.price}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">45 in stock</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      product.availability === "In stock" ? "bg-emerald-100 text-emerald-800" :
                      "bg-amber-100 text-amber-800"
                    }`}>
                      {product.availability}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/products/${product.id}`} className="grid size-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-primary" aria-label="Edit product">
                        <Edit2 className="size-4" />
                      </Link>
                      <button className="grid size-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-destructive" aria-label="Delete product">
                        <Trash2 className="size-4" />
                      </button>
                      <button className="grid size-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary" aria-label="More actions">
                        <MoreVertical className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Stub */}
        <div className="flex items-center justify-between border-t border-slate-200 p-4 sm:px-6">
          <p className="text-sm text-muted-foreground">Showing 1 to {allProducts.length} of {allProducts.length} results</p>
          <div className="flex gap-2">
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:bg-secondary disabled:opacity-50" disabled>Previous</button>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:bg-secondary disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
