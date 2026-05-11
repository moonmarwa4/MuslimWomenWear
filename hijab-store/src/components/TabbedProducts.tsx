'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { products } from '@/lib/data';
import { useCart } from '@/lib/cart-context';
import { Category } from '@/lib/types';

const tabs: { label: string; category: Category }[] = [
  { label: 'Abaya', category: 'abayas' },
  { label: 'Dresses', category: 'modest-dresses' },
  { label: 'New In', category: 'prayer-wear' },
  { label: 'Hijabs', category: 'hijabs-accessories' },
];

export default function TabbedProducts() {
  const [activeTab, setActiveTab] = useState(0);
  const { addItem } = useCart();

  const filtered = products.filter((p) => p.category === tabs[activeTab].category);

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 mb-10 border-b border-pink-100">
          {tabs.map((tab, index) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(index)}
              className={`pb-3 text-sm font-semibold uppercase tracking-wider transition-all relative ${
                activeTab === index
                  ? 'text-pink-600'
                  : 'text-gray-500 hover:text-pink-500'
              }`}
            >
              {tab.label}
              {activeTab === index && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-pink-500" />
              )}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {filtered.slice(0, 8).map((product) => {
            const discount = product.originalPrice
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : null;

            return (
              <div key={product.id} className="group">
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
                        BEST
                      </span>
                    )}

                    {/* Hover actions */}
                    <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-2 bg-white shadow-md rounded-full text-pink-600 hover:bg-pink-600 hover:text-white transition-colors"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                        aria-label="Wishlist"
                      >
                        <Heart size={14} />
                      </button>
                      <button
                        className="p-2 bg-white shadow-md rounded-full text-pink-600 hover:bg-pink-600 hover:text-white transition-colors"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          addItem(product, product.colors[0], product.sizes[0]);
                        }}
                        aria-label="Add to cart"
                      >
                        <ShoppingBag size={14} />
                      </button>
                    </div>
                  </div>
                </Link>

                {/* Product Info */}
                <div className="px-0.5">
                  <Link href={`/products/${product.id}`}>
                    <h4 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-pink-600 transition-colors mb-1">
                      {product.name}
                    </h4>
                  </Link>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-bold text-pink-600">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  {/* Color swatches */}
                  <div className="flex items-center gap-1">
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
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <Link
            href={`/category/${tabs[activeTab].category}`}
            className="inline-flex items-center px-8 py-3 border-2 border-pink-500 text-pink-600 text-sm font-semibold uppercase tracking-wider hover:bg-pink-600 hover:text-white transition-all"
          >
            View All {tabs[activeTab].label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
