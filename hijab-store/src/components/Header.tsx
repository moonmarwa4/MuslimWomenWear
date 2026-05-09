'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X, Search, Heart, User } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { categories } from '@/lib/data';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            className="lg:hidden p-2 text-warm-gray hover:text-pink-600 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl lg:text-3xl font-bold text-gradient-pink tracking-tight">
              MODESTA
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="text-sm font-medium text-warm-gray hover:text-pink-600 transition-colors relative group"
              >
                {cat.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-400 transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="p-2 text-warm-gray hover:text-pink-600 transition-colors hidden sm:block" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="p-2 text-warm-gray hover:text-pink-600 transition-colors hidden sm:block" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <button className="p-2 text-warm-gray hover:text-pink-600 transition-colors hidden sm:block" aria-label="Account">
              <User size={20} />
            </button>
            <Link
              href="/cart"
              className="relative p-2 text-warm-gray hover:text-pink-600 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-pink-500 text-white text-xs flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-pink-100 shadow-lg">
          <nav className="px-4 py-4 space-y-1">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="block px-4 py-3 text-sm font-medium text-warm-gray hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
