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

  const soldPercent = 30 + Math.floor((product.id.charCodeAt(product.id.length - 1) % 50));

  return (
    <div className="group">
      <Link href={`/products/${product.id}`} className="block">
        {/* Image */}
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gradient-to-br from-pink-50 to-pink-100 mb-3">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-pink-200/50 group-hover:scale-125 transition-transform duration-500" />
          </div>

          {/* Badges */}
          {discount && (
            <span className="absolute top-2 left-2 px-2 py-1 bg-pink-600 text-white text-[10px] font-bold rounded-sm">
              {discount}% OFF
            </span>
          )}
          {product.newArrival && !discount && (
            <span className="absolute top-2 left-2 px-2 py-1 bg-pink-500 text-white text-[10px] font-bold rounded-sm">
              NEW
            </span>
          )}
          {product.bestseller && (
            <span className="absolute top-2 right-2 px-2 py-1 bg-pink-800 text-white text-[10px] font-bold rounded-sm">
              BEST SELLER
            </span>
          )}

          {/* Hover Actions */}
          <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              className="p-2 bg-white shadow-md rounded-full text-pink-600 hover:bg-pink-600 hover:text-white transition-colors"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              aria-label="Wishlist"
            >
              <Heart size={14} />
            </button>
            <button
              className="p-2 bg-white shadow-md rounded-full text-pink-600 hover:bg-pink-600 hover:text-white transition-colors"
              onClick={handleQuickAdd}
              aria-label="Quick add"
            >
              <ShoppingBag size={14} />
            </button>
          </div>
        </div>
      </Link>

      {/* Product Info */}
      <div className="px-0.5">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-pink-600 transition-colors mb-1.5">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-bold text-pink-600">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {/* Stock Progress Bar */}
        {(discount || product.bestseller) && (
          <div className="mb-2">
            <div className="w-full h-1.5 bg-pink-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                style={{ width: `${soldPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-pink-600 font-medium mt-0.5">
              {soldPercent > 70 ? 'Almost sold out' : `${soldPercent}% sold`}
            </p>
          </div>
        )}

        {/* Color swatches */}
        <div className="flex items-center gap-1 mb-2">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color.hex}
              className="w-3 h-3 rounded-full border border-gray-200"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-[10px] text-gray-400">+{product.colors.length - 4}</span>
          )}
        </div>

        {/* Quick Shop */}
        <button
          onClick={handleQuickAdd}
          className="w-full py-2 text-[11px] font-semibold border border-pink-300 text-pink-700 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all uppercase tracking-wider"
        >
          Quick Shop
        </button>
      </div>
    </div>
  );
}
