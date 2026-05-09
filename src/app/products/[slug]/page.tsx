"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { getProductBySlug, products } from "@/lib/products";
import { useCartStore } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import {
  Heart,
  Share2,
  Truck,
  Shield,
  RefreshCcw,
  Check,
  Minus,
  Plus,
  ChevronRight,
} from "lucide-react";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const addItem = useCartStore((s) => s.addItem);

  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0] || ""
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"description" | "details" | "reviews">(
    "description"
  );

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-stone-800 mb-4">
            Product Not Found
          </h1>
          <Link
            href="/collections/abayas"
            className="text-sm text-stone-600 hover:text-stone-900 underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedColor, selectedSize);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-stone-50 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-stone-400">
            <Link href="/" className="hover:text-stone-600 transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link
              href={`/collections/${product.category}`}
              className="hover:text-stone-600 transition-colors capitalize"
            >
              {product.category}
            </Link>
            <ChevronRight size={14} />
            <span className="text-stone-600 line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-stone-100 rounded-2xl overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                style={{
                  backgroundImage: `url(${product.images[activeImage]})`,
                }}
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1.5 bg-rose-600 text-white text-xs font-semibold rounded-full">
                    {product.badge || `-${discount}%`}
                  </span>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-24 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImage === i
                        ? "border-stone-900"
                        : "border-transparent hover:border-stone-300"
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${img})` }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.isNew && (
              <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full mb-3">
                NEW ARRIVAL
              </span>
            )}

            <h1
              className="text-2xl md:text-3xl font-serif text-stone-800 leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "text-amber-400"
                        : "text-stone-200"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-stone-500">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-stone-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-stone-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-sm font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-stone-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mb-5">
              <p className="text-sm font-medium text-stone-700 mb-3">
                Color:{" "}
                <span className="font-normal text-stone-500">
                  {selectedColor}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                      selectedColor === color
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 text-stone-600 hover:border-stone-400"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-stone-700">
                  Size:{" "}
                  <span className="font-normal text-stone-500">
                    {selectedSize}
                  </span>
                </p>
                <button className="text-xs text-stone-500 underline hover:text-stone-700">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] px-4 py-2.5 text-sm rounded-lg border transition-all ${
                      selectedSize === size
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 text-stone-600 hover:border-stone-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center border border-stone-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-stone-500 hover:text-stone-700"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center text-sm font-medium text-stone-700">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-stone-500 hover:text-stone-700"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-800 transition-colors"
              >
                Add to Cart — ${(product.price * quantity).toFixed(2)}
              </button>
              <button
                className="p-3.5 border border-stone-200 rounded-lg text-stone-500 hover:text-rose-500 hover:border-rose-200 transition-colors"
                aria-label="Add to wishlist"
              >
                <Heart size={18} />
              </button>
              <button
                className="p-3.5 border border-stone-200 rounded-lg text-stone-500 hover:text-stone-700 hover:border-stone-400 transition-colors"
                aria-label="Share product"
              >
                <Share2 size={18} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 py-5 border-t border-b border-stone-100">
              {[
                { icon: Truck, label: "Free shipping $149+" },
                { icon: Shield, label: "Secure checkout" },
                { icon: RefreshCcw, label: "30-day returns" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center text-center gap-1.5"
                >
                  <Icon size={18} className="text-stone-400" />
                  <span className="text-[11px] text-stone-500">{label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-6">
              <div className="flex border-b border-stone-100">
                {(["description", "details", "reviews"] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-3 text-sm font-medium capitalize transition-colors border-b-2 ${
                        activeTab === tab
                          ? "border-stone-900 text-stone-900"
                          : "border-transparent text-stone-400 hover:text-stone-600"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
              <div className="py-5">
                {activeTab === "description" && (
                  <div className="space-y-3">
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {product.description}
                    </p>
                    <ul className="space-y-2">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-stone-600"
                        >
                          <Check
                            size={16}
                            className="text-emerald-500 mt-0.5 shrink-0"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {activeTab === "details" && (
                  <div className="space-y-3 text-sm text-stone-600">
                    <div className="flex justify-between py-2 border-b border-stone-50">
                      <span className="text-stone-400">Category</span>
                      <span className="capitalize">{product.category}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-stone-50">
                      <span className="text-stone-400">Available Sizes</span>
                      <span>{product.sizes.join(", ")}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-stone-50">
                      <span className="text-stone-400">Colors</span>
                      <span>{product.colors.length} options</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-stone-50">
                      <span className="text-stone-400">Care</span>
                      <span>Hand wash recommended</span>
                    </div>
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div className="text-center py-6">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${
                              i < Math.floor(product.rating)
                                ? "text-amber-400"
                                : "text-stone-200"
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm font-medium text-stone-700">
                        {product.rating} out of 5
                      </span>
                    </div>
                    <p className="text-sm text-stone-400">
                      Based on {product.reviewCount} reviews
                    </p>
                    <button className="mt-4 px-6 py-2.5 bg-stone-100 text-stone-700 text-sm rounded-full hover:bg-stone-200 transition-colors">
                      Write a Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-stone-50 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2
              className="text-2xl md:text-3xl font-serif text-stone-800 mb-8 text-center"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
