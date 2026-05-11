'use client';

import Link from 'next/link';
import { Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { products } from '@/lib/data';
import { useCart } from '@/lib/cart-context';

export default function SaleSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const saleProducts = products.filter((p) => p.originalPrice);
  const allSaleProducts = [...saleProducts, ...products.slice(0, 4)].slice(0, 8);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-4 py-2 bg-pink-600 text-white rounded-sm">
              <Zap size={16} fill="currentColor" />
              <span className="text-sm font-bold uppercase tracking-wide">Sale on Sale</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 border border-pink-200 rounded-full hover:bg-pink-50 hover:border-pink-400 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft size={16} className="text-pink-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 border border-pink-200 rounded-full hover:bg-pink-50 hover:border-pink-400 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={16} className="text-pink-600" />
            </button>
          </div>
        </div>

        {/* Product Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {allSaleProducts.map((product, index) => {
            const discount = product.originalPrice
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 30 + ((index * 7) % 30);
            const soldPercent = 40 + ((product.id.charCodeAt(product.id.length - 1) + index * 13) % 45);

            return (
              <div
                key={`${product.id}-sale-${index}`}
                className="flex-shrink-0 w-[200px] sm:w-[220px] snap-start group"
              >
                <Link href={`/products/${product.id}`} className="block">
                  {/* Image */}
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gradient-to-br from-pink-50 to-pink-100 mb-3">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-pink-200/60 group-hover:scale-110 transition-transform" />
                    </div>
                    {/* Discount Badge */}
                    <div className="absolute top-2 left-2 px-2 py-1 bg-pink-600 text-white text-[11px] font-bold rounded-sm">
                      {discount}% OFF
                    </div>
                  </div>

                  {/* Product Info */}
                  <h4 className="text-xs font-medium text-gray-800 line-clamp-2 mb-1.5 group-hover:text-pink-600 transition-colors">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-bold text-pink-600">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>

                  {/* Stock Progress Bar */}
                  <div className="mb-2">
                    <div className="w-full h-1.5 bg-pink-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                        style={{ width: `${soldPercent}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-pink-600 font-medium mt-1">
                      {soldPercent}% sold
                    </p>
                  </div>
                </Link>

                {/* Quick Shop Button */}
                <button
                  onClick={() => addItem(product, product.colors[0], product.sizes[0])}
                  className="w-full py-2 text-xs font-semibold border border-pink-300 text-pink-700 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all uppercase tracking-wider"
                >
                  Quick Shop
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
