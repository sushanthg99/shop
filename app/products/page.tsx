"use client";

import { useMemo, useState, useCallback } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { filterByQuery } from "@/utils/format";

const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
] as const;

type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sort, setSort] = useState<SortOption>("default");

  const handleQueryChange = useCallback((v: string) => setQuery(v), []);

  const filtered = useMemo(() => {
    let result = filterByQuery(products, query);
    if (activeCategory !== "All") result = result.filter((p) => p.category === activeCategory);
    switch (sort) {
      case "price-asc":  return [...result].sort((a, b) => a.price - b.price);
      case "price-desc": return [...result].sort((a, b) => b.price - a.price);
      case "rating":     return [...result].sort((a, b) => b.rating - a.rating);
      default:           return result;
    }
  }, [query, activeCategory, sort]);

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* ── Page header ── */}
      <div className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-extrabold text-zinc-900 mb-1">All Products</h1>
          <p className="text-zinc-500 text-sm">
            Showing{" "}
            <span className="font-semibold text-zinc-700">
              {filtered.length}
            </span>{" "}
            product{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "All" && (
              <> in <span className="font-semibold text-violet-600">{activeCategory}</span></>
            )}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Toolbar ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <SearchBar
            value={query}
            onChange={handleQueryChange}
            resultCount={filtered.length}
          />
          <div className="flex items-center gap-2 sm:ml-auto">
            <label htmlFor="sort-select" className="text-sm text-zinc-500 shrink-0">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-10 text-sm border border-zinc-300 rounded-xl px-3 bg-white text-zinc-700 focus:outline-none focus:ring-2 focus:ring-violet-500 transition hover:border-zinc-400 cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ── Category pills ── */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="group"
          aria-label="Filter by category"
        >
          {["All", ...categories].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`text-sm font-medium px-4 py-2 rounded-full border transition-all ${
                  active
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm shadow-violet-200"
                    : "bg-white text-zinc-600 border-zinc-300 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50"
                }`}
              >
                {cat}
                {active && cat !== "All" && (
                  <span className="ml-1.5 text-violet-200 text-xs">
                    ({products.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center text-4xl mb-5" aria-hidden="true">
              🔍
            </div>
            <h2 className="text-xl font-semibold text-zinc-800 mb-2">No products found</h2>
            <p className="text-zinc-500 text-sm max-w-xs">
              Try a different search term or clear your filters.
            </p>
            <button
              onClick={() => { setQuery(""); setActiveCategory("All"); }}
              className="mt-6 text-sm font-semibold text-violet-600 hover:text-violet-700 underline underline-offset-2"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
