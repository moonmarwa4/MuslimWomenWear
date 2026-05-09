"use client";

import Link from "next/link";
import { Heart, Eye } from "lucide-react";
import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/store";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-stone-100 rounded-xl overflow-hidden mb-3">
        <Link href={`/products/${product.slug}`}>
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${product.images[0]})` }}
          />
          {product.images[1] && (
            <div
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url(${product.images[1]})` }}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="inline-block px-2.5 py-1 bg-rose-600 text-white text-[11px] font-semibold rounded-full">
              {product.badge}
            </span>
          )}
          {product.isNew && (
            <span className="inline-block px-2.5 py-1 bg-emerald-600 text-white text-[11px] font-semibold rounded-full">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm transition-all ${
            liked
              ? "text-rose-500"
              : "text-stone-400 opacity-0 group-hover:opacity-100"
          }`}
          aria-label="Add to wishlist"
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} />
        </button>

        {/* Quick actions */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300 ${
            isHovered
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <div className="flex gap-2">
            <button
              onClick={() =>
                addItem(product, product.colors[0], product.sizes[0])
              }
              className="flex-1 py-2.5 bg-stone-900/95 backdrop-blur text-white text-xs font-medium rounded-lg hover:bg-stone-800 transition-colors"
            >
              Add to Cart
            </button>
            <Link
              href={`/products/${product.slug}`}
              className="w-10 h-10 bg-white/95 backdrop-blur rounded-lg flex items-center justify-center text-stone-700 hover:bg-white transition-colors"
              aria-label="Quick view"
            >
              <Eye size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="px-1">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-stone-700 leading-snug line-clamp-2 group-hover:text-stone-900 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-base font-semibold text-stone-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-stone-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          {discount > 0 && (
            <span className="text-xs font-medium text-rose-600">
              -{discount}%
            </span>
          )}
        </div>

        {/* Colors */}
        {product.colors.length > 1 && (
          <p className="text-xs text-stone-400 mt-1.5">
            {product.colors.length} colors available
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1.5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3 h-3 ${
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
          <span className="text-[11px] text-stone-400">
            ({product.reviewCount})
          </span>
        </div>
      </div>
    </div>
  );
}
