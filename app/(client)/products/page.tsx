"use client";

import { useMemo, useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";

import { allProducts } from "@/src/data/products";
import { ProductCard } from "@/src/components/common/ProductCard/ProductCard";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const categories = useMemo(() => {
    const cats = new Set(allProducts.map((p) => p.category));
    return Array.from(cats);
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.priceValue - a.priceValue);
    }

    return result;
  }, [selectedCategory, sortBy]);

  return (
    <main className="min-h-screen bg-[#f7f8fc]">
      {/* Page Header */}
      <section className="bg-background px-4 py-12 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-heading text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            All Products
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Explore our full collection of premium tech and lifestyle upgrades.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row">
          
          {/* Sidebar / Filters */}
          <aside className="w-full shrink-0 space-y-8 md:w-64">
            <div>
              <h2 className="flex items-center gap-2 font-heading text-lg font-bold">
                <Filter className="size-4" /> Categories
              </h2>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`text-left text-sm transition hover:text-primary ${
                    selectedCategory === null ? "font-bold text-primary" : "text-muted-foreground"
                  }`}
                >
                  All Categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`text-left text-sm transition hover:text-primary ${
                      selectedCategory === category ? "font-bold text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1">
            {/* Top Bar (Sorting) */}
            <div className="mb-6 flex items-center justify-between rounded-2xl bg-card px-4 py-3 shadow-sm border border-slate-200">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-bold text-foreground">{filteredAndSortedProducts.length}</span> results
              </p>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-muted-foreground" />
                <select
                  className="bg-transparent text-sm font-medium outline-none cursor-pointer"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-card py-24 text-center">
                <p className="text-lg font-bold">No products found</p>
                <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters to see more results.</p>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="mt-6 rounded-full bg-primary px-6 py-2 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
