"use client";

import { useParams } from "next/navigation";
import { useState, useMemo } from "react";
import { getProductsByCategory, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";
import Link from "next/link";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Selling", value: "best-selling" },
];

export default function CollectionPage() {
  const params = useParams();
  const category = params.category as string;
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const categoryInfo = categories.find((c) => c.slug === category);
  const allProducts = getProductsByCategory(category);

  const sortedProducts = useMemo(() => {
    const sorted = [...allProducts];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        sorted.reverse();
        break;
      case "best-selling":
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }
    return sorted;
  }, [allProducts, sortBy]);

  const title =
    categoryInfo?.name ||
    (category === "new-arrivals"
      ? "New Arrivals"
      : category === "sale"
      ? "Sale"
      : category.charAt(0).toUpperCase() + category.slice(1));

  const description =
    categoryInfo?.description ||
    (category === "new-arrivals"
      ? "Discover our latest arrivals — fresh styles dropping weekly."
      : category === "sale"
      ? "Shop our biggest deals — limited-time offers on premium modest fashion."
      : "");

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${
              categoryInfo?.image ||
              "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=1600&q=80"
            })`,
          }}
        />
        <div className="absolute inset-0 bg-stone-900/60" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-stone-300 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">{title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-3">
            {title}
          </h1>
          {description && (
            <p className="text-stone-300 max-w-lg text-sm md:text-base">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Toolbar */}
      <div className="sticky top-16 md:top-20 z-30 bg-white border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
            </button>
            <span className="text-sm text-stone-400">
              {sortedProducts.length} products
            </span>
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-transparent pr-8 py-1 text-sm text-stone-600 border-none focus:outline-none cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-stone-50 border-b border-stone-100 animate-in slide-in-from-top-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-stone-700">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-2">
                  Category
                </p>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/collections/${cat.slug}`}
                      className={`block text-sm ${
                        cat.slug === category
                          ? "text-stone-900 font-medium"
                          : "text-stone-500 hover:text-stone-700"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-2">
                  Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {["S", "M", "L", "XL", "XXL"].map((size) => (
                    <button
                      key={size}
                      className="px-3 py-1.5 text-xs border border-stone-200 rounded-lg text-stone-600 hover:border-stone-400 hover:text-stone-800 transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-2">
                  Price Range
                </p>
                <div className="space-y-2">
                  {[
                    "Under $25",
                    "$25 - $50",
                    "$50 - $100",
                    "Over $100",
                  ].map((range) => (
                    <button
                      key={range}
                      className="block text-sm text-stone-500 hover:text-stone-700"
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-stone-500 uppercase tracking-wider mb-2">
                  Color
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Black", color: "#1c1917" },
                    { name: "Navy", color: "#1e3a5f" },
                    { name: "Burgundy", color: "#800020" },
                    { name: "Sage", color: "#9caf88" },
                    { name: "Dusty Rose", color: "#d4a0a0" },
                    { name: "Cream", color: "#f5f0e8" },
                  ].map((c) => (
                    <button
                      key={c.name}
                      className="w-7 h-7 rounded-full border-2 border-stone-200 hover:border-stone-400 transition-colors"
                      style={{ backgroundColor: c.color }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-stone-400 text-lg mb-4">
              No products found in this category.
            </p>
            <Link
              href="/collections/abayas"
              className="inline-flex items-center px-6 py-2.5 bg-stone-900 text-white text-sm rounded-full hover:bg-stone-800 transition-colors"
            >
              Browse Abayas
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
