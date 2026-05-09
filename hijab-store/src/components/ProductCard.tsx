'use client';

import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/cart-context';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.colors[0], product.sizes[0]);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-white border border-pink-100 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="relative aspect-[3/4] bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50 flex items-center justify-center overflow-hidden">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-200 to-pink-400 opacity-50 group-hover:scale-110 transition-transform duration-500" />

          {product.newArrival && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-pink-500 text-white text-xs font-medium rounded-full">
              New
            </span>
          )}
          {product.bestseller && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-rose-gold text-white text-xs font-medium rounded-full">
              Bestseller
            </span>
          )}
          {discount && (
            <span className="absolute top-3 right-3 px-3 py-1 bg-pink-600 text-white text-xs font-medium rounded-full">
              -{discount}%
            </span>
          )}

          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              className="p-2 rounded-full bg-white/90 text-pink-600 hover:bg-pink-500 hover:text-white transition-colors shadow-sm"
              aria-label="Add to wishlist"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            >
              <Heart size={16} />
            </button>
            <button
              className="p-2 rounded-full bg-white/90 text-pink-600 hover:bg-pink-500 hover:text-white transition-colors shadow-sm"
              aria-label="Quick add to cart"
              onClick={handleQuickAdd}
            >
              <ShoppingBag size={16} />
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-1.5 mb-2">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.hex}
                className="w-3.5 h-3.5 rounded-full border border-gray-200 shadow-sm"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-warm-gray">+{product.colors.length - 4}</span>
            )}
          </div>
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-pink-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-lg font-semibold text-pink-700">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
